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

export function getCredentialsKey() {
  return ['credentials'] as const
}

export function getEmailsKey() {
  return ['emails'] as const
}

export function getMockKey() {
  return ['mock'] as const
}

export function getResendKey() {
  return ['resend'] as const
}

export function getS3Key() {
  return ['s3'] as const
}

export function getStripeKey() {
  return ['stripe'] as const
}

export function getTypebotsKey() {
  return ['typebots'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getBlockTypeKey() {
  return ['{blockType}'] as const
}

export function getV1TypebotsTypebotIdLinkedTypebotsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/linkedTypebots', toValue(args)] as const
}

export function getV1TypebotsTypebotIdLinkedTypebotsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdLinkedTypebotsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].linkedTypebots.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TypebotsTypebotIdLinkedTypebots<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>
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
                  ReturnType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdLinkedTypebotsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdLinkedTypebotsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdLinkedTypebotsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].linkedTypebots.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']>
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/analytics/inDepthData', toValue(args)] as const
}

export function getV1TypebotsTypebotIdAnalyticsInDepthDataQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].analytics.inDepthData.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TypebotsTypebotIdAnalyticsInDepthData<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']>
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
                    (typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']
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
                    (typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].analytics.inDepthData.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdAnalyticsStatsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/analytics/stats', toValue(args)] as const
}

export function getV1TypebotsTypebotIdAnalyticsStatsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdAnalyticsStatsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].analytics.stats.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TypebotsTypebotIdAnalyticsStats<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>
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
                    (typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']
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
                    (typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdAnalyticsStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
            ReturnType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdAnalyticsStatsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdAnalyticsStatsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].analytics.stats.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdMutationKey() {
  return ['v1', '/v1/workspaces/:workspaceId/spaces/:spaceId', 'PATCH'] as const
}

export function getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v1.workspaces)[':workspaceId']['spaces'][':spaceId']['$patch']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['spaces'][':spaceId']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.workspaces)[':workspaceId']['spaces'][':spaceId']['$patch']
      >,
    ) {
      return parseResponse(
        client.v1.workspaces[':workspaceId'].spaces[':spaceId'].$patch(args, options),
      )
    },
  })
}

export function usePatchV1WorkspacesWorkspaceIdSpacesSpaceId<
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
                    (typeof client.v1.workspaces)[':workspaceId']['spaces'][':spaceId']['$patch']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v1.workspaces)[':workspaceId']['spaces'][':spaceId']['$patch']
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
  const mutationDefaults = getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdMutationOptions<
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

export function getV1WorkspacesQueryKey() {
  return ['v1', '/v1/workspaces'] as const
}

export function getV1WorkspacesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV1WorkspacesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.workspaces.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Workspaces<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.workspaces.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.workspaces.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.workspaces.$get>>>>
          >,
          ReturnType<typeof getV1WorkspacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.workspaces.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1WorkspacesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV1WorkspacesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.workspaces.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1WorkspacesMutationKey() {
  return ['v1', '/v1/workspaces', 'POST'] as const
}

export function getPostV1WorkspacesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.workspaces.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.v1.workspaces.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkspacesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.workspaces.$post>) {
      return parseResponse(client.v1.workspaces.$post(args, options))
    },
  })
}

export function usePostV1Workspaces<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.workspaces.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.workspaces.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1WorkspacesMutationOptions<TError, TOnMutateResult>(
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

export function getV1WorkspacesWorkspaceIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$get']>>,
) {
  return ['v1', '/v1/workspaces/:workspaceId', toValue(args)] as const
}

export function getV1WorkspacesWorkspaceIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1WorkspacesWorkspaceIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.workspaces[':workspaceId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1WorkspacesWorkspaceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1WorkspacesWorkspaceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1WorkspacesWorkspaceIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WorkspacesWorkspaceIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.workspaces[':workspaceId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteV1WorkspacesWorkspaceIdMutationKey() {
  return ['v1', '/v1/workspaces/:workspaceId', 'DELETE'] as const
}

export function getDeleteV1WorkspacesWorkspaceIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WorkspacesWorkspaceIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$delete']>,
    ) {
      return parseResponse(client.v1.workspaces[':workspaceId'].$delete(args, options))
    },
  })
}

export function useDeleteV1WorkspacesWorkspaceId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteV1WorkspacesWorkspaceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1WorkspacesWorkspaceIdMutationKey() {
  return ['v1', '/v1/workspaces/:workspaceId', 'PATCH'] as const
}

export function getPatchV1WorkspacesWorkspaceIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$patch']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchV1WorkspacesWorkspaceIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$patch']>,
    ) {
      return parseResponse(client.v1.workspaces[':workspaceId'].$patch(args, options))
    },
  })
}

export function usePatchV1WorkspacesWorkspaceId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$patch']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchV1WorkspacesWorkspaceIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1WorkspacesWorkspaceIdMembersQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>
  >,
) {
  return ['v1', '/v1/workspaces/:workspaceId/members', toValue(args)] as const
}

export function getV1WorkspacesWorkspaceIdMembersQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1WorkspacesWorkspaceIdMembersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.workspaces[':workspaceId'].members.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1WorkspacesWorkspaceIdMembers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>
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
                  ReturnType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1WorkspacesWorkspaceIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1WorkspacesWorkspaceIdMembersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WorkspacesWorkspaceIdMembersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.workspaces[':workspaceId'].members.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1WorkspacesWorkspaceIdInvitationsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>
  >,
) {
  return ['v1', '/v1/workspaces/:workspaceId/invitations', toValue(args)] as const
}

export function getV1WorkspacesWorkspaceIdInvitationsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1WorkspacesWorkspaceIdInvitationsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.workspaces[':workspaceId'].invitations.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1WorkspacesWorkspaceIdInvitations<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>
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
                  ReturnType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1WorkspacesWorkspaceIdInvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1WorkspacesWorkspaceIdInvitationsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WorkspacesWorkspaceIdInvitationsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.workspaces[':workspaceId'].invitations.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TypebotsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.typebots.$get>>,
) {
  return ['v1', '/v1/typebots', toValue(args)] as const
}

export function getV1TypebotsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.typebots.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Typebots<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.typebots.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.$get>>>>
          >,
          ReturnType<typeof getV1TypebotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1TypebotsMutationKey() {
  return ['v1', '/v1/typebots', 'POST'] as const
}

export function getPostV1TypebotsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.typebots.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.typebots.$post>) {
      return parseResponse(client.v1.typebots.$post(args, options))
    },
  })
}

export function usePostV1Typebots<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.typebots.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1TypebotsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.typebots)[':typebotId']['$get']>>,
) {
  return ['v1', '/v1/typebots/:typebotId', toValue(args)] as const
}

export function getV1TypebotsTypebotIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.typebots)[':typebotId']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TypebotsTypebotId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.typebots)[':typebotId']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteV1TypebotsTypebotIdMutationKey() {
  return ['v1', '/v1/typebots/:typebotId', 'DELETE'] as const
}

export function getDeleteV1TypebotsTypebotIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TypebotsTypebotIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['$delete']>) {
      return parseResponse(client.v1.typebots[':typebotId'].$delete(args, options))
    },
  })
}

export function useDeleteV1TypebotsTypebotId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.typebots)[':typebotId']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteV1TypebotsTypebotIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1TypebotsTypebotIdMutationKey() {
  return ['v1', '/v1/typebots/:typebotId', 'PATCH'] as const
}

export function getPatchV1TypebotsTypebotIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$patch']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchV1TypebotsTypebotIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['$patch']>) {
      return parseResponse(client.v1.typebots[':typebotId'].$patch(args, options))
    },
  })
}

export function usePatchV1TypebotsTypebotId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$patch']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.typebots)[':typebotId']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchV1TypebotsTypebotIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1TypebotsTypebotIdPublishMutationKey() {
  return ['v1', '/v1/typebots/:typebotId/publish', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdPublishMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['publish']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['publish']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdPublishMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['publish']['$post']>,
    ) {
      return parseResponse(client.v1.typebots[':typebotId'].publish.$post(args, options))
    },
  })
}

export function usePostV1TypebotsTypebotIdPublish<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['publish']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.typebots)[':typebotId']['publish']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1TypebotsTypebotIdPublishMutationOptions<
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

export function getPostV1TypebotsTypebotIdUnpublishMutationKey() {
  return ['v1', '/v1/typebots/:typebotId/unpublish', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdUnpublishMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['unpublish']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['unpublish']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdUnpublishMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['unpublish']['$post']>,
    ) {
      return parseResponse(client.v1.typebots[':typebotId'].unpublish.$post(args, options))
    },
  })
}

export function usePostV1TypebotsTypebotIdUnpublish<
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
                Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['unpublish']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.typebots)[':typebotId']['unpublish']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1TypebotsTypebotIdUnpublishMutationOptions<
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

export function getV1TypebotsTypebotIdPublishedTypebotQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/publishedTypebot', toValue(args)] as const
}

