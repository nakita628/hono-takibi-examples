import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostSetupCommPrefsKey() {
  return ['setup_comm_prefs', '/setup_comm_prefs', 'POST'] as const
}

export function usePostSetupCommPrefs<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_comm_prefs.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.setup_comm_prefs.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupCommPrefsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.setup_comm_prefs.$post> }) =>
        parseResponse(client.setup_comm_prefs.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetSetupLakefsKey() {
  return ['setup_lakefs', '/setup_lakefs'] as const
}

export function useGetSetupLakefs<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSetupLakefsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.setup_lakefs.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupLakefs<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSetupLakefsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.setup_lakefs.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostSetupLakefsKey() {
  return ['setup_lakefs', '/setup_lakefs', 'POST'] as const
}

export function usePostSetupLakefs<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.setup_lakefs.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupLakefsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.setup_lakefs.$post> }) =>
        parseResponse(client.setup_lakefs.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetUserKey() {
  return ['user', '/user'] as const
}

export function useGetUser<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.user.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUser<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.user.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostAuthLoginKey() {
  return ['auth', '/auth/login', 'POST'] as const
}

export function usePostAuthLogin<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.login.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.auth.login.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthLoginKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.auth.login.$post> }) =>
        parseResponse(client.auth.login.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostAuthExternalPrincipalLoginKey() {
  return ['auth', '/auth/external/principal/login', 'POST'] as const
}

export function usePostAuthExternalPrincipalLogin<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principal.login.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.auth.external.principal.login.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthExternalPrincipalLoginKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.auth.external.principal.login.$post> },
      ) => parseResponse(client.auth.external.principal.login.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostStsLoginKey() {
  return ['sts', '/sts/login', 'POST'] as const
}

export function usePostStsLogin<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.sts.login.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.sts.login.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStsLoginKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.sts.login.$post> }) =>
        parseResponse(client.sts.login.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersKey(args: InferRequestType<typeof client.auth.users.$get>) {
  return ['auth', '/auth/users', args] as const
}

export function useGetAuthUsers<TError = unknown>(
  args: InferRequestType<typeof client.auth.users.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthUsersKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.users.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsers<TError = unknown>(
  args: InferRequestType<typeof client.auth.users.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthUsersKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.users.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostAuthUsersKey() {
  return ['auth', '/auth/users', 'POST'] as const
}

export function usePostAuthUsers<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.auth.users.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthUsersKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.auth.users.$post> }) =>
        parseResponse(client.auth.users.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersUserIdKey(
  args: InferRequestType<(typeof client.auth.users)[':userId']['$get']>,
) {
  return ['auth', '/auth/users/:userId', args] as const
}

export function useGetAuthUsersUserId<TError = unknown>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
        >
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
        ? getGetAuthUsersUserIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.users[':userId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserId<TError = unknown>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
        >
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
        ? getGetAuthUsersUserIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.users[':userId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteAuthUsersUserIdKey() {
  return ['auth', '/auth/users/:userId', 'DELETE'] as const
}

export function useDeleteAuthUsersUserId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.auth.users)[':userId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.auth.users)[':userId']['$delete']> },
      ) => parseResponse(client.auth.users[':userId'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetAuthGroupsKey(args: InferRequestType<typeof client.auth.groups.$get>) {
  return ['auth', '/auth/groups', args] as const
}

export function useGetAuthGroups<TError = unknown>(
  args: InferRequestType<typeof client.auth.groups.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthGroupsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.groups.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthGroups<TError = unknown>(
  args: InferRequestType<typeof client.auth.groups.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthGroupsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.groups.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostAuthGroupsKey() {
  return ['auth', '/auth/groups', 'POST'] as const
}

export function usePostAuthGroups<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.auth.groups.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthGroupsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.auth.groups.$post> }) =>
        parseResponse(client.auth.groups.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetAuthGroupsGroupIdKey(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['$get']>,
) {
  return ['auth', '/auth/groups/:groupId', args] as const
}

export function useGetAuthGroupsGroupId<TError = unknown>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>>
        >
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
        ? getGetAuthGroupsGroupIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.groups[':groupId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthGroupsGroupId<TError = unknown>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>>
        >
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
        ? getGetAuthGroupsGroupIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.groups[':groupId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteAuthGroupsGroupIdKey() {
  return ['auth', '/auth/groups/:groupId', 'DELETE'] as const
}

export function useDeleteAuthGroupsGroupId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.auth.groups)[':groupId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.auth.groups)[':groupId']['$delete']> },
      ) => parseResponse(client.auth.groups[':groupId'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetAuthPoliciesKey(args: InferRequestType<typeof client.auth.policies.$get>) {
  return ['auth', '/auth/policies', args] as const
}

export function useGetAuthPolicies<TError = unknown>(
  args: InferRequestType<typeof client.auth.policies.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthPoliciesKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.policies.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthPolicies<TError = unknown>(
  args: InferRequestType<typeof client.auth.policies.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthPoliciesKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.policies.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostAuthPoliciesKey() {
  return ['auth', '/auth/policies', 'POST'] as const
}

export function usePostAuthPolicies<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.auth.policies.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.auth.policies.$post> }) =>
        parseResponse(client.auth.policies.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetAuthPoliciesPolicyIdKey(
  args: InferRequestType<(typeof client.auth.policies)[':policyId']['$get']>,
) {
  return ['auth', '/auth/policies/:policyId', args] as const
}

export function useGetAuthPoliciesPolicyId<TError = unknown>(
  args: InferRequestType<(typeof client.auth.policies)[':policyId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$get']>>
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
        ? getGetAuthPoliciesPolicyIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.policies[':policyId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthPoliciesPolicyId<TError = unknown>(
  args: InferRequestType<(typeof client.auth.policies)[':policyId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$get']>>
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
        ? getGetAuthPoliciesPolicyIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.policies[':policyId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutAuthPoliciesPolicyIdKey() {
  return ['auth', '/auth/policies/:policyId', 'PUT'] as const
}

export function usePutAuthPoliciesPolicyId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.auth.policies)[':policyId']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthPoliciesPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.auth.policies)[':policyId']['$put']> },
      ) => parseResponse(client.auth.policies[':policyId'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthPoliciesPolicyIdKey() {
  return ['auth', '/auth/policies/:policyId', 'DELETE'] as const
}

export function useDeleteAuthPoliciesPolicyId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.auth.policies)[':policyId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthPoliciesPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.auth.policies)[':policyId']['$delete']> },
      ) => parseResponse(client.auth.policies[':policyId'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetAuthGroupsGroupIdMembersKey(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['members']['$get']>,
) {
  return ['auth', '/auth/groups/:groupId/members', args] as const
}

export function useGetAuthGroupsGroupIdMembers<TError = unknown>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['members']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members']['$get']>>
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
        ? getGetAuthGroupsGroupIdMembersKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.groups[':groupId'].members.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthGroupsGroupIdMembers<TError = unknown>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['members']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members']['$get']>>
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
        ? getGetAuthGroupsGroupIdMembersKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.groups[':groupId'].members.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutAuthGroupsGroupIdMembersUserIdKey() {
  return ['auth', '/auth/groups/:groupId/members/:userId', 'PUT'] as const
}

export function usePutAuthGroupsGroupIdMembersUserId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthGroupsGroupIdMembersUserIdKey()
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
            (typeof client.auth.groups)[':groupId']['members'][':userId']['$put']
          >
        },
      ) =>
        parseResponse(client.auth.groups[':groupId'].members[':userId'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthGroupsGroupIdMembersUserIdKey() {
  return ['auth', '/auth/groups/:groupId/members/:userId', 'DELETE'] as const
}

export function useDeleteAuthGroupsGroupIdMembersUserId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthGroupsGroupIdMembersUserIdKey()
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
            (typeof client.auth.groups)[':groupId']['members'][':userId']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.auth.groups[':groupId'].members[':userId'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersUserIdCredentialsKey(
  args: InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$get']>,
) {
  return ['auth', '/auth/users/:userId/credentials', args] as const
}

export function useGetAuthUsersUserIdCredentials<TError = unknown>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$get']>>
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
        ? getGetAuthUsersUserIdCredentialsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.users[':userId'].credentials.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserIdCredentials<TError = unknown>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$get']>>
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
        ? getGetAuthUsersUserIdCredentialsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.users[':userId'].credentials.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostAuthUsersUserIdCredentialsKey() {
  return ['auth', '/auth/users/:userId/credentials', 'POST'] as const
}

export function usePostAuthUsersUserIdCredentials<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthUsersUserIdCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$post']> },
      ) => parseResponse(client.auth.users[':userId'].credentials.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersUserIdCredentialsAccessKeyIdKey(
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
  >,
) {
  return ['auth', '/auth/users/:userId/credentials/:accessKeyId', args] as const
}

export function useGetAuthUsersUserIdCredentialsAccessKeyId<TError = unknown>(
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetAuthUsersUserIdCredentialsAccessKeyIdKey(args)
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
                (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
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
          client.auth.users[':userId'].credentials[':accessKeyId'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserIdCredentialsAccessKeyId<TError = unknown>(
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetAuthUsersUserIdCredentialsAccessKeyIdKey(args)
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
                (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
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
          client.auth.users[':userId'].credentials[':accessKeyId'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getDeleteAuthUsersUserIdCredentialsAccessKeyIdKey() {
  return ['auth', '/auth/users/:userId/credentials/:accessKeyId', 'DELETE'] as const
}

export function useDeleteAuthUsersUserIdCredentialsAccessKeyId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthUsersUserIdCredentialsAccessKeyIdKey()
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
            (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.auth.users[':userId'].credentials[':accessKeyId'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersUserIdGroupsKey(
  args: InferRequestType<(typeof client.auth.users)[':userId']['groups']['$get']>,
) {
  return ['auth', '/auth/users/:userId/groups', args] as const
}

export function useGetAuthUsersUserIdGroups<TError = unknown>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['groups']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['groups']['$get']>>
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
        ? getGetAuthUsersUserIdGroupsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['groups']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.users[':userId'].groups.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserIdGroups<TError = unknown>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['groups']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['groups']['$get']>>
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
        ? getGetAuthUsersUserIdGroupsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['groups']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.users[':userId'].groups.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetAuthUsersUserIdPoliciesKey(
  args: InferRequestType<(typeof client.auth.users)[':userId']['policies']['$get']>,
) {
  return ['auth', '/auth/users/:userId/policies', args] as const
}

export function useGetAuthUsersUserIdPolicies<TError = unknown>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['policies']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['policies']['$get']>>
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
        ? getGetAuthUsersUserIdPoliciesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['policies']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.users[':userId'].policies.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserIdPolicies<TError = unknown>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['policies']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['policies']['$get']>>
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
        ? getGetAuthUsersUserIdPoliciesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['policies']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.users[':userId'].policies.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutAuthUsersUserIdPoliciesPolicyIdKey() {
  return ['auth', '/auth/users/:userId/policies/:policyId', 'PUT'] as const
}

export function usePutAuthUsersUserIdPoliciesPolicyId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.auth.users)[':userId']['policies'][':policyId']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthUsersUserIdPoliciesPolicyIdKey()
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
            (typeof client.auth.users)[':userId']['policies'][':policyId']['$put']
          >
        },
      ) =>
        parseResponse(client.auth.users[':userId'].policies[':policyId'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthUsersUserIdPoliciesPolicyIdKey() {
  return ['auth', '/auth/users/:userId/policies/:policyId', 'DELETE'] as const
}

export function useDeleteAuthUsersUserIdPoliciesPolicyId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.auth.users)[':userId']['policies'][':policyId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthUsersUserIdPoliciesPolicyIdKey()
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
            (typeof client.auth.users)[':userId']['policies'][':policyId']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.auth.users[':userId'].policies[':policyId'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostAuthUsersUserIdExternalPrincipalsKey() {
  return ['auth', '/auth/users/:userId/external/principals', 'POST'] as const
}

export function usePostAuthUsersUserIdExternalPrincipals<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.auth.users)[':userId']['external']['principals']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthUsersUserIdExternalPrincipalsKey()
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
            (typeof client.auth.users)[':userId']['external']['principals']['$post']
          >
        },
      ) =>
        parseResponse(client.auth.users[':userId'].external.principals.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthUsersUserIdExternalPrincipalsKey() {
  return ['auth', '/auth/users/:userId/external/principals', 'DELETE'] as const
}

export function useDeleteAuthUsersUserIdExternalPrincipals<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.auth.users)[':userId']['external']['principals']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthUsersUserIdExternalPrincipalsKey()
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
            (typeof client.auth.users)[':userId']['external']['principals']['$delete']
          >
        },
      ) =>
        parseResponse(client.auth.users[':userId'].external.principals.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetAuthUsersUserIdExternalPrincipalsLsKey(
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
  >,
) {
  return ['auth', '/auth/users/:userId/external/principals/ls', args] as const
}

export function useGetAuthUsersUserIdExternalPrincipalsLs<TError = unknown>(
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetAuthUsersUserIdExternalPrincipalsLsKey(args)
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
                (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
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
          client.auth.users[':userId'].external.principals.ls.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthUsersUserIdExternalPrincipalsLs<TError = unknown>(
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetAuthUsersUserIdExternalPrincipalsLsKey(args)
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
                (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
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
          client.auth.users[':userId'].external.principals.ls.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetAuthExternalPrincipalsKey(
  args: InferRequestType<typeof client.auth.external.principals.$get>,
) {
  return ['auth', '/auth/external/principals', args] as const
}

export function useGetAuthExternalPrincipals<TError = unknown>(
  args: InferRequestType<typeof client.auth.external.principals.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
        >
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
        ? getGetAuthExternalPrincipalsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.external.principals.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthExternalPrincipals<TError = unknown>(
  args: InferRequestType<typeof client.auth.external.principals.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
        >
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
        ? getGetAuthExternalPrincipalsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.external.principals.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetAuthGroupsGroupIdPoliciesKey(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['policies']['$get']>,
) {
  return ['auth', '/auth/groups/:groupId/policies', args] as const
}

export function useGetAuthGroupsGroupIdPolicies<TError = unknown>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['policies']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['policies']['$get']>>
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
        ? getGetAuthGroupsGroupIdPoliciesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['policies']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.groups[':groupId'].policies.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthGroupsGroupIdPolicies<TError = unknown>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['policies']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['policies']['$get']>>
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
        ? getGetAuthGroupsGroupIdPoliciesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['policies']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.auth.groups[':groupId'].policies.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutAuthGroupsGroupIdPoliciesPolicyIdKey() {
  return ['auth', '/auth/groups/:groupId/policies/:policyId', 'PUT'] as const
}

export function usePutAuthGroupsGroupIdPoliciesPolicyId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.auth.groups)[':groupId']['policies'][':policyId']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthGroupsGroupIdPoliciesPolicyIdKey()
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
            (typeof client.auth.groups)[':groupId']['policies'][':policyId']['$put']
          >
        },
      ) =>
        parseResponse(
          client.auth.groups[':groupId'].policies[':policyId'].$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthGroupsGroupIdPoliciesPolicyIdKey() {
  return ['auth', '/auth/groups/:groupId/policies/:policyId', 'DELETE'] as const
}

export function useDeleteAuthGroupsGroupIdPoliciesPolicyId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.auth.groups)[':groupId']['policies'][':policyId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthGroupsGroupIdPoliciesPolicyIdKey()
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
            (typeof client.auth.groups)[':groupId']['policies'][':policyId']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.auth.groups[':groupId'].policies[':policyId'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesKey(args: InferRequestType<typeof client.repositories.$get>) {
  return ['repositories', '/repositories', args] as const
}

export function useGetRepositories<TError = unknown>(
  args: InferRequestType<typeof client.repositories.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRepositoriesKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.repositories.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositories<TError = unknown>(
  args: InferRequestType<typeof client.repositories.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRepositoriesKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.repositories.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesKey() {
  return ['repositories', '/repositories', 'POST'] as const
}

export function usePostRepositories<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.repositories.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.repositories.$post> }) =>
        parseResponse(client.repositories.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['$get']>,
) {
  return ['repositories', '/repositories/:repository', args] as const
}

export function useGetRepositoriesRepository<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['$get']>>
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
        ? getGetRepositoriesRepositoryKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.repositories[':repository'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepository<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['$get']>>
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
        ? getGetRepositoriesRepositoryKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.repositories[':repository'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryKey() {
  return ['repositories', '/repositories/:repository', 'DELETE'] as const
}

export function useDeleteRepositoriesRepository<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.repositories)[':repository']['$delete']> },
      ) => parseResponse(client.repositories[':repository'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryMetadataKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$get']>,
) {
  return ['repositories', '/repositories/:repository/metadata', args] as const
}

export function useGetRepositoriesRepositoryMetadata<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$get']>>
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
        ? getGetRepositoriesRepositoryMetadataKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].metadata.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryMetadata<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$get']>>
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
        ? getGetRepositoriesRepositoryMetadataKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].metadata.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryMetadataKey() {
  return ['repositories', '/repositories/:repository/metadata', 'POST'] as const
}

export function usePostRepositoriesRepositoryMetadata<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['metadata']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryMetadataKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$post']>
        },
      ) => parseResponse(client.repositories[':repository'].metadata.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryMetadataKey() {
  return ['repositories', '/repositories/:repository/metadata', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryMetadata<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['metadata']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryMetadataKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$delete']>
        },
      ) => parseResponse(client.repositories[':repository'].metadata.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositorySettingsGcRulesKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/settings/gc_rules', args] as const
}

export function useGetRepositoriesRepositorySettingsGcRules<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositorySettingsGcRulesKey(args)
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
                (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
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
          client.repositories[':repository'].settings.gc_rules.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositorySettingsGcRules<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositorySettingsGcRulesKey(args)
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
                (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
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
          client.repositories[':repository'].settings.gc_rules.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositorySettingsGcRulesKey() {
  return ['repositories', '/repositories/:repository/settings/gc_rules', 'PUT'] as const
}

export function usePutRepositoriesRepositorySettingsGcRules<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['settings']['gc_rules']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositorySettingsGcRulesKey()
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
            (typeof client.repositories)[':repository']['settings']['gc_rules']['$put']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].settings.gc_rules.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositorySettingsGcRulesKey() {
  return ['repositories', '/repositories/:repository/settings/gc_rules', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositorySettingsGcRules<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['settings']['gc_rules']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositorySettingsGcRulesKey()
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
            (typeof client.repositories)[':repository']['settings']['gc_rules']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].settings.gc_rules.$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositorySettingsBranchProtectionKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/settings/branch_protection', args] as const
}

export function useGetRepositoriesRepositorySettingsBranchProtection<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositorySettingsBranchProtectionKey(args)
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
                (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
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
          client.repositories[':repository'].settings.branch_protection.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositorySettingsBranchProtection<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositorySettingsBranchProtectionKey(args)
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
                (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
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
          client.repositories[':repository'].settings.branch_protection.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositorySettingsBranchProtectionKey() {
  return ['repositories', '/repositories/:repository/settings/branch_protection', 'PUT'] as const
}

export function usePutRepositoriesRepositorySettingsBranchProtection<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['settings']['branch_protection']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositorySettingsBranchProtectionKey()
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
            (typeof client.repositories)[':repository']['settings']['branch_protection']['$put']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].settings.branch_protection.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryRefsDumpKey() {
  return ['repositories', '/repositories/:repository/refs/dump', 'PUT'] as const
}

export function usePutRepositoriesRepositoryRefsDump<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['refs']['dump']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['refs']['dump']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryRefsDumpKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.repositories)[':repository']['refs']['dump']['$put']>
        },
      ) => parseResponse(client.repositories[':repository'].refs.dump.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryRefsRestoreKey() {
  return ['repositories', '/repositories/:repository/refs/restore', 'PUT'] as const
}

export function usePutRepositoriesRepositoryRefsRestore<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['refs']['restore']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryRefsRestoreKey()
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
            (typeof client.repositories)[':repository']['refs']['restore']['$put']
          >
        },
      ) => parseResponse(client.repositories[':repository'].refs.restore.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryDumpKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['dump']['$get']>,
) {
  return ['repositories', '/repositories/:repository/dump', args] as const
}

export function useGetRepositoriesRepositoryDump<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['dump']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$get']>>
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
        ? getGetRepositoriesRepositoryDumpKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.repositories[':repository'].dump.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryDump<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['dump']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$get']>>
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
        ? getGetRepositoriesRepositoryDumpKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.repositories[':repository'].dump.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryDumpKey() {
  return ['repositories', '/repositories/:repository/dump', 'POST'] as const
}

export function usePostRepositoriesRepositoryDump<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['dump']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryDumpKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.repositories)[':repository']['dump']['$post']> },
      ) => parseResponse(client.repositories[':repository'].dump.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRestoreKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['restore']['$get']>,
) {
  return ['repositories', '/repositories/:repository/restore', args] as const
}

export function useGetRepositoriesRepositoryRestore<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['restore']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$get']>>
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
        ? getGetRepositoriesRepositoryRestoreKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].restore.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRestore<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['restore']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$get']>>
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
        ? getGetRepositoriesRepositoryRestoreKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].restore.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryRestoreKey() {
  return ['repositories', '/repositories/:repository/restore', 'POST'] as const
}

export function usePostRepositoriesRepositoryRestore<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['restore']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryRestoreKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.repositories)[':repository']['restore']['$post']>
        },
      ) => parseResponse(client.repositories[':repository'].restore.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryTagsKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags']['$get']>,
) {
  return ['repositories', '/repositories/:repository/tags', args] as const
}

export function useGetRepositoriesRepositoryTags<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$get']>>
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
        ? getGetRepositoriesRepositoryTagsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.repositories[':repository'].tags.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryTags<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$get']>>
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
        ? getGetRepositoriesRepositoryTagsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.repositories[':repository'].tags.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryTagsKey() {
  return ['repositories', '/repositories/:repository/tags', 'POST'] as const
}

export function usePostRepositoriesRepositoryTags<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['tags']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryTagsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.repositories)[':repository']['tags']['$post']> },
      ) => parseResponse(client.repositories[':repository'].tags.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryTagsTagKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>,
) {
  return ['repositories', '/repositories/:repository/tags/:tag', args] as const
}

export function useGetRepositoriesRepositoryTagsTag<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>>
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
        ? getGetRepositoriesRepositoryTagsTagKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].tags[':tag'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryTagsTag<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>>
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
        ? getGetRepositoriesRepositoryTagsTagKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].tags[':tag'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryTagsTagKey() {
  return ['repositories', '/repositories/:repository/tags/:tag', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryTagsTag<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryTagsTagKey()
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
            (typeof client.repositories)[':repository']['tags'][':tag']['$delete']
          >
        },
      ) =>
        parseResponse(client.repositories[':repository'].tags[':tag'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['branches']['$get']>,
) {
  return ['repositories', '/repositories/:repository/branches', args] as const
}

export function useGetRepositoriesRepositoryBranches<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['branches']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$get']>>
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
        ? getGetRepositoriesRepositoryBranchesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].branches.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranches<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['branches']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$get']>>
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
        ? getGetRepositoriesRepositoryBranchesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].branches.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesKey() {
  return ['repositories', '/repositories/:repository/branches', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranches<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['branches']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.repositories)[':repository']['branches']['$post']>
        },
      ) => parseResponse(client.repositories[':repository'].branches.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsRefCommitsKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/refs/:ref/commits', args] as const
}

export function useGetRepositoriesRepositoryRefsRefCommits<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsRefCommitsKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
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
          client.repositories[':repository'].refs[':ref'].commits.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsRefCommits<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsRefCommitsKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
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
          client.repositories[':repository'].refs[':ref'].commits.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchCommitsKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/commits', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranchesBranchCommits<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['commits']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchCommitsKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['commits']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].commits.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryCommitsKey() {
  return ['repositories', '/repositories/:repository/commits', 'POST'] as const
}