export function getV1TypebotsTypebotIdPublishedTypebotQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdPublishedTypebotQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].publishedTypebot.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TypebotsTypebotIdPublishedTypebot<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>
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
                  ReturnType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdPublishedTypebotQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdPublishedTypebotQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdPublishedTypebotQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].publishedTypebot.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1TypebotsImportMutationKey() {
  return ['v1', '/v1/typebots/import', 'POST'] as const
}

export function getPostV1TypebotsImportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.import.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.v1.typebots.import.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsImportMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.typebots.import.$post>) {
      return parseResponse(client.v1.typebots.import.$post(args, options))
    },
  })
}

export function usePostV1TypebotsImport<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.import.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.v1.typebots.import.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1TypebotsImportMutationOptions<TError, TOnMutateResult>(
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

export function getV1TypebotsTypebotIdWebhookBlocksQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/webhookBlocks', toValue(args)] as const
}

export function getV1TypebotsTypebotIdWebhookBlocksQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdWebhookBlocksQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].webhookBlocks.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TypebotsTypebotIdWebhookBlocks<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>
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
                  ReturnType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdWebhookBlocksQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].webhookBlocks.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
    >
  >,
) {
  return [
    'v1',
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/getResultExample',
    toValue(args),
  ] as const
}

export function getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() =>
      getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey(args),
    ),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].webhookBlocks[':blockId'].getResultExample.$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExample<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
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
                    (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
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
                    (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].webhookBlocks[':blockId'].getResultExample.$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeMutationKey() {
  return ['v1', '/v1/typebots/:typebotId/webhookBlocks/:blockId/subscribe', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['subscribe']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['subscribe']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['subscribe']['$post']
      >,
    ) {
      return parseResponse(
        client.v1.typebots[':typebotId'].webhookBlocks[':blockId'].subscribe.$post(args, options),
      )
    },
  })
}

export function usePostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribe<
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
                    (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['subscribe']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['subscribe']['$post']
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
  const mutationDefaults = getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeMutationOptions<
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

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeMutationKey() {
  return ['v1', '/v1/typebots/:typebotId/webhookBlocks/:blockId/unsubscribe', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['unsubscribe']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['unsubscribe']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['unsubscribe']['$post']
      >,
    ) {
      return parseResponse(
        client.v1.typebots[':typebotId'].webhookBlocks[':blockId'].unsubscribe.$post(args, options),
      )
    },
  })
}

export function usePostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribe<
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
                    (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['unsubscribe']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['unsubscribe']['$post']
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
  const mutationDefaults = getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeMutationOptions<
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

export function getV1TypebotsTypebotIdResultsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/results', toValue(args)] as const
}

export function getV1TypebotsTypebotIdResultsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdResultsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].results.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TypebotsTypebotIdResults<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdResultsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdResultsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].results.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteV1TypebotsTypebotIdResultsMutationKey() {
  return ['v1', '/v1/typebots/:typebotId/results', 'DELETE'] as const
}

export function getDeleteV1TypebotsTypebotIdResultsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['results']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TypebotsTypebotIdResultsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$delete']>,
    ) {
      return parseResponse(client.v1.typebots[':typebotId'].results.$delete(args, options))
    },
  })
}

export function useDeleteV1TypebotsTypebotIdResults<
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
                Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['results']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteV1TypebotsTypebotIdResultsMutationOptions<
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

export function getV1TypebotsTypebotIdResultsResultIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/results/:resultId', toValue(args)] as const
}

export function getV1TypebotsTypebotIdResultsResultIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdResultsResultIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].results[':resultId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TypebotsTypebotIdResultsResultId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>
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
                    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']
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
                    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
            ReturnType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdResultsResultIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].results[':resultId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
    >
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/results/:resultId/transcript', toValue(args)] as const
}

export function getV1TypebotsTypebotIdResultsResultIdTranscriptQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].results[':resultId'].transcript.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TypebotsTypebotIdResultsResultIdTranscript<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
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
                    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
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
                    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].results[':resultId'].transcript.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdResultsResultIdLogsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
    >
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/results/:resultId/logs', toValue(args)] as const
}

export function getV1TypebotsTypebotIdResultsResultIdLogsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdResultsResultIdLogsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].results[':resultId'].logs.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TypebotsTypebotIdResultsResultIdLogs<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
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
                    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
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
                    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdLogsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdResultsResultIdLogsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].results[':resultId'].logs.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
    >
  >,
) {
  return [
    'typebots',
    '/typebots/:typebotId/results/:resultId/blocks/:blockId/:fileName',
    toValue(args),
  ] as const
}

export function getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() =>
      getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey(args),
    ),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.typebots[':typebotId'].results[':resultId'].blocks[':blockId'][':fileName'].$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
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
                    (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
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
                    (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client.typebots[':typebotId'].results[':resultId'].blocks[':blockId'][':fileName'].$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getV1ThemeTemplatesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.themeTemplates.$get>>,
) {
  return ['v1', '/v1/themeTemplates', toValue(args)] as const
}

export function getV1ThemeTemplatesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.themeTemplates.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ThemeTemplatesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.themeTemplates.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ThemeTemplates<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.themeTemplates.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.themeTemplates.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.themeTemplates.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.themeTemplates.$get>>>
            >
          >,
          ReturnType<typeof getV1ThemeTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.themeTemplates.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1ThemeTemplatesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ThemeTemplatesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.themeTemplates.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1ThemeTemplatesThemeTemplateIdMutationKey() {
  return ['v1', '/v1/themeTemplates/:themeTemplateId', 'PUT'] as const
}

export function getPutV1ThemeTemplatesThemeTemplateIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1ThemeTemplatesThemeTemplateIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$put']>,
    ) {
      return parseResponse(client.v1.themeTemplates[':themeTemplateId'].$put(args, options))
    },
  })
}

export function usePutV1ThemeTemplatesThemeTemplateId<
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
                Awaited<ReturnType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutV1ThemeTemplatesThemeTemplateIdMutationOptions<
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

export function getDeleteV1ThemeTemplatesThemeTemplateIdMutationKey() {
  return ['v1', '/v1/themeTemplates/:themeTemplateId', 'DELETE'] as const
}

export function getDeleteV1ThemeTemplatesThemeTemplateIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ThemeTemplatesThemeTemplateIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$delete']>,
    ) {
      return parseResponse(client.v1.themeTemplates[':themeTemplateId'].$delete(args, options))
    },
  })
}

export function useDeleteV1ThemeTemplatesThemeTemplateId<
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
                  ReturnType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$delete']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteV1ThemeTemplatesThemeTemplateIdMutationOptions<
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

export function getV1TypebotsTypebotIdCollaboratorsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/collaborators', toValue(args)] as const
}

export function getV1TypebotsTypebotIdCollaboratorsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdCollaboratorsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.typebots[':typebotId'].collaborators.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TypebotsTypebotIdCollaborators<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>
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
                  ReturnType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1TypebotsTypebotIdCollaboratorsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdCollaboratorsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdCollaboratorsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.typebots[':typebotId'].collaborators.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CustomDomainsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['custom-domains']['$get']>>,
) {
  return ['v1', '/v1/custom-domains', toValue(args)] as const
}

export function getV1CustomDomainsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['custom-domains']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CustomDomainsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['custom-domains'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CustomDomains<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['custom-domains']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['custom-domains']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['custom-domains']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['custom-domains']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CustomDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['custom-domains']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CustomDomainsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CustomDomainsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['custom-domains'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1CustomDomainsMutationKey() {
  return ['v1', '/v1/custom-domains', 'POST'] as const
}

export function getPostV1CustomDomainsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['custom-domains']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['custom-domains']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomDomainsMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['custom-domains']['$post']>) {
      return parseResponse(client.v1['custom-domains'].$post(args, options))
    },
  })
}

export function usePostV1CustomDomains<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['custom-domains']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['custom-domains']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1CustomDomainsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1CustomDomainsNameMutationKey() {
  return ['v1', '/v1/custom-domains/:name', 'DELETE'] as const
}

export function getDeleteV1CustomDomainsNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1)['custom-domains'][':name']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['custom-domains'][':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CustomDomainsNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1)['custom-domains'][':name']['$delete']>,
    ) {
      return parseResponse(client.v1['custom-domains'][':name'].$delete(args, options))
    },
  })
}

export function useDeleteV1CustomDomainsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['custom-domains'][':name']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['custom-domains'][':name']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteV1CustomDomainsNameMutationOptions<TError, TOnMutateResult>(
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

export function getV1CustomDomainsNameVerifyQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>
  >,
) {
  return ['v1', '/v1/custom-domains/:name/verify', toValue(args)] as const
}

export function getV1CustomDomainsNameVerifyQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CustomDomainsNameVerifyQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['custom-domains'][':name'].verify.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CustomDomainsNameVerify<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CustomDomainsNameVerifyQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CustomDomainsNameVerifyQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CustomDomainsNameVerifyQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['custom-domains'][':name'].verify.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1WhatsappPreviewWebhookQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.whatsapp.preview.webhook.$get>>,
) {
  return ['v1', '/v1/whatsapp/preview/webhook', toValue(args)] as const
}

export function getV1WhatsappPreviewWebhookQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.whatsapp.preview.webhook.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1WhatsappPreviewWebhookQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.whatsapp.preview.webhook.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1WhatsappPreviewWebhook<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.whatsapp.preview.webhook.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.$get>>
              >
            >
          >,
          ReturnType<typeof getV1WhatsappPreviewWebhookQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1WhatsappPreviewWebhookQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WhatsappPreviewWebhookQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.whatsapp.preview.webhook.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1WhatsappPreviewWebhookMutationKey() {
  return ['v1', '/v1/whatsapp/preview/webhook', 'POST'] as const
}

export function getPostV1WhatsappPreviewWebhookMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.v1.whatsapp.preview.webhook.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1WhatsappPreviewWebhookMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.whatsapp.preview.webhook.$post>) {
      return parseResponse(client.v1.whatsapp.preview.webhook.$post(args, options))
    },
  })
}

export function usePostV1WhatsappPreviewWebhook<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.v1.whatsapp.preview.webhook.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1WhatsappPreviewWebhookMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1TypebotsTypebotIdWhatsappStartPreviewMutationKey() {
  return ['v1', '/v1/typebots/:typebotId/whatsapp/start-preview', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdWhatsappStartPreviewMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v1.typebots)[':typebotId']['whatsapp']['start-preview']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['whatsapp']['start-preview']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdWhatsappStartPreviewMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.typebots)[':typebotId']['whatsapp']['start-preview']['$post']
      >,
    ) {
      return parseResponse(
        client.v1.typebots[':typebotId'].whatsapp['start-preview'].$post(args, options),
      )
    },
  })
}

export function usePostV1TypebotsTypebotIdWhatsappStartPreview<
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
                    (typeof client.v1.typebots)[':typebotId']['whatsapp']['start-preview']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v1.typebots)[':typebotId']['whatsapp']['start-preview']['$post']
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
  const mutationDefaults = getPostV1TypebotsTypebotIdWhatsappStartPreviewMutationOptions<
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

export function getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
    >
  >,
) {
  return ['typebots', '/typebots/:typebotId/whatsapp/media/:mediaId', toValue(args)] as const
}

export function getTypebotsTypebotIdWhatsappMediaMediaIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.typebots[':typebotId'].whatsapp.media[':mediaId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useTypebotsTypebotIdWhatsappMediaMediaId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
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
                    (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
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
                    (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.typebots[':typebotId'].whatsapp.media[':mediaId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
    >
  >,
) {
  return [
    'typebots',
    '/typebots/:typebotId/whatsapp/media/preview/:mediaId',
    toValue(args),
  ] as const
}

export function getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.typebots[':typebotId'].whatsapp.media.preview[':mediaId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useTypebotsTypebotIdWhatsappMediaPreviewMediaId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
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
                    (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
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
                    (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.typebots[':typebotId'].whatsapp.media.preview[':mediaId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1FoldersFolderIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.folders)[':folderId']['$get']>>,
) {
  return ['v1', '/v1/folders/:folderId', toValue(args)] as const
}

export function getV1FoldersFolderIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.folders)[':folderId']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1FoldersFolderIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.folders[':folderId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1FoldersFolderId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.folders)[':folderId']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1FoldersFolderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1FoldersFolderIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FoldersFolderIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.folders[':folderId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteV1FoldersFolderIdMutationKey() {
  return ['v1', '/v1/folders/:folderId', 'DELETE'] as const
}

export function getDeleteV1FoldersFolderIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.folders)[':folderId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FoldersFolderIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.folders)[':folderId']['$delete']>) {
      return parseResponse(client.v1.folders[':folderId'].$delete(args, options))
    },
  })
}

export function useDeleteV1FoldersFolderId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.folders)[':folderId']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteV1FoldersFolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1FoldersFolderIdMutationKey() {
  return ['v1', '/v1/folders/:folderId', 'PATCH'] as const
}

export function getPatchV1FoldersFolderIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$patch']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.folders)[':folderId']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchV1FoldersFolderIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.folders)[':folderId']['$patch']>) {
      return parseResponse(client.v1.folders[':folderId'].$patch(args, options))
    },
  })
}

export function usePatchV1FoldersFolderId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$patch']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.folders)[':folderId']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchV1FoldersFolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1FoldersQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.folders.$get>>,
) {
  return ['v1', '/v1/folders', toValue(args)] as const
}