export function usePostRepositoriesRepositoryCommits<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['commits']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['commits']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryCommitsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.repositories)[':repository']['commits']['$post']>
        },
      ) => parseResponse(client.repositories[':repository'].commits.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesBranchKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/branches/:branch', args] as const
}

export function useGetRepositoriesRepositoryBranchesBranch<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['branches'][':branch']['$get']>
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
        ? getGetRepositoriesRepositoryBranchesBranchKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['branches'][':branch']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchesBranch<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['branches'][':branch']['$get']>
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
        ? getGetRepositoriesRepositoryBranchesBranchKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['branches'][':branch']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchKey() {
  return ['repositories', '/repositories/:repository/branches/:branch', 'PUT'] as const
}

export function usePutRepositoriesRepositoryBranchesBranch<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['branches'][':branch']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['$put']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryBranchesBranchKey() {
  return ['repositories', '/repositories/:repository/branches/:branch', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryBranchesBranch<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['branches'][':branch']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryBranchesBranchKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchHardResetKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/hard_reset', 'PUT'] as const
}

export function usePutRepositoriesRepositoryBranchesBranchHardReset<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['hard_reset']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchHardResetKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['hard_reset']['$put']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].hard_reset.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchRevertKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/revert', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranchesBranchRevert<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['revert']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchRevertKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['revert']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].revert.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchCherryPickKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/cherry-pick', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranchesBranchCherryPick<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['cherry-pick']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchCherryPickKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['cherry-pick']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch']['cherry-pick'].$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsSourceRefMergeDestinationBranchKey(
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

export function useGetRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsSourceRefMergeDestinationBranchKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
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
          client.repositories[':repository'].refs[':sourceRef'].merge[':destinationBranch'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsSourceRefMergeDestinationBranchKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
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
          client.repositories[':repository'].refs[':sourceRef'].merge[':destinationBranch'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchKey() {
  return [
    'repositories',
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    'POST',
  ] as const
}

export function usePostRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchKey()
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
            (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].refs[':sourceRef'].merge[':destinationBranch'].$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesBranchDiffKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/branches/:branch/diff', args] as const
}

export function useGetRepositoriesRepositoryBranchesBranchDiff<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryBranchesBranchDiffKey(args)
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
                (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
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
          client.repositories[':repository'].branches[':branch'].diff.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchesBranchDiff<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryBranchesBranchDiffKey(args)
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
                (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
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
          client.repositories[':repository'].branches[':branch'].diff.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsLeftRefDiffRightRefKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/refs/:leftRef/diff/:rightRef', args] as const
}

export function useGetRepositoriesRepositoryRefsLeftRefDiffRightRef<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsLeftRefDiffRightRefKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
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
          client.repositories[':repository'].refs[':leftRef'].diff[':rightRef'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsLeftRefDiffRightRef<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsLeftRefDiffRightRefKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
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
          client.repositories[':repository'].refs[':leftRef'].diff[':rightRef'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryCommitsCommitIdKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/commits/:commitId', args] as const
}

export function useGetRepositoriesRepositoryCommitsCommitId<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryCommitsCommitIdKey(args)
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
                (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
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
          client.repositories[':repository'].commits[':commitId'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryCommitsCommitId<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryCommitsCommitIdKey(args)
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
                (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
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
          client.repositories[':repository'].commits[':commitId'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsRefObjectsKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
  >,
) {
  const { header: _, ...keyArgs } = args
  return ['repositories', '/repositories/:repository/refs/:ref/objects', keyArgs] as const
}

export function useGetRepositoriesRepositoryRefsRefObjects<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsRefObjectsKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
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
          client.repositories[':repository'].refs[':ref'].objects.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsRefObjects<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsRefObjectsKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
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
          client.repositories[':repository'].refs[':ref'].objects.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getHeadRepositoriesRepositoryRefsRefObjectsKey() {
  return ['repositories', '/repositories/:repository/refs/:ref/objects', 'HEAD'] as const
}

export function useHeadRepositoriesRepositoryRefsRefObjects<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$head']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getHeadRepositoriesRepositoryRefsRefObjectsKey()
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
            (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$head']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].refs[':ref'].objects.$head(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchStagingPmpuKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/pmpu',
    'POST',
  ] as const
}

export function usePostRepositoriesRepositoryBranchesBranchStagingPmpu<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchStagingPmpuKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].staging.pmpu.$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    'PUT',
  ] as const
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadId<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$put']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    'DELETE',
  ] as const
}

export function useDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber',
    'PUT',
  ] as const
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['$put']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].parts[
            ':partNumber'
          ].$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber/copy',
    'PUT',
  ] as const
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['copy']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['copy']['$put']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].parts[
            ':partNumber'
          ].copy.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesBranchStagingBackingKey(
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

export function useGetRepositoriesRepositoryBranchesBranchStagingBacking<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryBranchesBranchStagingBackingKey(args)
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
                (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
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
          client.repositories[':repository'].branches[':branch'].staging.backing.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchesBranchStagingBacking<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryBranchesBranchStagingBackingKey(args)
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
                (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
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
          client.repositories[':repository'].branches[':branch'].staging.backing.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchStagingBackingKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/backing',
    'PUT',
  ] as const
}

export function usePutRepositoriesRepositoryBranchesBranchStagingBacking<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchStagingBackingKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$put']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].staging.backing.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesBranchImportKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/branches/:branch/import', args] as const
}