export function getV1FoldersQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.folders.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1FoldersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.folders.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Folders<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.folders.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.folders.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.folders.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.folders.$get>>>>
          >,
          ReturnType<typeof getV1FoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.folders.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1FoldersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FoldersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.folders.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1FoldersMutationKey() {
  return ['v1', '/v1/folders', 'POST'] as const
}

export function getPostV1FoldersMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.folders.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.folders.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1FoldersMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.folders.$post>) {
      return parseResponse(client.v1.folders.$post(args, options))
    },
  })
}

export function usePostV1Folders<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.folders.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.folders.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1FoldersMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailsUnsubscribeMutationKey() {
  return ['emails', '/emails/unsubscribe', 'POST'] as const
}

export function getPostEmailsUnsubscribeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.emails.unsubscribe.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.emails.unsubscribe.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostEmailsUnsubscribeMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.emails.unsubscribe.$post>) {
      return parseResponse(client.emails.unsubscribe.$post(args, options))
    },
  })
}

export function usePostEmailsUnsubscribe<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.emails.unsubscribe.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.emails.unsubscribe.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEmailsUnsubscribeMutationOptions<TError, TOnMutateResult>(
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

export function getPostEmailsUnsubscribeResubscribeMutationKey() {
  return ['emails', '/emails/unsubscribe/resubscribe', 'POST'] as const
}

export function getPostEmailsUnsubscribeResubscribeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.emails.unsubscribe.resubscribe.$post>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.emails.unsubscribe.resubscribe.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostEmailsUnsubscribeResubscribeMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.emails.unsubscribe.resubscribe.$post>) {
      return parseResponse(client.emails.unsubscribe.resubscribe.$post(args, options))
    },
  })
}

export function usePostEmailsUnsubscribeResubscribe<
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
                Awaited<ReturnType<typeof client.emails.unsubscribe.resubscribe.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.emails.unsubscribe.resubscribe.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEmailsUnsubscribeResubscribeMutationOptions<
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

export function getPatchV1UsersMeMutationKey() {
  return ['v1', '/v1/users/me', 'PATCH'] as const
}

export function getPatchV1UsersMeMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.me.$patch>>>>
    >,
    TError,
    InferRequestType<typeof client.v1.users.me.$patch>,
    TOnMutateResult
  >({
    mutationKey: getPatchV1UsersMeMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.users.me.$patch>) {
      return parseResponse(client.v1.users.me.$patch(args, options))
    },
  })
}

export function usePatchV1UsersMe<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.me.$patch>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.users.me.$patch>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchV1UsersMeMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersMeApiTokensQueryKey() {
  return ['v1', '/v1/users/me/api-tokens'] as const
}

export function getV1UsersMeApiTokensQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV1UsersMeApiTokensQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.users.me['api-tokens'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1UsersMeApiTokens<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['$get']>>>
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
                Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1UsersMeApiTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1UsersMeApiTokensQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV1UsersMeApiTokensQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.users.me['api-tokens'].$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1UsersMeApiTokensMutationKey() {
  return ['v1', '/v1/users/me/api-tokens', 'POST'] as const
}

export function getPostV1UsersMeApiTokensMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.users.me)['api-tokens']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersMeApiTokensMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.users.me)['api-tokens']['$post']>) {
      return parseResponse(client.v1.users.me['api-tokens'].$post(args, options))
    },
  })
}

export function usePostV1UsersMeApiTokens<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.users.me)['api-tokens']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1UsersMeApiTokensMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1UsersMeApiTokensTokenIdMutationKey() {
  return ['v1', '/v1/users/me/api-tokens/:tokenId', 'DELETE'] as const
}

export function getDeleteV1UsersMeApiTokensTokenIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens'][':tokenId']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.users.me)['api-tokens'][':tokenId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersMeApiTokensTokenIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.users.me)['api-tokens'][':tokenId']['$delete']>,
    ) {
      return parseResponse(client.v1.users.me['api-tokens'][':tokenId'].$delete(args, options))
    },
  })
}

export function useDeleteV1UsersMeApiTokensTokenId<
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
                  ReturnType<(typeof client.v1.users.me)['api-tokens'][':tokenId']['$delete']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.users.me)['api-tokens'][':tokenId']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteV1UsersMeApiTokensTokenIdMutationOptions<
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

export function getPostMockFailMutationKey() {
  return ['mock', '/mock/fail', 'POST'] as const
}