export function useGetRepositoriesRepositoryBranchesBranchImport<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryBranchesBranchImportKey(args)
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
                (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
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
          client.repositories[':repository'].branches[':branch'].import.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchesBranchImport<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryBranchesBranchImportKey(args)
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
                (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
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
          client.repositories[':repository'].branches[':branch'].import.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchImportKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/import', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranchesBranchImport<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['import']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchImportKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['import']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].import.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryBranchesBranchImportKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/import', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryBranchesBranchImport<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['import']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryBranchesBranchImportKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['import']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].import.$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchesBranchObjectsStageAllowedKey(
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

export function useGetRepositoriesRepositoryBranchesBranchObjectsStageAllowed<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryBranchesBranchObjectsStageAllowedKey(args)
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
                (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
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
          client.repositories[':repository'].branches[':branch'].objects.stage_allowed.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchesBranchObjectsStageAllowed<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryBranchesBranchObjectsStageAllowedKey(args)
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
                (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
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
          client.repositories[':repository'].branches[':branch'].objects.stage_allowed.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/objects', 'PUT'] as const
}

export function usePutRepositoriesRepositoryBranchesBranchObjects<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchObjectsKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$put']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].objects.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/objects', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranchesBranchObjects<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchObjectsKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].objects.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryBranchesBranchObjectsKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/objects', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryBranchesBranchObjects<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryBranchesBranchObjectsKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].objects.$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsDeleteKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/objects/delete',
    'POST',
  ] as const
}