export function getPostMockFailMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.mock.fail.$post>>>>>,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPostMockFailMutationKey(),
    async mutationFn() {
      return parseResponse(client.mock.fail.$post(undefined, options))
    },
  })
}

export function usePostMockFail<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.mock.fail.$post>>>>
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
  const mutationDefaults = getPostMockFailMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMockMirrorBodyMutationKey() {
  return ['mock', '/mock/mirror-body', 'POST'] as const
}

export function getPostMockMirrorBodyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.mock)['mirror-body']['$post']>>>
      >
    >,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPostMockMirrorBodyMutationKey(),
    async mutationFn() {
      return parseResponse(client.mock['mirror-body'].$post(undefined, options))
    },
  })
}

export function usePostMockMirrorBody<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.mock)['mirror-body']['$post']>>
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
  const mutationDefaults = getPostMockMirrorBodyMutationOptions<TError, TOnMutateResult>(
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

export function getS3PrivateRestQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.s3.private)[':rest']['$get']>>,
) {
  return ['s3', '/s3/private/:rest', toValue(args)] as const
}

export function getS3PrivateRestQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.s3.private)[':rest']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getS3PrivateRestQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.s3.private[':rest'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useS3PrivateRest<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.s3.private)[':rest']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.s3.private)[':rest']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.s3.private)[':rest']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.s3.private)[':rest']['$get']>>>
            >
          >,
          ReturnType<typeof getS3PrivateRestQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.s3.private)[':rest']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getS3PrivateRestQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getS3PrivateRestQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.s3.private[':rest'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV3GenerateUploadUrlMutationKey() {
  return ['v3', '/v3/generate-upload-url', 'POST'] as const
}

export function getPostV3GenerateUploadUrlMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v3)['generate-upload-url']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v3)['generate-upload-url']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV3GenerateUploadUrlMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v3)['generate-upload-url']['$post']>) {
      return parseResponse(client.v3['generate-upload-url'].$post(args, options))
    },
  })
}

export function usePostV3GenerateUploadUrl<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v3)['generate-upload-url']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v3)['generate-upload-url']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV3GenerateUploadUrlMutationOptions<TError, TOnMutateResult>(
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

export function getCredentialsGoogleSheetsConsentUrlQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>
  >,
) {
  return ['credentials', '/credentials/google-sheets/consent-url', toValue(args)] as const
}

export function getCredentialsGoogleSheetsConsentUrlQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCredentialsGoogleSheetsConsentUrlQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.credentials['google-sheets']['consent-url'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCredentialsGoogleSheetsConsentUrl<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>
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
                  ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getCredentialsGoogleSheetsConsentUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCredentialsGoogleSheetsConsentUrlQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCredentialsGoogleSheetsConsentUrlQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.credentials['google-sheets']['consent-url'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getCredentialsGoogleSheetsCallbackQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.credentials)['google-sheets']['callback']['$get']>
  >,
) {
  return ['credentials', '/credentials/google-sheets/callback', toValue(args)] as const
}

export function getCredentialsGoogleSheetsCallbackQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.credentials)['google-sheets']['callback']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCredentialsGoogleSheetsCallbackQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.credentials['google-sheets'].callback.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCredentialsGoogleSheetsCallback<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.credentials)['google-sheets']['callback']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.credentials)['google-sheets']['callback']['$get']>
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
                  ReturnType<(typeof client.credentials)['google-sheets']['callback']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getCredentialsGoogleSheetsCallbackQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCredentialsGoogleSheetsCallbackQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCredentialsGoogleSheetsCallbackQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.credentials['google-sheets'].callback.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostResendWebhookMutationKey() {
  return ['resend', '/resend/webhook', 'POST'] as const
}

export function getPostResendWebhookMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.resend.webhook.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.resend.webhook.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostResendWebhookMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.resend.webhook.$post>) {
      return parseResponse(client.resend.webhook.$post(args, options))
    },
  })
}

export function usePostResendWebhook<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.resend.webhook.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.resend.webhook.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostResendWebhookMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1SessionsSessionIdContinueChatMutationKey() {
  return ['v1', '/v1/sessions/:sessionId/continueChat', 'POST'] as const
}

export function getPostV1SessionsSessionIdContinueChatMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.sessions)[':sessionId']['continueChat']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.sessions)[':sessionId']['continueChat']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1SessionsSessionIdContinueChatMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.sessions)[':sessionId']['continueChat']['$post']>,
    ) {
      return parseResponse(client.v1.sessions[':sessionId'].continueChat.$post(args, options))
    },
  })
}