export function usePostRepositoriesRepositoryBranchesBranchObjectsDelete<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['delete']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchObjectsDeleteKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['delete']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].objects.delete.$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsCopyKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/objects/copy',
    'POST',
  ] as const
}

export function usePostRepositoriesRepositoryBranchesBranchObjectsCopy<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['copy']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchesBranchObjectsCopyKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['copy']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].objects.copy.$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsRefObjectsStatKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/refs/:ref/objects/stat', args] as const
}

export function useGetRepositoriesRepositoryRefsRefObjectsStat<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsRefObjectsStatKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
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
          client.repositories[':repository'].refs[':ref'].objects.stat.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsRefObjectsStat<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsRefObjectsStatKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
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
          client.repositories[':repository'].refs[':ref'].objects.stat.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/objects/stat/user_metadata',
    'PUT',
  ] as const
}

export function usePutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stat']['user_metadata']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataKey()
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
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stat']['user_metadata']['$put']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branches[':branch'].objects.stat.user_metadata.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesKey(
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

export function useGetRepositoriesRepositoryRefsRefObjectsUnderlyingProperties<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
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
          client.repositories[':repository'].refs[':ref'].objects.underlyingProperties.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsRefObjectsUnderlyingProperties<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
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
          client.repositories[':repository'].refs[':ref'].objects.underlyingProperties.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryRefsRefObjectsLsKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/refs/:ref/objects/ls', args] as const
}

export function useGetRepositoriesRepositoryRefsRefObjectsLs<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsRefObjectsLsKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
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
          client.repositories[':repository'].refs[':ref'].objects.ls.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryRefsRefObjectsLs<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryRefsRefObjectsLsKey(args)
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
                (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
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
          client.repositories[':repository'].refs[':ref'].objects.ls.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryRefsBranchSymlinkKey() {
  return ['repositories', '/repositories/:repository/refs/:branch/symlink', 'POST'] as const
}

export function usePostRepositoriesRepositoryRefsBranchSymlink<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':branch']['symlink']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryRefsBranchSymlinkKey()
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
            (typeof client.repositories)[':repository']['refs'][':branch']['symlink']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].refs[':branch'].symlink.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryActionsRunsKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>,
) {
  return ['repositories', '/repositories/:repository/actions/runs', args] as const
}

export function useGetRepositoriesRepositoryActionsRuns<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>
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
        ? getGetRepositoriesRepositoryActionsRunsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].actions.runs.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryActionsRuns<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>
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
        ? getGetRepositoriesRepositoryActionsRunsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].actions.runs.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryActionsRunsRunIdKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/actions/runs/:run_id', args] as const
}

export function useGetRepositoriesRepositoryActionsRunsRunId<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryActionsRunsRunIdKey(args)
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
                (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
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
          client.repositories[':repository'].actions.runs[':run_id'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryActionsRunsRunId<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryActionsRunsRunIdKey(args)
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
                (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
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
          client.repositories[':repository'].actions.runs[':run_id'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryActionsRunsRunIdHooksKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/actions/runs/:run_id/hooks', args] as const
}

export function useGetRepositoriesRepositoryActionsRunsRunIdHooks<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryActionsRunsRunIdHooksKey(args)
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
                (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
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
          client.repositories[':repository'].actions.runs[':run_id'].hooks.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryActionsRunsRunIdHooks<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryActionsRunsRunIdHooksKey(args)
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
                (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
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
          client.repositories[':repository'].actions.runs[':run_id'].hooks.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputKey(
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

export function useGetRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputKey(args)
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
                (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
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
          client.repositories[':repository'].actions.runs[':run_id'].hooks[
            ':hook_run_id'
          ].output.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputKey(args)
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
                (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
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
          client.repositories[':repository'].actions.runs[':run_id'].hooks[
            ':hook_run_id'
          ].output.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryMetadataObjectTypeObjectIdKey(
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

export function useGetRepositoriesRepositoryMetadataObjectTypeObjectId<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryMetadataObjectTypeObjectIdKey(args)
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
                (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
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
          client.repositories[':repository'].metadata.object[':type'][':object_id'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryMetadataObjectTypeObjectId<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryMetadataObjectTypeObjectIdKey(args)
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
                (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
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
          client.repositories[':repository'].metadata.object[':type'][':object_id'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryMetadataMetaRangeMetaRangeKey(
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

export function useGetRepositoriesRepositoryMetadataMetaRangeMetaRange<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryMetadataMetaRangeMetaRangeKey(args)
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
                (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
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
          client.repositories[':repository'].metadata.meta_range[':meta_range'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryMetadataMetaRangeMetaRange<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryMetadataMetaRangeMetaRangeKey(args)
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
                (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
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
          client.repositories[':repository'].metadata.meta_range[':meta_range'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryMetadataRangeRangeKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/metadata/range/:range', args] as const
}

export function useGetRepositoriesRepositoryMetadataRangeRange<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryMetadataRangeRangeKey(args)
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
                (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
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
          client.repositories[':repository'].metadata.range[':range'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryMetadataRangeRange<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryMetadataRangeRangeKey(args)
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
                (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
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
          client.repositories[':repository'].metadata.range[':range'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryGcRulesSetAllowedKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/gc/rules/set_allowed', args] as const
}

export function useGetRepositoriesRepositoryGcRulesSetAllowed<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryGcRulesSetAllowedKey(args)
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
                (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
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
          client.repositories[':repository'].gc.rules.set_allowed.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryGcRulesSetAllowed<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryGcRulesSetAllowedKey(args)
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
                (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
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
          client.repositories[':repository'].gc.rules.set_allowed.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryGcRulesKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>,
) {
  return ['repositories', '/repositories/:repository/gc/rules', args] as const
}

export function useGetRepositoriesRepositoryGcRules<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>>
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
        ? getGetRepositoriesRepositoryGcRulesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].gc.rules.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryGcRules<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>>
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
        ? getGetRepositoriesRepositoryGcRulesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.repositories[':repository'].gc.rules.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryGcRulesKey() {
  return ['repositories', '/repositories/:repository/gc/rules', 'POST'] as const
}

export function usePostRepositoriesRepositoryGcRules<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryGcRulesKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$post']>
        },
      ) => parseResponse(client.repositories[':repository'].gc.rules.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryGcRulesKey() {
  return ['repositories', '/repositories/:repository/gc/rules', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryGcRules<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryGcRulesKey()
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
            (typeof client.repositories)[':repository']['gc']['rules']['$delete']
          >
        },
      ) => parseResponse(client.repositories[':repository'].gc.rules.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryGcPrepareCommitsKey() {
  return ['repositories', '/repositories/:repository/gc/prepare_commits', 'POST'] as const
}

export function usePostRepositoriesRepositoryGcPrepareCommits<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['gc']['prepare_commits']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryGcPrepareCommitsKey()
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
            (typeof client.repositories)[':repository']['gc']['prepare_commits']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].gc.prepare_commits.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryGcPrepareCommitsAsyncKey() {
  return ['repositories', '/repositories/:repository/gc/prepare_commits/async', 'POST'] as const
}

export function usePostRepositoriesRepositoryGcPrepareCommitsAsync<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['gc']['prepare_commits']['async']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryGcPrepareCommitsAsyncKey()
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
            (typeof client.repositories)[':repository']['gc']['prepare_commits']['async']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].gc.prepare_commits.async.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryGcPrepareCommitsStatusKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/gc/prepare_commits/status', args] as const
}

export function useGetRepositoriesRepositoryGcPrepareCommitsStatus<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryGcPrepareCommitsStatusKey(args)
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
                (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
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
          client.repositories[':repository'].gc.prepare_commits.status.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryGcPrepareCommitsStatus<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryGcPrepareCommitsStatusKey(args)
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
                (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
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
          client.repositories[':repository'].gc.prepare_commits.status.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryGcPrepareUncommitedKey() {
  return ['repositories', '/repositories/:repository/gc/prepare_uncommited', 'POST'] as const
}

export function usePostRepositoriesRepositoryGcPrepareUncommited<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['gc']['prepare_uncommited']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryGcPrepareUncommitedKey()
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
            (typeof client.repositories)[':repository']['gc']['prepare_uncommited']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].gc.prepare_uncommited.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchProtectionSetAllowedKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/branch_protection/set_allowed', args] as const
}

export function useGetRepositoriesRepositoryBranchProtectionSetAllowed<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryBranchProtectionSetAllowedKey(args)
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
                (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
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
          client.repositories[':repository'].branch_protection.set_allowed.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchProtectionSetAllowed<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryBranchProtectionSetAllowedKey(args)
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
                (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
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
          client.repositories[':repository'].branch_protection.set_allowed.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryBranchProtectionKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$get']>,
) {
  return ['repositories', '/repositories/:repository/branch_protection', args] as const
}

export function useGetRepositoriesRepositoryBranchProtection<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['branch_protection']['$get']>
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
        ? getGetRepositoriesRepositoryBranchProtectionKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['branch_protection']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.repositories[':repository'].branch_protection.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryBranchProtection<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['branch_protection']['$get']>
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
        ? getGetRepositoriesRepositoryBranchProtectionKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['branch_protection']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.repositories[':repository'].branch_protection.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryBranchProtectionKey() {
  return ['repositories', '/repositories/:repository/branch_protection', 'POST'] as const
}

export function usePostRepositoriesRepositoryBranchProtection<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryBranchProtectionKey()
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
            (typeof client.repositories)[':repository']['branch_protection']['$post']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branch_protection.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteRepositoriesRepositoryBranchProtectionKey() {
  return ['repositories', '/repositories/:repository/branch_protection', 'DELETE'] as const
}

export function useDeleteRepositoriesRepositoryBranchProtection<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRepositoriesRepositoryBranchProtectionKey()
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
            (typeof client.repositories)[':repository']['branch_protection']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].branch_protection.$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryPullsKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['pulls']['$get']>,
) {
  return ['repositories', '/repositories/:repository/pulls', args] as const
}

export function useGetRepositoriesRepositoryPulls<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['pulls']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$get']>>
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
        ? getGetRepositoriesRepositoryPullsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.repositories[':repository'].pulls.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryPulls<TError = unknown>(
  args: InferRequestType<(typeof client.repositories)[':repository']['pulls']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$get']>>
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
        ? getGetRepositoriesRepositoryPullsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.repositories[':repository'].pulls.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostRepositoriesRepositoryPullsKey() {
  return ['repositories', '/repositories/:repository/pulls', 'POST'] as const
}

export function usePostRepositoriesRepositoryPulls<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.repositories)[':repository']['pulls']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepositoriesRepositoryPullsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.repositories)[':repository']['pulls']['$post']> },
      ) => parseResponse(client.repositories[':repository'].pulls.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetRepositoriesRepositoryPullsPullRequestKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/pulls/:pull_request', args] as const
}

export function useGetRepositoriesRepositoryPullsPullRequest<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryPullsPullRequestKey(args)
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
                (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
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
          client.repositories[':repository'].pulls[':pull_request'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRepositoriesRepositoryPullsPullRequest<TError = unknown>(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetRepositoriesRepositoryPullsPullRequestKey(args)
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
                (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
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
          client.repositories[':repository'].pulls[':pull_request'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPatchRepositoriesRepositoryPullsPullRequestKey() {
  return ['repositories', '/repositories/:repository/pulls/:pull_request', 'PATCH'] as const
}

export function usePatchRepositoriesRepositoryPullsPullRequest<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['pulls'][':pull_request']['$patch']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRepositoriesRepositoryPullsPullRequestKey()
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
            (typeof client.repositories)[':repository']['pulls'][':pull_request']['$patch']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].pulls[':pull_request'].$patch(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutRepositoriesRepositoryPullsPullRequestMergeKey() {
  return ['repositories', '/repositories/:repository/pulls/:pull_request/merge', 'PUT'] as const
}

export function usePutRepositoriesRepositoryPullsPullRequestMerge<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.repositories)[':repository']['pulls'][':pull_request']['merge']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepositoriesRepositoryPullsPullRequestMergeKey()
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
            (typeof client.repositories)[':repository']['pulls'][':pull_request']['merge']['$put']
          >
        },
      ) =>
        parseResponse(
          client.repositories[':repository'].pulls[':pull_request'].merge.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetHealthcheckKey() {
  return ['healthcheck', '/healthcheck'] as const
}

export function useGetHealthcheck<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthcheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.healthcheck.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthcheck<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthcheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.healthcheck.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetConfigKey() {
  return ['config', '/config'] as const
}

export function useGetConfig<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.config.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfig<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.config.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetConfigVersionKey() {
  return ['config', '/config/version'] as const
}

export function useGetConfigVersion<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.config.version.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigVersion<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.config.version.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetConfigStorageKey() {
  return ['config', '/config/storage'] as const
}

export function useGetConfigStorage<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigStorageKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.config.storage.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigStorage<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigStorageKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.config.storage.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetConfigGarbageCollectionKey() {
  return ['config', '/config/garbage-collection'] as const
}

export function useGetConfigGarbageCollection<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.config)['garbage-collection']['$get']>>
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
        ? getGetConfigGarbageCollectionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.config)['garbage-collection']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.config['garbage-collection'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigGarbageCollection<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.config)['garbage-collection']['$get']>>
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
        ? getGetConfigGarbageCollectionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.config)['garbage-collection']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.config['garbage-collection'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostStatisticsKey() {
  return ['statistics', '/statistics', 'POST'] as const
}

export function usePostStatistics<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.statistics.$post>>>>>
    | undefined,
    TError,
    Key,
    InferRequestType<typeof client.statistics.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.statistics.$post> }) =>
        parseResponse(client.statistics.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetUsageReportSummaryKey() {
  return ['usage-report', '/usage-report/summary'] as const
}

export function useGetUsageReportSummary<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['usage-report']['summary']['$get']>>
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
    enabled !== false ? (customKey === undefined ? getGetUsageReportSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['usage-report']['summary']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['usage-report'].summary.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsageReportSummary<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['usage-report']['summary']['$get']>>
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
    enabled !== false ? (customKey === undefined ? getGetUsageReportSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['usage-report']['summary']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['usage-report'].summary.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}