export function usePostV1SessionsSessionIdContinueChat<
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
                  ReturnType<(typeof client.v1.sessions)[':sessionId']['continueChat']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.sessions)[':sessionId']['continueChat']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1SessionsSessionIdContinueChatMutationOptions<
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

export function getPostV1TypebotsTypebotIdPreviewStartChatMutationKey() {
  return ['v1', '/v1/typebots/:typebotId/preview/startChat', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdPreviewStartChatMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.v1.typebots)[':typebotId']['preview']['startChat']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['preview']['startChat']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdPreviewStartChatMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.typebots)[':typebotId']['preview']['startChat']['$post']
      >,
    ) {
      return parseResponse(client.v1.typebots[':typebotId'].preview.startChat.$post(args, options))
    },
  })
}

export function usePostV1TypebotsTypebotIdPreviewStartChat<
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
                    (typeof client.v1.typebots)[':typebotId']['preview']['startChat']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v1.typebots)[':typebotId']['preview']['startChat']['$post']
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
  const mutationDefaults = getPostV1TypebotsTypebotIdPreviewStartChatMutationOptions<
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

export function getPostV1TemplatesTemplateSlugPreviewStartChatMutationKey() {
  return ['v1', '/v1/templates/:templateSlug/preview/startChat', 'POST'] as const
}

export function getPostV1TemplatesTemplateSlugPreviewStartChatMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v1.templates)[':templateSlug']['preview']['startChat']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.v1.templates)[':templateSlug']['preview']['startChat']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostV1TemplatesTemplateSlugPreviewStartChatMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.templates)[':templateSlug']['preview']['startChat']['$post']
      >,
    ) {
      return parseResponse(
        client.v1.templates[':templateSlug'].preview.startChat.$post(args, options),
      )
    },
  })
}

export function usePostV1TemplatesTemplateSlugPreviewStartChat<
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
                    (typeof client.v1.templates)[':templateSlug']['preview']['startChat']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v1.templates)[':templateSlug']['preview']['startChat']['$post']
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
  const mutationDefaults = getPostV1TemplatesTemplateSlugPreviewStartChatMutationOptions<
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

export function getBlockTypeOauthAuthorizeQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)[':blockType']['oauth']['authorize']['$get']>
  >,
) {
  return [':blockType', '/:blockType/oauth/authorize', toValue(args)] as const
}

export function getBlockTypeOauthAuthorizeQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)[':blockType']['oauth']['authorize']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getBlockTypeOauthAuthorizeQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client[':blockType'].oauth.authorize.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useBlockTypeOauthAuthorize<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)[':blockType']['oauth']['authorize']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)[':blockType']['oauth']['authorize']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)[':blockType']['oauth']['authorize']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)[':blockType']['oauth']['authorize']['$get']>>
              >
            >
          >,
          ReturnType<typeof getBlockTypeOauthAuthorizeQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client)[':blockType']['oauth']['authorize']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getBlockTypeOauthAuthorizeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getBlockTypeOauthAuthorizeQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client[':blockType'].oauth.authorize.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostStripeWebhookMutationKey() {
  return ['stripe', '/stripe/webhook', 'POST'] as const
}

export function getPostStripeWebhookMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.stripe.webhook.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.stripe.webhook.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostStripeWebhookMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.stripe.webhook.$post>) {
      return parseResponse(client.stripe.webhook.$post(args, options))
    },
  })
}

export function usePostStripeWebhook<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.stripe.webhook.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.stripe.webhook.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostStripeWebhookMutationOptions<TError, TOnMutateResult>(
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

export function getV1BillingUsageQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.billing.usage.$get>>,
) {
  return ['v1', '/v1/billing/usage', toValue(args)] as const
}

export function getV1BillingUsageQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.billing.usage.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BillingUsageQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.billing.usage.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BillingUsage<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.usage.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.billing.usage.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.usage.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.usage.$get>>>
            >
          >,
          ReturnType<typeof getV1BillingUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.usage.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1BillingUsageQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BillingUsageQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.billing.usage.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1BillingInvoicesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.billing.invoices.$get>>,
) {
  return ['v1', '/v1/billing/invoices', toValue(args)] as const
}

export function getV1BillingInvoicesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.billing.invoices.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BillingInvoicesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.billing.invoices.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BillingInvoices<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.invoices.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.billing.invoices.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.invoices.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.invoices.$get>>>
            >
          >,
          ReturnType<typeof getV1BillingInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.invoices.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1BillingInvoicesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BillingInvoicesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.billing.invoices.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}
