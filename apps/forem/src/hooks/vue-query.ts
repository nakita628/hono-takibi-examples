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

export function getApiAgentSessionsQueryKey() {
  return ['api', '/api/agent_sessions'] as const
}

export function getApiAgentSessionsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiAgentSessionsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.agent_sessions.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAgentSessions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.$get>>>
            >
          >,
          ReturnType<typeof getApiAgentSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiAgentSessionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiAgentSessionsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.agent_sessions.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiAgentSessionsMutationKey() {
  return ['api', '/api/agent_sessions', 'POST'] as const
}

export function getPostApiAgentSessionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.agent_sessions.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAgentSessionsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.agent_sessions.$post>) {
      return parseResponse(client.api.agent_sessions.$post(args, options))
    },
  })
}

export function usePostApiAgentSessions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.agent_sessions.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiAgentSessionsMutationOptions<TError, TOnMutateResult>(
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

export function getApiAgentSessionsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.agent_sessions)[':id']['$get']>>,
) {
  return ['api', '/api/agent_sessions/:id', toValue(args)] as const
}

export function getApiAgentSessionsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.agent_sessions)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAgentSessionsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.agent_sessions[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAgentSessionsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.agent_sessions)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiAgentSessionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAgentSessionsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAgentSessionsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.agent_sessions[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiAgentSessionsPresignMutationKey() {
  return ['api', '/api/agent_sessions/presign', 'POST'] as const
}

export function getPostApiAgentSessionsPresignMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.presign.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.agent_sessions.presign.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAgentSessionsPresignMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.agent_sessions.presign.$post>) {
      return parseResponse(client.api.agent_sessions.presign.$post(args, options))
    },
  })
}

export function usePostApiAgentSessionsPresign<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.agent_sessions.presign.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.agent_sessions.presign.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiAgentSessionsPresignMutationOptions<TError, TOnMutateResult>(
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

export function getApiAgentSessionsIdRawUrlQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>
  >,
) {
  return ['api', '/api/agent_sessions/:id/raw_url', toValue(args)] as const
}

export function getApiAgentSessionsIdRawUrlQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAgentSessionsIdRawUrlQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.agent_sessions[':id'].raw_url.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAgentSessionsIdRawUrl<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiAgentSessionsIdRawUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAgentSessionsIdRawUrlQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAgentSessionsIdRawUrlQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.agent_sessions[':id'].raw_url.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiAnalyticsTotalsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.totals.$get>>,
) {
  return ['api', '/api/analytics/totals', toValue(args)] as const
}

export function getApiAnalyticsTotalsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.totals.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAnalyticsTotalsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.analytics.totals.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAnalyticsTotals<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.totals.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.totals.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.totals.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.totals.$get>>>
            >
          >,
          ReturnType<typeof getApiAnalyticsTotalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.totals.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsTotalsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAnalyticsTotalsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.analytics.totals.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiAnalyticsHistoricalQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.historical.$get>>,
) {
  return ['api', '/api/analytics/historical', toValue(args)] as const
}

export function getApiAnalyticsHistoricalQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.historical.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAnalyticsHistoricalQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.analytics.historical.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAnalyticsHistorical<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.historical.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.historical.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.historical.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.historical.$get>>>
            >
          >,
          ReturnType<typeof getApiAnalyticsHistoricalQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.historical.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsHistoricalQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAnalyticsHistoricalQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.analytics.historical.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiAnalyticsPastDayQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.past_day.$get>>,
) {
  return ['api', '/api/analytics/past_day', toValue(args)] as const
}

export function getApiAnalyticsPastDayQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.past_day.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAnalyticsPastDayQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.analytics.past_day.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAnalyticsPastDay<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.past_day.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.past_day.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.past_day.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.past_day.$get>>>
            >
          >,
          ReturnType<typeof getApiAnalyticsPastDayQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.past_day.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsPastDayQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAnalyticsPastDayQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.analytics.past_day.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiAnalyticsReferrersQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.referrers.$get>>,
) {
  return ['api', '/api/analytics/referrers', toValue(args)] as const
}

export function getApiAnalyticsReferrersQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.referrers.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAnalyticsReferrersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.analytics.referrers.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAnalyticsReferrers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.referrers.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.referrers.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.referrers.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.referrers.$get>>>
            >
          >,
          ReturnType<typeof getApiAnalyticsReferrersQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.referrers.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsReferrersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAnalyticsReferrersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.analytics.referrers.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiAnalyticsTopContributorsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.top_contributors.$get>>,
) {
  return ['api', '/api/analytics/top_contributors', toValue(args)] as const
}

export function getApiAnalyticsTopContributorsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.top_contributors.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAnalyticsTopContributorsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.analytics.top_contributors.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAnalyticsTopContributors<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.top_contributors.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.top_contributors.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.analytics.top_contributors.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.analytics.top_contributors.$get>>
              >
            >
          >,
          ReturnType<typeof getApiAnalyticsTopContributorsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.top_contributors.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsTopContributorsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAnalyticsTopContributorsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.analytics.top_contributors.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiAnalyticsFollowerEngagementQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.follower_engagement.$get>>,
) {
  return ['api', '/api/analytics/follower_engagement', toValue(args)] as const
}

export function getApiAnalyticsFollowerEngagementQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.follower_engagement.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAnalyticsFollowerEngagementQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.analytics.follower_engagement.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAnalyticsFollowerEngagement<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.analytics.follower_engagement.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.follower_engagement.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.analytics.follower_engagement.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.analytics.follower_engagement.$get>>
              >
            >
          >,
          ReturnType<typeof getApiAnalyticsFollowerEngagementQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<typeof client.api.analytics.follower_engagement.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsFollowerEngagementQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAnalyticsFollowerEngagementQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.analytics.follower_engagement.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiAnalyticsDashboardQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.dashboard.$get>>,
) {
  return ['api', '/api/analytics/dashboard', toValue(args)] as const
}

export function getApiAnalyticsDashboardQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.dashboard.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAnalyticsDashboardQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.analytics.dashboard.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAnalyticsDashboard<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.dashboard.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.dashboard.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.dashboard.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.dashboard.$get>>>
            >
          >,
          ReturnType<typeof getApiAnalyticsDashboardQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.dashboard.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsDashboardQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAnalyticsDashboardQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.analytics.dashboard.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiAnalyticsHeatmapQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.heatmap.$get>>,
) {
  return ['api', '/api/analytics/heatmap', toValue(args)] as const
}

export function getApiAnalyticsHeatmapQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.heatmap.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAnalyticsHeatmapQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.analytics.heatmap.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAnalyticsHeatmap<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.heatmap.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.analytics.heatmap.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.heatmap.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.heatmap.$get>>>
            >
          >,
          ReturnType<typeof getApiAnalyticsHeatmapQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.heatmap.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsHeatmapQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAnalyticsHeatmapQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.analytics.heatmap.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiArticlesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.$get>>,
) {
  return ['api', '/api/articles', toValue(args)] as const
}

export function getApiArticlesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiArticlesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.articles.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiArticles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.$get>>>>
          >,
          ReturnType<typeof getApiArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiArticlesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiArticlesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.articles.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiArticlesMutationKey() {
  return ['api', '/api/articles', 'POST'] as const
}

export function getPostApiArticlesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.articles.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiArticlesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.articles.$post>) {
      return parseResponse(client.api.articles.$post(args, options))
    },
  })
}

export function usePostApiArticles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.articles.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiArticlesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiArticlesSearchQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.search.$get>>,
) {
  return ['api', '/api/articles/search', toValue(args)] as const
}

export function getApiArticlesSearchQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.search.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiArticlesSearchQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.articles.search.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiArticlesSearch<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.search.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.search.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.search.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.search.$get>>>
            >
          >,
          ReturnType<typeof getApiArticlesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.search.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesSearchQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiArticlesSearchQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.articles.search.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiArticlesLatestQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.latest.$get>>,
) {
  return ['api', '/api/articles/latest', toValue(args)] as const
}

export function getApiArticlesLatestQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.latest.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiArticlesLatestQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.articles.latest.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiArticlesLatest<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.latest.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.latest.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.latest.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.latest.$get>>>
            >
          >,
          ReturnType<typeof getApiArticlesLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.latest.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesLatestQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiArticlesLatestQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.articles.latest.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiArticlesIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.articles)[':id']['$get']>>,
) {
  return ['api', '/api/articles/:id', toValue(args)] as const
}

export function getApiArticlesIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.articles)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiArticlesIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.articles[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiArticlesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.articles)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.articles)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.articles)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.articles)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getApiArticlesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.articles)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiArticlesIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.articles[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiArticlesIdMutationKey() {
  return ['api', '/api/articles/:id', 'PUT'] as const
}

export function getPutApiArticlesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.articles)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.articles)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiArticlesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.articles)[':id']['$put']>) {
      return parseResponse(client.api.articles[':id'].$put(args, options))
    },
  })
}

export function usePutApiArticlesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.articles)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.api.articles)[':id']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiArticlesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiArticlesUsernameSlugQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.articles)[':username'][':slug']['$get']>
  >,
) {
  return ['api', '/api/articles/:username/:slug', toValue(args)] as const
}

export function getApiArticlesUsernameSlugQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.articles)[':username'][':slug']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiArticlesUsernameSlugQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.articles[':username'][':slug'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiArticlesUsernameSlug<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.articles)[':username'][':slug']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.articles)[':username'][':slug']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.articles)[':username'][':slug']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.articles)[':username'][':slug']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiArticlesUsernameSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.articles)[':username'][':slug']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesUsernameSlugQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiArticlesUsernameSlugQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.articles[':username'][':slug'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiArticlesMeQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.$get>>,
) {
  return ['api', '/api/articles/me', toValue(args)] as const
}

export function getApiArticlesMeQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiArticlesMeQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.articles.me.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiArticlesMe<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.$get>>>
            >
          >,
          ReturnType<typeof getApiArticlesMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiArticlesMeQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.articles.me.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiArticlesMePublishedQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.published.$get>>,
) {
  return ['api', '/api/articles/me/published', toValue(args)] as const
}

export function getApiArticlesMePublishedQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.published.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiArticlesMePublishedQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.articles.me.published.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiArticlesMePublished<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.published.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.published.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.articles.me.published.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.articles.me.published.$get>>
              >
            >
          >,
          ReturnType<typeof getApiArticlesMePublishedQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.published.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesMePublishedQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiArticlesMePublishedQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.articles.me.published.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiArticlesMeUnpublishedQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.unpublished.$get>>,
) {
  return ['api', '/api/articles/me/unpublished', toValue(args)] as const
}

export function getApiArticlesMeUnpublishedQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.unpublished.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiArticlesMeUnpublishedQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.articles.me.unpublished.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiArticlesMeUnpublished<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.unpublished.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.unpublished.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.articles.me.unpublished.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.articles.me.unpublished.$get>>
              >
            >
          >,
          ReturnType<typeof getApiArticlesMeUnpublishedQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.unpublished.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeUnpublishedQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiArticlesMeUnpublishedQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.articles.me.unpublished.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiArticlesMeAllQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.all.$get>>,
) {
  return ['api', '/api/articles/me/all', toValue(args)] as const
}

export function getApiArticlesMeAllQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.all.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiArticlesMeAllQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.articles.me.all.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiArticlesMeAll<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.all.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.me.all.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.all.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.all.$get>>>
            >
          >,
          ReturnType<typeof getApiArticlesMeAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.all.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeAllQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiArticlesMeAllQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.articles.me.all.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiArticlesIdUnpublishMutationKey() {
  return ['api', '/api/articles/:id/unpublish', 'PUT'] as const
}

export function getPutApiArticlesIdUnpublishMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.articles)[':id']['unpublish']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.articles)[':id']['unpublish']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiArticlesIdUnpublishMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.articles)[':id']['unpublish']['$put']>,
    ) {
      return parseResponse(client.api.articles[':id'].unpublish.$put(args, options))
    },
  })
}

export function usePutApiArticlesIdUnpublish<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.articles)[':id']['unpublish']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.articles)[':id']['unpublish']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiArticlesIdUnpublishMutationOptions<TError, TOnMutateResult>(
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

export function getApiArticlesSemanticSearchQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.semantic_search.$get>>,
) {
  return ['api', '/api/articles/semantic_search', toValue(args)] as const
}

export function getApiArticlesSemanticSearchQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.semantic_search.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiArticlesSemanticSearchQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.articles.semantic_search.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiArticlesSemanticSearch<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.semantic_search.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.articles.semantic_search.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.articles.semantic_search.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.articles.semantic_search.$get>>
              >
            >
          >,
          ReturnType<typeof getApiArticlesSemanticSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.semantic_search.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesSemanticSearchQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiArticlesSemanticSearchQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.articles.semantic_search.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiArticlesPreviewMutationKey() {
  return ['api', '/api/articles/preview', 'POST'] as const
}

export function getPostApiArticlesPreviewMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.preview.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.articles.preview.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiArticlesPreviewMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.articles.preview.$post>) {
      return parseResponse(client.api.articles.preview.$post(args, options))
    },
  })
}

export function usePostApiArticlesPreview<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.preview.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.articles.preview.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiArticlesPreviewMutationOptions<TError, TOnMutateResult>(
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

export function getApiSegmentsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.segments.$get>>,
) {
  return ['api', '/api/segments', toValue(args)] as const
}

export function getApiSegmentsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.segments.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSegmentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.segments.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiSegments<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.segments.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.segments.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.segments.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.segments.$get>>>>
          >,
          ReturnType<typeof getApiSegmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.segments.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiSegmentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSegmentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.segments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiSegmentsMutationKey() {
  return ['api', '/api/segments', 'POST'] as const
}

export function getPostApiSegmentsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.segments.$post>>>>
    >,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPostApiSegmentsMutationKey(),
    async mutationFn() {
      return parseResponse(client.api.segments.$post(undefined, options))
    },
  })
}

export function usePostApiSegments<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.segments.$post>>>>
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
  const mutationDefaults = getPostApiSegmentsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSegmentsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.segments)[':id']['$get']>>,
) {
  return ['api', '/api/segments/:id', toValue(args)] as const
}

export function getApiSegmentsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.segments)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSegmentsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.segments[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSegmentsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.segments)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.segments)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.segments)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.segments)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getApiSegmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.segments)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSegmentsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSegmentsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.segments[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiSegmentsIdMutationKey() {
  return ['api', '/api/segments/:id', 'DELETE'] as const
}

export function getDeleteApiSegmentsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.segments)[':id']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.segments)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSegmentsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.segments)[':id']['$delete']>) {
      return parseResponse(client.api.segments[':id'].$delete(args, options))
    },
  })
}

export function useDeleteApiSegmentsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.segments)[':id']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.segments)[':id']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiSegmentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiSegmentsIdUsersQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.segments)[':id']['users']['$get']>>,
) {
  return ['api', '/api/segments/:id/users', toValue(args)] as const
}

export function getApiSegmentsIdUsersQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.segments)[':id']['users']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSegmentsIdUsersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.segments[':id'].users.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSegmentsIdUsers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.segments)[':id']['users']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.segments)[':id']['users']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.segments)[':id']['users']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.segments)[':id']['users']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiSegmentsIdUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.segments)[':id']['users']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSegmentsIdUsersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSegmentsIdUsersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.segments[':id'].users.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiSegmentsIdAddUsersMutationKey() {
  return ['api', '/api/segments/:id/add_users', 'PUT'] as const
}

export function getPutApiSegmentsIdAddUsersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.segments)[':id']['add_users']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.segments)[':id']['add_users']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiSegmentsIdAddUsersMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.segments)[':id']['add_users']['$put']>,
    ) {
      return parseResponse(client.api.segments[':id'].add_users.$put(args, options))
    },
  })
}

export function usePutApiSegmentsIdAddUsers<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.segments)[':id']['add_users']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.segments)[':id']['add_users']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiSegmentsIdAddUsersMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiSegmentsIdRemoveUsersMutationKey() {
  return ['api', '/api/segments/:id/remove_users', 'PUT'] as const
}

export function getPutApiSegmentsIdRemoveUsersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.segments)[':id']['remove_users']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.segments)[':id']['remove_users']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiSegmentsIdRemoveUsersMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.segments)[':id']['remove_users']['$put']>,
    ) {
      return parseResponse(client.api.segments[':id'].remove_users.$put(args, options))
    },
  })
}

export function usePutApiSegmentsIdRemoveUsers<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.segments)[':id']['remove_users']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.segments)[':id']['remove_users']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiSegmentsIdRemoveUsersMutationOptions<TError, TOnMutateResult>(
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

export function getApiBadgeAchievementsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.badge_achievements.$get>>,
) {
  return ['api', '/api/badge_achievements', toValue(args)] as const
}

export function getApiBadgeAchievementsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.badge_achievements.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBadgeAchievementsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.badge_achievements.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBadgeAchievements<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badge_achievements.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.badge_achievements.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.badge_achievements.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.badge_achievements.$get>>>
            >
          >,
          ReturnType<typeof getApiBadgeAchievementsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.badge_achievements.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBadgeAchievementsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBadgeAchievementsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.badge_achievements.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiBadgeAchievementsMutationKey() {
  return ['api', '/api/badge_achievements', 'POST'] as const
}

export function getPostApiBadgeAchievementsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.badge_achievements.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.badge_achievements.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBadgeAchievementsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.badge_achievements.$post>) {
      return parseResponse(client.api.badge_achievements.$post(args, options))
    },
  })
}

export function usePostApiBadgeAchievements<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.badge_achievements.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.badge_achievements.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiBadgeAchievementsMutationOptions<TError, TOnMutateResult>(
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

export function getApiBadgeAchievementsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.badge_achievements)[':id']['$get']>>,
) {
  return ['api', '/api/badge_achievements/:id', toValue(args)] as const
}

export function getApiBadgeAchievementsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.badge_achievements)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBadgeAchievementsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.badge_achievements[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBadgeAchievementsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.badge_achievements)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.badge_achievements)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.badge_achievements)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.badge_achievements)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiBadgeAchievementsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.badge_achievements)[':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBadgeAchievementsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBadgeAchievementsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.badge_achievements[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiBadgeAchievementsIdMutationKey() {
  return ['api', '/api/badge_achievements/:id', 'DELETE'] as const
}

export function getDeleteApiBadgeAchievementsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.badge_achievements)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.badge_achievements)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBadgeAchievementsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.badge_achievements)[':id']['$delete']>,
    ) {
      return parseResponse(client.api.badge_achievements[':id'].$delete(args, options))
    },
  })
}

export function useDeleteApiBadgeAchievementsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.badge_achievements)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.badge_achievements)[':id']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiBadgeAchievementsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiBadgesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.badges.$get>>,
) {
  return ['api', '/api/badges', toValue(args)] as const
}

export function getApiBadgesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.badges.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBadgesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.badges.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiBadges<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badges.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.badges.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badges.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badges.$get>>>>
          >,
          ReturnType<typeof getApiBadgesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badges.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiBadgesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBadgesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.badges.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiBadgesMutationKey() {
  return ['api', '/api/badges', 'POST'] as const
}

export function getPostApiBadgesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badges.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.badges.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBadgesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.badges.$post>) {
      return parseResponse(client.api.badges.$post(args, options))
    },
  })
}

export function usePostApiBadges<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badges.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.badges.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiBadgesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiBadgesIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.badges)[':id']['$get']>>,
) {
  return ['api', '/api/badges/:id', toValue(args)] as const
}

export function getApiBadgesIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.badges)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBadgesIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.badges[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBadgesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.badges)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getApiBadgesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBadgesIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBadgesIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.badges[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiBadgesIdMutationKey() {
  return ['api', '/api/badges/:id', 'DELETE'] as const
}

export function getDeleteApiBadgesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.badges)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBadgesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.badges)[':id']['$delete']>) {
      return parseResponse(client.api.badges[':id'].$delete(args, options))
    },
  })
}

export function useDeleteApiBadgesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.badges)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.badges)[':id']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiBadgesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiBadgesIdMutationKey() {
  return ['api', '/api/badges/:id', 'PATCH'] as const
}

export function getPatchApiBadgesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$patch']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.badges)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchApiBadgesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.badges)[':id']['$patch']>) {
      return parseResponse(client.api.badges[':id'].$patch(args, options))
    },
  })
}

export function usePatchApiBadgesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$patch']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.api.badges)[':id']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchApiBadgesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiBillboardCampaignsQueryKey() {
  return ['api', '/api/billboard_campaigns'] as const
}

export function getApiBillboardCampaignsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiBillboardCampaignsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.billboard_campaigns.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBillboardCampaigns<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.billboard_campaigns.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.billboard_campaigns.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.billboard_campaigns.$get>>>
            >
          >,
          ReturnType<typeof getApiBillboardCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.billboard_campaigns.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBillboardCampaignsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiBillboardCampaignsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.billboard_campaigns.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiBillboardCampaignsMutationKey() {
  return ['api', '/api/billboard_campaigns', 'POST'] as const
}

export function getPostApiBillboardCampaignsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.billboard_campaigns.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.billboard_campaigns.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBillboardCampaignsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.billboard_campaigns.$post>) {
      return parseResponse(client.api.billboard_campaigns.$post(args, options))
    },
  })
}

export function usePostApiBillboardCampaigns<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.billboard_campaigns.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.billboard_campaigns.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiBillboardCampaignsMutationOptions<TError, TOnMutateResult>(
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

export function getApiBillboardCampaignsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.billboard_campaigns)[':id']['$get']>>,
) {
  return ['api', '/api/billboard_campaigns/:id', toValue(args)] as const
}

export function getApiBillboardCampaignsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.billboard_campaigns)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBillboardCampaignsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.billboard_campaigns[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBillboardCampaignsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.billboard_campaigns)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.billboard_campaigns)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.billboard_campaigns)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.billboard_campaigns)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiBillboardCampaignsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.billboard_campaigns)[':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBillboardCampaignsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBillboardCampaignsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.billboard_campaigns[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiBillboardCampaignsIdMutationKey() {
  return ['api', '/api/billboard_campaigns/:id', 'PUT'] as const
}

export function getPutApiBillboardCampaignsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.billboard_campaigns)[':id']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.billboard_campaigns)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiBillboardCampaignsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.billboard_campaigns)[':id']['$put']>,
    ) {
      return parseResponse(client.api.billboard_campaigns[':id'].$put(args, options))
    },
  })
}

export function usePutApiBillboardCampaignsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.billboard_campaigns)[':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.billboard_campaigns)[':id']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiBillboardCampaignsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiBillboardsQueryKey() {
  return ['api', '/api/billboards'] as const
}

export function getApiBillboardsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiBillboardsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.billboards.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiBillboards<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.$get>>>>
          >,
          ReturnType<typeof getApiBillboardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiBillboardsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiBillboardsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.billboards.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiBillboardsMutationKey() {
  return ['api', '/api/billboards', 'POST'] as const
}

export function getPostApiBillboardsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.billboards.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBillboardsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.billboards.$post>) {
      return parseResponse(client.api.billboards.$post(args, options))
    },
  })
}

export function usePostApiBillboards<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.billboards.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiBillboardsMutationOptions<TError, TOnMutateResult>(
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

export function getApiBillboardsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.billboards)[':id']['$get']>>,
) {
  return ['api', '/api/billboards/:id', toValue(args)] as const
}

export function getApiBillboardsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.billboards)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBillboardsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.billboards[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBillboardsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.billboards)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.billboards)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.billboards)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.billboards)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiBillboardsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.billboards)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBillboardsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBillboardsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.billboards[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiBillboardsIdMutationKey() {
  return ['api', '/api/billboards/:id', 'PUT'] as const
}

export function getPutApiBillboardsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.billboards)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.billboards)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiBillboardsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.billboards)[':id']['$put']>) {
      return parseResponse(client.api.billboards[':id'].$put(args, options))
    },
  })
}

export function usePutApiBillboardsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.billboards)[':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.billboards)[':id']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiBillboardsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiBillboardsIdUnpublishMutationKey() {
  return ['api', '/api/billboards/:id/unpublish', 'PUT'] as const
}

export function getPutApiBillboardsIdUnpublishMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.billboards)[':id']['unpublish']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.billboards)[':id']['unpublish']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiBillboardsIdUnpublishMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.billboards)[':id']['unpublish']['$put']>,
    ) {
      return parseResponse(client.api.billboards[':id'].unpublish.$put(args, options))
    },
  })
}

export function usePutApiBillboardsIdUnpublish<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.billboards)[':id']['unpublish']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.billboards)[':id']['unpublish']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiBillboardsIdUnpublishMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiBillboardsPreviewMutationKey() {
  return ['api', '/api/billboards/preview', 'POST'] as const
}

export function getPostApiBillboardsPreviewMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.preview.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.billboards.preview.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBillboardsPreviewMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.billboards.preview.$post>) {
      return parseResponse(client.api.billboards.preview.$post(args, options))
    },
  })
}

export function usePostApiBillboardsPreview<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.preview.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.billboards.preview.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiBillboardsPreviewMutationOptions<TError, TOnMutateResult>(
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

export function getApiCommentsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.comments.$get>>,
) {
  return ['api', '/api/comments', toValue(args)] as const
}

export function getApiCommentsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.comments.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCommentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.comments.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiComments<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.comments.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.comments.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.comments.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.comments.$get>>>>
          >,
          ReturnType<typeof getApiCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.comments.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiCommentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCommentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.comments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiCommentsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.comments)[':id']['$get']>>,
) {
  return ['api', '/api/comments/:id', toValue(args)] as const
}

export function getApiCommentsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.comments)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCommentsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.comments[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCommentsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.comments)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.comments)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.comments)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.comments)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getApiCommentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.comments)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCommentsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCommentsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.comments[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiCommentsPreviewMutationKey() {
  return ['api', '/api/comments/preview', 'POST'] as const
}

export function getPostApiCommentsPreviewMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.comments.preview.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.comments.preview.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCommentsPreviewMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.comments.preview.$post>) {
      return parseResponse(client.api.comments.preview.$post(args, options))
    },
  })
}

export function usePostApiCommentsPreview<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.comments.preview.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.comments.preview.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiCommentsPreviewMutationOptions<TError, TOnMutateResult>(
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

export function getApiConceptsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.concepts.$get>>,
) {
  return ['api', '/api/concepts', toValue(args)] as const
}

export function getApiConceptsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.concepts.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiConceptsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.concepts.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiConcepts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.concepts.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.$get>>>>
          >,
          ReturnType<typeof getApiConceptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiConceptsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiConceptsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.concepts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiConceptsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.concepts)[':id']['$get']>>,
) {
  return ['api', '/api/concepts/:id', toValue(args)] as const
}

export function getApiConceptsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.concepts)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiConceptsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.concepts[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiConceptsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.concepts)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.concepts)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.concepts)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.concepts)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getApiConceptsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.concepts)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiConceptsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiConceptsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.concepts[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPatchApiConceptsIdMutationKey() {
  return ['api', '/api/concepts/:id', 'PATCH'] as const
}

export function getPatchApiConceptsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.concepts)[':id']['$patch']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.concepts)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchApiConceptsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.concepts)[':id']['$patch']>) {
      return parseResponse(client.api.concepts[':id'].$patch(args, options))
    },
  })
}

export function usePatchApiConceptsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.concepts)[':id']['$patch']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.concepts)[':id']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchApiConceptsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiConceptsIdArticlesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.concepts)[':id']['articles']['$get']>>,
) {
  return ['api', '/api/concepts/:id/articles', toValue(args)] as const
}

export function getApiConceptsIdArticlesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.concepts)[':id']['articles']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiConceptsIdArticlesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.concepts[':id'].articles.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiConceptsIdArticles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.concepts)[':id']['articles']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.concepts)[':id']['articles']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.concepts)[':id']['articles']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.concepts)[':id']['articles']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiConceptsIdArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.concepts)[':id']['articles']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiConceptsIdArticlesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiConceptsIdArticlesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.concepts[':id'].articles.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiAdminConceptsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.admin.concepts.$get>>,
) {
  return ['api', '/api/admin/concepts', toValue(args)] as const
}

export function getApiAdminConceptsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.admin.concepts.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAdminConceptsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.admin.concepts.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAdminConcepts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.concepts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.admin.concepts.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.concepts.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.concepts.$get>>>
            >
          >,
          ReturnType<typeof getApiAdminConceptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.concepts.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminConceptsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAdminConceptsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.admin.concepts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiAdminConceptsMutationKey() {
  return ['api', '/api/admin/concepts', 'POST'] as const
}

export function getPostApiAdminConceptsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.concepts.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.admin.concepts.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminConceptsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.admin.concepts.$post>) {
      return parseResponse(client.api.admin.concepts.$post(args, options))
    },
  })
}

export function usePostApiAdminConcepts<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.concepts.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.admin.concepts.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiAdminConceptsMutationOptions<TError, TOnMutateResult>(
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

export function getApiAdminConceptsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.admin.concepts)[':id']['$get']>>,
) {
  return ['api', '/api/admin/concepts/:id', toValue(args)] as const
}

export function getApiAdminConceptsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.admin.concepts)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAdminConceptsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.admin.concepts[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAdminConceptsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.admin.concepts)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiAdminConceptsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminConceptsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAdminConceptsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.admin.concepts[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiAdminConceptsIdMutationKey() {
  return ['api', '/api/admin/concepts/:id', 'DELETE'] as const
}

export function getDeleteApiAdminConceptsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.admin.concepts)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminConceptsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.admin.concepts)[':id']['$delete']>) {
      return parseResponse(client.api.admin.concepts[':id'].$delete(args, options))
    },
  })
}

export function useDeleteApiAdminConceptsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.admin.concepts)[':id']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiAdminConceptsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiAdminConceptsIdMutationKey() {
  return ['api', '/api/admin/concepts/:id', 'PATCH'] as const
}

export function getPatchApiAdminConceptsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$patch']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.admin.concepts)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchApiAdminConceptsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.admin.concepts)[':id']['$patch']>) {
      return parseResponse(client.api.admin.concepts[':id'].$patch(args, options))
    },
  })
}

export function usePatchApiAdminConceptsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$patch']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.admin.concepts)[':id']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchApiAdminConceptsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiAdminConceptsIdTriggerLookbackMutationKey() {
  return ['api', '/api/admin/concepts/:id/trigger_lookback', 'POST'] as const
}

export function getPostApiAdminConceptsIdTriggerLookbackMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.api.admin.concepts)[':id']['trigger_lookback']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.admin.concepts)[':id']['trigger_lookback']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminConceptsIdTriggerLookbackMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.admin.concepts)[':id']['trigger_lookback']['$post']
      >,
    ) {
      return parseResponse(client.api.admin.concepts[':id'].trigger_lookback.$post(args, options))
    },
  })
}

export function usePostApiAdminConceptsIdTriggerLookback<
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
                  ReturnType<(typeof client.api.admin.concepts)[':id']['trigger_lookback']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.admin.concepts)[':id']['trigger_lookback']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiAdminConceptsIdTriggerLookbackMutationOptions<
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

export function getApiConceptsSearchQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.concepts.search.$get>>,
) {
  return ['api', '/api/concepts/search', toValue(args)] as const
}

export function getApiConceptsSearchQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.concepts.search.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiConceptsSearchQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.concepts.search.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiConceptsSearch<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.search.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.concepts.search.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.search.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.search.$get>>>
            >
          >,
          ReturnType<typeof getApiConceptsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.search.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiConceptsSearchQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiConceptsSearchQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.concepts.search.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiEventsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.events.$get>>,
) {
  return ['api', '/api/events', toValue(args)] as const
}

export function getApiEventsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.events.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiEventsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.events.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiEvents<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.events.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.events.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.events.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.events.$get>>>>
          >,
          ReturnType<typeof getApiEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.events.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiEventsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiEventsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.events.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiEventsMutationKey() {
  return ['api', '/api/events', 'POST'] as const
}

export function getPostApiEventsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.events.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.events.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiEventsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.events.$post>) {
      return parseResponse(client.api.events.$post(args, options))
    },
  })
}

export function usePostApiEvents<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.events.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.events.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiEventsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEventsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.events)[':id']['$get']>>,
) {
  return ['api', '/api/events/:id', toValue(args)] as const
}

export function getApiEventsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.events)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiEventsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.events[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiEventsId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.events)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getApiEventsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiEventsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiEventsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.events[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiEventsIdMutationKey() {
  return ['api', '/api/events/:id', 'DELETE'] as const
}

export function getDeleteApiEventsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.events)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiEventsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.events)[':id']['$delete']>) {
      return parseResponse(client.api.events[':id'].$delete(args, options))
    },
  })
}

export function useDeleteApiEventsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.events)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.events)[':id']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiEventsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiEventsIdMutationKey() {
  return ['api', '/api/events/:id', 'PATCH'] as const
}

export function getPatchApiEventsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$patch']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.events)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchApiEventsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.events)[':id']['$patch']>) {
      return parseResponse(client.api.events[':id'].$patch(args, options))
    },
  })
}

export function usePatchApiEventsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$patch']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.api.events)[':id']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchApiEventsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiEventsEventIdMembershipsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.events)[':event_id']['memberships']['$get']>
  >,
) {
  return ['api', '/api/events/:event_id/memberships', toValue(args)] as const
}

export function getApiEventsEventIdMembershipsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.events)[':event_id']['memberships']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiEventsEventIdMembershipsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.events[':event_id'].memberships.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiEventsEventIdMemberships<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.events)[':event_id']['memberships']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.events)[':event_id']['memberships']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.events)[':event_id']['memberships']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.events)[':event_id']['memberships']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiEventsEventIdMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.events)[':event_id']['memberships']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiEventsEventIdMembershipsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiEventsEventIdMembershipsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.events[':event_id'].memberships.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiEventsEventIdMembershipsMutationKey() {
  return ['api', '/api/events/:event_id/memberships', 'POST'] as const
}

export function getPostApiEventsEventIdMembershipsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.events)[':event_id']['memberships']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.events)[':event_id']['memberships']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiEventsEventIdMembershipsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.events)[':event_id']['memberships']['$post']>,
    ) {
      return parseResponse(client.api.events[':event_id'].memberships.$post(args, options))
    },
  })
}

export function usePostApiEventsEventIdMemberships<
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
                Awaited<ReturnType<(typeof client.api.events)[':event_id']['memberships']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.events)[':event_id']['memberships']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiEventsEventIdMembershipsMutationOptions<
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

export function getDeleteApiEventsEventIdMembershipsIdMutationKey() {
  return ['api', '/api/events/:event_id/memberships/:id', 'DELETE'] as const
}

export function getDeleteApiEventsEventIdMembershipsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.events)[':event_id']['memberships'][':id']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.events)[':event_id']['memberships'][':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiEventsEventIdMembershipsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.events)[':event_id']['memberships'][':id']['$delete']
      >,
    ) {
      return parseResponse(client.api.events[':event_id'].memberships[':id'].$delete(args, options))
    },
  })
}

export function useDeleteApiEventsEventIdMembershipsId<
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
                      (typeof client.api.events)[':event_id']['memberships'][':id']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.events)[':event_id']['memberships'][':id']['$delete']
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
  const mutationDefaults = getDeleteApiEventsEventIdMembershipsIdMutationOptions<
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

export function getPatchApiEventsEventIdMembershipsIdMutationKey() {
  return ['api', '/api/events/:event_id/memberships/:id', 'PATCH'] as const
}

export function getPatchApiEventsEventIdMembershipsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.api.events)[':event_id']['memberships'][':id']['$patch']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.events)[':event_id']['memberships'][':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchApiEventsEventIdMembershipsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.events)[':event_id']['memberships'][':id']['$patch']
      >,
    ) {
      return parseResponse(client.api.events[':event_id'].memberships[':id'].$patch(args, options))
    },
  })
}

export function usePatchApiEventsEventIdMembershipsId<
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
                    (typeof client.api.events)[':event_id']['memberships'][':id']['$patch']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.events)[':event_id']['memberships'][':id']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchApiEventsEventIdMembershipsIdMutationOptions<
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

export function getPatchApiFeedbackMessagesIdMutationKey() {
  return ['api', '/api/feedback_messages/:id', 'PATCH'] as const
}

export function getPatchApiFeedbackMessagesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.feedback_messages)[':id']['$patch']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.feedback_messages)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchApiFeedbackMessagesIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.feedback_messages)[':id']['$patch']>,
    ) {
      return parseResponse(client.api.feedback_messages[':id'].$patch(args, options))
    },
  })
}

export function usePatchApiFeedbackMessagesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.feedback_messages)[':id']['$patch']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.feedback_messages)[':id']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchApiFeedbackMessagesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiFollowsTagsQueryKey() {
  return ['api', '/api/follows/tags'] as const
}

export function getApiFollowsTagsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiFollowsTagsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.follows.tags.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiFollowsTags<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.follows.tags.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.follows.tags.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.follows.tags.$get>>>
            >
          >,
          ReturnType<typeof getApiFollowsTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.follows.tags.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiFollowsTagsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiFollowsTagsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.follows.tags.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiFollowersUsersQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.followers.users.$get>>,
) {
  return ['api', '/api/followers/users', toValue(args)] as const
}

export function getApiFollowersUsersQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.followers.users.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiFollowersUsersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.followers.users.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiFollowersUsers<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.followers.users.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.followers.users.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.followers.users.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.followers.users.$get>>>
            >
          >,
          ReturnType<typeof getApiFollowersUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.followers.users.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiFollowersUsersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFollowersUsersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.followers.users.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiFollowsMutationKey() {
  return ['api', '/api/follows', 'POST'] as const
}

export function getPostApiFollowsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.follows.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.follows.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiFollowsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.follows.$post>) {
      return parseResponse(client.api.follows.$post(args, options))
    },
  })
}

export function usePostApiFollows<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.follows.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.follows.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiFollowsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiHealthChecksAppQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.health_checks.app.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['api', '/api/health_checks/app', keyArgs] as const
}

export function getApiHealthChecksAppQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.health_checks.app.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHealthChecksAppQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.health_checks.app.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHealthChecksApp<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.app.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.health_checks.app.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.app.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.app.$get>>>
            >
          >,
          ReturnType<typeof getApiHealthChecksAppQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.app.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthChecksAppQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHealthChecksAppQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.health_checks.app.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHealthChecksDatabaseQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.health_checks.database.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['api', '/api/health_checks/database', keyArgs] as const
}

export function getApiHealthChecksDatabaseQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.health_checks.database.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHealthChecksDatabaseQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.health_checks.database.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHealthChecksDatabase<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.database.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.health_checks.database.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.health_checks.database.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.health_checks.database.$get>>
              >
            >
          >,
          ReturnType<typeof getApiHealthChecksDatabaseQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.database.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthChecksDatabaseQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHealthChecksDatabaseQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.health_checks.database.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHealthChecksCacheQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.health_checks.cache.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['api', '/api/health_checks/cache', keyArgs] as const
}

export function getApiHealthChecksCacheQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.health_checks.cache.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHealthChecksCacheQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.health_checks.cache.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHealthChecksCache<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.cache.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.health_checks.cache.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.cache.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.cache.$get>>>
            >
          >,
          ReturnType<typeof getApiHealthChecksCacheQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.cache.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthChecksCacheQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHealthChecksCacheQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.health_checks.cache.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiImagesMutationKey() {
  return ['api', '/api/images', 'POST'] as const
}

export function getPostApiImagesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.images.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.images.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiImagesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.images.$post>) {
      return parseResponse(client.api.images.$post(args, options))
    },
  })
}

export function usePostApiImages<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.images.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.images.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiImagesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiImagesGenerateMutationKey() {
  return ['api', '/api/images/generate', 'POST'] as const
}

export function getPostApiImagesGenerateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.images.generate.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.images.generate.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiImagesGenerateMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.images.generate.$post>) {
      return parseResponse(client.api.images.generate.$post(args, options))
    },
  })
}

export function usePostApiImagesGenerate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.images.generate.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.images.generate.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiImagesGenerateMutationOptions<TError, TOnMutateResult>(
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

export function getApiInstanceQueryKey() {
  return ['api', '/api/instance'] as const
}

export function getApiInstanceQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiInstanceQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.instance.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiInstance<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.instance.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.instance.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.instance.$get>>>>
          >,
          ReturnType<typeof getApiInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.instance.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiInstanceQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiInstanceQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.instance.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiV1OpenapiJsonQueryKey() {
  return ['api', '/api/v1/openapi.json'] as const
}

export function getApiV1OpenapiJsonQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiV1OpenapiJsonQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.v1['openapi.json'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiV1OpenapiJson<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['$get']>>>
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
                Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiV1OpenapiJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiV1OpenapiJsonQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiV1OpenapiJsonQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.v1['openapi.json'].$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiOrganizationsOrganizationIdArticleAnalyticsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id']['article_analytics']['$get']
    >
  >,
) {
  return ['api', '/api/organizations/:organization_id/article_analytics', toValue(args)] as const
}

export function getApiOrganizationsOrganizationIdArticleAnalyticsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id']['article_analytics']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOrganizationsOrganizationIdArticleAnalyticsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.organizations[':organization_id'].article_analytics.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOrganizationsOrganizationIdArticleAnalytics<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.organizations)[':organization_id']['article_analytics']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id']['article_analytics']['$get']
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
                    (typeof client.api.organizations)[':organization_id']['article_analytics']['$get']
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
                    (typeof client.api.organizations)[':organization_id']['article_analytics']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiOrganizationsOrganizationIdArticleAnalyticsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.api.organizations)[':organization_id']['article_analytics']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsOrganizationIdArticleAnalyticsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsOrganizationIdArticleAnalyticsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.organizations[':organization_id'].article_analytics.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiOrganizationsOrganizationIdArticleReactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id']['article_reactions']['$get']
    >
  >,
) {
  return ['api', '/api/organizations/:organization_id/article_reactions', toValue(args)] as const
}

export function getApiOrganizationsOrganizationIdArticleReactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id']['article_reactions']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOrganizationsOrganizationIdArticleReactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.organizations[':organization_id'].article_reactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOrganizationsOrganizationIdArticleReactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.organizations)[':organization_id']['article_reactions']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id']['article_reactions']['$get']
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
                    (typeof client.api.organizations)[':organization_id']['article_reactions']['$get']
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
                    (typeof client.api.organizations)[':organization_id']['article_reactions']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiOrganizationsOrganizationIdArticleReactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.api.organizations)[':organization_id']['article_reactions']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsOrganizationIdArticleReactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsOrganizationIdArticleReactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.organizations[':organization_id'].article_reactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiOrganizationsUsernameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.organizations)[':username']['$get']>>,
) {
  return ['api', '/api/organizations/:username', toValue(args)] as const
}

export function getApiOrganizationsUsernameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.organizations)[':username']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOrganizationsUsernameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.organizations[':username'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOrganizationsUsername<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.organizations)[':username']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.organizations)[':username']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.organizations)[':username']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.organizations)[':username']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiOrganizationsUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.organizations)[':username']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsUsernameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsUsernameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.organizations[':username'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiOrganizationsOrganizationIdOrUsernameUsersQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id_or_username']['users']['$get']
    >
  >,
) {
  return ['api', '/api/organizations/:organization_id_or_username/users', toValue(args)] as const
}

export function getApiOrganizationsOrganizationIdOrUsernameUsersQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id_or_username']['users']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOrganizationsOrganizationIdOrUsernameUsersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.organizations[':organization_id_or_username'].users.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOrganizationsOrganizationIdOrUsernameUsers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.organizations)[':organization_id_or_username']['users']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id_or_username']['users']['$get']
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
                    (typeof client.api.organizations)[':organization_id_or_username']['users']['$get']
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
                    (typeof client.api.organizations)[':organization_id_or_username']['users']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.api.organizations)[':organization_id_or_username']['users']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameUsersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsOrganizationIdOrUsernameUsersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.organizations[':organization_id_or_username'].users.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiOrganizationsOrganizationIdOrUsernameListingsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id_or_username']['listings']['$get']
    >
  >,
) {
  return ['api', '/api/organizations/:organization_id_or_username/listings', toValue(args)] as const
}

export function getApiOrganizationsOrganizationIdOrUsernameListingsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id_or_username']['listings']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOrganizationsOrganizationIdOrUsernameListingsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.organizations[':organization_id_or_username'].listings.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOrganizationsOrganizationIdOrUsernameListings<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.organizations)[':organization_id_or_username']['listings']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id_or_username']['listings']['$get']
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
                    (typeof client.api.organizations)[':organization_id_or_username']['listings']['$get']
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
                    (typeof client.api.organizations)[':organization_id_or_username']['listings']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameListingsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.api.organizations)[':organization_id_or_username']['listings']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameListingsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsOrganizationIdOrUsernameListingsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.organizations[':organization_id_or_username'].listings.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiOrganizationsOrganizationIdOrUsernameArticlesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id_or_username']['articles']['$get']
    >
  >,
) {
  return ['api', '/api/organizations/:organization_id_or_username/articles', toValue(args)] as const
}

export function getApiOrganizationsOrganizationIdOrUsernameArticlesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id_or_username']['articles']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOrganizationsOrganizationIdOrUsernameArticlesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.organizations[':organization_id_or_username'].articles.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOrganizationsOrganizationIdOrUsernameArticles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.organizations)[':organization_id_or_username']['articles']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.organizations)[':organization_id_or_username']['articles']['$get']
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
                    (typeof client.api.organizations)[':organization_id_or_username']['articles']['$get']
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
                    (typeof client.api.organizations)[':organization_id_or_username']['articles']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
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
              (typeof client.api.organizations)[':organization_id_or_username']['articles']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsOrganizationIdOrUsernameArticlesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsOrganizationIdOrUsernameArticlesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.organizations[':organization_id_or_username'].articles.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiOrganizationsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.organizations.$get>>,
) {
  return ['api', '/api/organizations', toValue(args)] as const
}

export function getApiOrganizationsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.organizations.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOrganizationsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.organizations.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOrganizations<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.organizations.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.organizations.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.organizations.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.organizations.$get>>>
            >
          >,
          ReturnType<typeof getApiOrganizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.organizations.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.organizations.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiOrganizationsMutationKey() {
  return ['api', '/api/organizations', 'POST'] as const
}

export function getPostApiOrganizationsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.organizations.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.organizations.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiOrganizationsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.organizations.$post>) {
      return parseResponse(client.api.organizations.$post(args, options))
    },
  })
}

export function usePostApiOrganizations<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.organizations.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.organizations.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiOrganizationsMutationOptions<TError, TOnMutateResult>(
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

export function getApiOrganizationsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.organizations)[':id']['$get']>>,
) {
  return ['api', '/api/organizations/:id', toValue(args)] as const
}

export function getApiOrganizationsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.organizations)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOrganizationsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.organizations[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOrganizationsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.organizations)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.organizations)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.organizations)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.organizations)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiOrganizationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.organizations)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOrganizationsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.organizations[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiOrganizationsIdMutationKey() {
  return ['api', '/api/organizations/:id', 'PUT'] as const
}

export function getPutApiOrganizationsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.organizations)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.organizations)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiOrganizationsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.organizations)[':id']['$put']>) {
      return parseResponse(client.api.organizations[':id'].$put(args, options))
    },
  })
}

export function usePutApiOrganizationsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.organizations)[':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.organizations)[':id']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiOrganizationsIdMutationKey() {
  return ['api', '/api/organizations/:id', 'DELETE'] as const
}

export function getDeleteApiOrganizationsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.organizations)[':id']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.organizations)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiOrganizationsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.organizations)[':id']['$delete']>) {
      return parseResponse(client.api.organizations[':id'].$delete(args, options))
    },
  })
}

export function useDeleteApiOrganizationsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.organizations)[':id']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.organizations)[':id']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiPagesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.pages.$get>>,
) {
  return ['api', '/api/pages', toValue(args)] as const
}

export function getApiPagesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.pages.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPagesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.pages.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiPages<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.pages.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.$get>>>>
          >,
          ReturnType<typeof getApiPagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiPagesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPagesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.pages.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiPagesMutationKey() {
  return ['api', '/api/pages', 'POST'] as const
}

export function getPostApiPagesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.pages.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiPagesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.pages.$post>) {
      return parseResponse(client.api.pages.$post(args, options))
    },
  })
}

export function usePostApiPages<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.pages.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiPagesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPagesIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.pages)[':id']['$get']>>,
) {
  return ['api', '/api/pages/:id', toValue(args)] as const
}

export function getApiPagesIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.pages)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPagesIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.pages[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPagesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.pages)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getApiPagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPagesIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPagesIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.pages[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiPagesIdMutationKey() {
  return ['api', '/api/pages/:id', 'PUT'] as const
}

export function getPutApiPagesIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.pages)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiPagesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.pages)[':id']['$put']>) {
      return parseResponse(client.api.pages[':id'].$put(args, options))
    },
  })
}

export function usePutApiPagesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.api.pages)[':id']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiPagesIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiPagesIdMutationKey() {
  return ['api', '/api/pages/:id', 'DELETE'] as const
}

export function getDeleteApiPagesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.pages)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPagesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.pages)[':id']['$delete']>) {
      return parseResponse(client.api.pages[':id'].$delete(args, options))
    },
  })
}

export function useDeleteApiPagesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$delete']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.api.pages)[':id']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiPagesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiPagesPreviewMutationKey() {
  return ['api', '/api/pages/preview', 'POST'] as const
}

export function getPostApiPagesPreviewMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.preview.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.pages.preview.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiPagesPreviewMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.pages.preview.$post>) {
      return parseResponse(client.api.pages.preview.$post(args, options))
    },
  })
}

export function usePostApiPagesPreview<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.preview.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.pages.preview.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiPagesPreviewMutationOptions<TError, TOnMutateResult>(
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

export function getApiPodcastEpisodesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.podcast_episodes.$get>>,
) {
  return ['api', '/api/podcast_episodes', toValue(args)] as const
}

export function getApiPodcastEpisodesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.podcast_episodes.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPodcastEpisodesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.podcast_episodes.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPodcastEpisodes<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.podcast_episodes.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.podcast_episodes.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.podcast_episodes.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.podcast_episodes.$get>>>
            >
          >,
          ReturnType<typeof getApiPodcastEpisodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.podcast_episodes.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiPodcastEpisodesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPodcastEpisodesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.podcast_episodes.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiProfileImagesUsernameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.profile_images)[':username']['$get']>>,
) {
  return ['api', '/api/profile_images/:username', toValue(args)] as const
}

export function getApiProfileImagesUsernameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.profile_images)[':username']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiProfileImagesUsernameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.profile_images[':username'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiProfileImagesUsername<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.profile_images)[':username']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.profile_images)[':username']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.profile_images)[':username']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.profile_images)[':username']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiProfileImagesUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.profile_images)[':username']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiProfileImagesUsernameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiProfileImagesUsernameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.profile_images[':username'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiReactionsToggleMutationKey() {
  return ['api', '/api/reactions/toggle', 'POST'] as const
}

export function getPostApiReactionsToggleMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.reactions.toggle.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.reactions.toggle.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiReactionsToggleMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.reactions.toggle.$post>) {
      return parseResponse(client.api.reactions.toggle.$post(args, options))
    },
  })
}

export function usePostApiReactionsToggle<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.reactions.toggle.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.reactions.toggle.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiReactionsToggleMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiReactionsMutationKey() {
  return ['api', '/api/reactions', 'POST'] as const
}

export function getPostApiReactionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.reactions.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.reactions.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiReactionsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.reactions.$post>) {
      return parseResponse(client.api.reactions.$post(args, options))
    },
  })
}

export function usePostApiReactions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.reactions.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.reactions.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiReactionsMutationOptions<TError, TOnMutateResult>(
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

export function getApiReadinglistQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.readinglist.$get>>,
) {
  return ['api', '/api/readinglist', toValue(args)] as const
}

export function getApiReadinglistQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.readinglist.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiReadinglistQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.readinglist.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiReadinglist<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.readinglist.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.readinglist.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.readinglist.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.readinglist.$get>>>
            >
          >,
          ReturnType<typeof getApiReadinglistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.readinglist.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiReadinglistQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiReadinglistQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.readinglist.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRecommendedArticlesListsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.recommended_articles_lists.$get>>,
) {
  return ['api', '/api/recommended_articles_lists', toValue(args)] as const
}

export function getApiRecommendedArticlesListsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.recommended_articles_lists.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRecommendedArticlesListsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.recommended_articles_lists.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRecommendedArticlesLists<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.recommended_articles_lists.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.recommended_articles_lists.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.recommended_articles_lists.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.recommended_articles_lists.$get>>
              >
            >
          >,
          ReturnType<typeof getApiRecommendedArticlesListsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.recommended_articles_lists.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRecommendedArticlesListsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRecommendedArticlesListsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.recommended_articles_lists.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiRecommendedArticlesListsMutationKey() {
  return ['api', '/api/recommended_articles_lists', 'POST'] as const
}

export function getPostApiRecommendedArticlesListsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.recommended_articles_lists.$post>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.api.recommended_articles_lists.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRecommendedArticlesListsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.recommended_articles_lists.$post>) {
      return parseResponse(client.api.recommended_articles_lists.$post(args, options))
    },
  })
}

export function usePostApiRecommendedArticlesLists<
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
                Awaited<ReturnType<typeof client.api.recommended_articles_lists.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.recommended_articles_lists.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiRecommendedArticlesListsMutationOptions<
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

export function getApiRecommendedArticlesListsIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.recommended_articles_lists)[':id']['$get']>
  >,
) {
  return ['api', '/api/recommended_articles_lists/:id', toValue(args)] as const
}

export function getApiRecommendedArticlesListsIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.recommended_articles_lists)[':id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRecommendedArticlesListsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.recommended_articles_lists[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRecommendedArticlesListsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.recommended_articles_lists)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.recommended_articles_lists)[':id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.recommended_articles_lists)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.recommended_articles_lists)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRecommendedArticlesListsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.recommended_articles_lists)[':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRecommendedArticlesListsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRecommendedArticlesListsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.recommended_articles_lists[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPatchApiRecommendedArticlesListsIdMutationKey() {
  return ['api', '/api/recommended_articles_lists/:id', 'PATCH'] as const
}

export function getPatchApiRecommendedArticlesListsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.recommended_articles_lists)[':id']['$patch']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.recommended_articles_lists)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchApiRecommendedArticlesListsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.recommended_articles_lists)[':id']['$patch']>,
    ) {
      return parseResponse(client.api.recommended_articles_lists[':id'].$patch(args, options))
    },
  })
}

export function usePatchApiRecommendedArticlesListsId<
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
                Awaited<ReturnType<(typeof client.api.recommended_articles_lists)[':id']['$patch']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.recommended_articles_lists)[':id']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchApiRecommendedArticlesListsIdMutationOptions<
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

export function getApiRelatedArticlesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.related_articles.$get>>,
) {
  return ['api', '/api/related_articles', toValue(args)] as const
}

export function getApiRelatedArticlesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.related_articles.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRelatedArticlesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.related_articles.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRelatedArticles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.related_articles.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.related_articles.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.related_articles.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.related_articles.$get>>>
            >
          >,
          ReturnType<typeof getApiRelatedArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.related_articles.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRelatedArticlesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRelatedArticlesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.related_articles.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiAdminRequestRedirectsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.admin.request_redirects.$get>>,
) {
  return ['api', '/api/admin/request_redirects', toValue(args)] as const
}

export function getApiAdminRequestRedirectsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.admin.request_redirects.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAdminRequestRedirectsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.admin.request_redirects.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAdminRequestRedirects<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.request_redirects.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.admin.request_redirects.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.admin.request_redirects.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.admin.request_redirects.$get>>
              >
            >
          >,
          ReturnType<typeof getApiAdminRequestRedirectsQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.request_redirects.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminRequestRedirectsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAdminRequestRedirectsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.admin.request_redirects.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiAdminRequestRedirectsMutationKey() {
  return ['api', '/api/admin/request_redirects', 'POST'] as const
}

export function getPostApiAdminRequestRedirectsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.request_redirects.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.admin.request_redirects.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminRequestRedirectsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.admin.request_redirects.$post>) {
      return parseResponse(client.api.admin.request_redirects.$post(args, options))
    },
  })
}

export function usePostApiAdminRequestRedirects<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.admin.request_redirects.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.admin.request_redirects.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiAdminRequestRedirectsMutationOptions<TError, TOnMutateResult>(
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

export function getApiAdminRequestRedirectsIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$get']>
  >,
) {
  return ['api', '/api/admin/request_redirects/:id', toValue(args)] as const
}

export function getApiAdminRequestRedirectsIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAdminRequestRedirectsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.admin.request_redirects[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAdminRequestRedirectsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.admin.request_redirects)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.request_redirects)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.request_redirects)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiAdminRequestRedirectsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.admin.request_redirects)[':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminRequestRedirectsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAdminRequestRedirectsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.admin.request_redirects[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiAdminRequestRedirectsIdMutationKey() {
  return ['api', '/api/admin/request_redirects/:id', 'DELETE'] as const
}

export function getDeleteApiAdminRequestRedirectsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.admin.request_redirects)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminRequestRedirectsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$delete']>,
    ) {
      return parseResponse(client.api.admin.request_redirects[':id'].$delete(args, options))
    },
  })
}

export function useDeleteApiAdminRequestRedirectsId<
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
                  Awaited<ReturnType<(typeof client.api.admin.request_redirects)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiAdminRequestRedirectsIdMutationOptions<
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

export function getPatchApiAdminRequestRedirectsIdMutationKey() {
  return ['api', '/api/admin/request_redirects/:id', 'PATCH'] as const
}

export function getPatchApiAdminRequestRedirectsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.admin.request_redirects)[':id']['$patch']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchApiAdminRequestRedirectsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$patch']>,
    ) {
      return parseResponse(client.api.admin.request_redirects[':id'].$patch(args, options))
    },
  })
}

export function usePatchApiAdminRequestRedirectsId<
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
                Awaited<ReturnType<(typeof client.api.admin.request_redirects)[':id']['$patch']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchApiAdminRequestRedirectsIdMutationOptions<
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

export function getApiSubforemsQueryKey() {
  return ['api', '/api/subforems'] as const
}

export function getApiSubforemsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiSubforemsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.subforems.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiSubforems<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.subforems.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.subforems.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.subforems.$get>>>>
          >,
          ReturnType<typeof getApiSubforemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.subforems.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiSubforemsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiSubforemsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.subforems.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiSurveysQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.surveys.$get>>,
) {
  return ['api', '/api/surveys', toValue(args)] as const
}

export function getApiSurveysQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.surveys.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSurveysQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.surveys.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiSurveys<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.surveys.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.surveys.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.surveys.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.surveys.$get>>>>
          >,
          ReturnType<typeof getApiSurveysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.surveys.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiSurveysQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSurveysQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.surveys.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiSurveysMutationKey() {
  return ['api', '/api/surveys', 'POST'] as const
}

export function getPostApiSurveysMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.surveys.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.surveys.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiSurveysMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.surveys.$post>) {
      return parseResponse(client.api.surveys.$post(args, options))
    },
  })
}

export function usePostApiSurveys<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.surveys.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.surveys.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiSurveysMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSurveysIdOrSlugQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$get']>>,
) {
  return ['api', '/api/surveys/:id_or_slug', toValue(args)] as const
}

export function getApiSurveysIdOrSlugQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSurveysIdOrSlugQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.surveys[':id_or_slug'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSurveysIdOrSlug<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiSurveysIdOrSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSurveysIdOrSlugQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSurveysIdOrSlugQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.surveys[':id_or_slug'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiSurveysIdOrSlugMutationKey() {
  return ['api', '/api/surveys/:id_or_slug', 'DELETE'] as const
}

export function getDeleteApiSurveysIdOrSlugMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSurveysIdOrSlugMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$delete']>,
    ) {
      return parseResponse(client.api.surveys[':id_or_slug'].$delete(args, options))
    },
  })
}

export function useDeleteApiSurveysIdOrSlug<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiSurveysIdOrSlugMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiSurveysIdOrSlugMutationKey() {
  return ['api', '/api/surveys/:id_or_slug', 'PATCH'] as const
}

export function getPatchApiSurveysIdOrSlugMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['$patch']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchApiSurveysIdOrSlugMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$patch']>) {
      return parseResponse(client.api.surveys[':id_or_slug'].$patch(args, options))
    },
  })
}

export function usePatchApiSurveysIdOrSlug<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['$patch']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchApiSurveysIdOrSlugMutationOptions<TError, TOnMutateResult>(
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

export function getApiSurveysIdOrSlugPollVotesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>
  >,
) {
  return ['api', '/api/surveys/:id_or_slug/poll_votes', toValue(args)] as const
}

export function getApiSurveysIdOrSlugPollVotesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSurveysIdOrSlugPollVotesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.surveys[':id_or_slug'].poll_votes.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSurveysIdOrSlugPollVotes<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>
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
                  ReturnType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiSurveysIdOrSlugPollVotesQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSurveysIdOrSlugPollVotesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSurveysIdOrSlugPollVotesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.surveys[':id_or_slug'].poll_votes.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiSurveysIdOrSlugPollTextResponsesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_text_responses']['$get']>
  >,
) {
  return ['api', '/api/surveys/:id_or_slug/poll_text_responses', toValue(args)] as const
}

export function getApiSurveysIdOrSlugPollTextResponsesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_text_responses']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSurveysIdOrSlugPollTextResponsesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.surveys[':id_or_slug'].poll_text_responses.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSurveysIdOrSlugPollTextResponses<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.api.surveys)[':id_or_slug']['poll_text_responses']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_text_responses']['$get']>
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
                    (typeof client.api.surveys)[':id_or_slug']['poll_text_responses']['$get']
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
                    (typeof client.api.surveys)[':id_or_slug']['poll_text_responses']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiSurveysIdOrSlugPollTextResponsesQueryKey>
        >,
        { queryKey: unknown }
      >,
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
            ReturnType<(typeof client.api.surveys)[':id_or_slug']['poll_text_responses']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSurveysIdOrSlugPollTextResponsesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSurveysIdOrSlugPollTextResponsesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.surveys[':id_or_slug'].poll_text_responses.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiTagsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.tags.$get>>,
) {
  return ['api', '/api/tags', toValue(args)] as const
}

export function getApiTagsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.tags.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiTagsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.tags.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiTags<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.tags.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.$get>>>>
          >,
          ReturnType<typeof getApiTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiTagsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTagsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.tags.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiTagsMutationKey() {
  return ['api', '/api/tags', 'POST'] as const
}

export function getPostApiTagsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.tags.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiTagsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.tags.$post>) {
      return parseResponse(client.api.tags.$post(args, options))
    },
  })
}

export function usePostApiTags<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.tags.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiTagsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTagsSupportedQueryKey() {
  return ['api', '/api/tags/supported'] as const
}

export function getApiTagsSupportedQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiTagsSupportedQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.tags.supported.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiTagsSupported<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.supported.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.supported.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.supported.$get>>>
            >
          >,
          ReturnType<typeof getApiTagsSupportedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.supported.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiTagsSupportedQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiTagsSupportedQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.tags.supported.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiTagsIdMutationKey() {
  return ['api', '/api/tags/:id', 'PUT'] as const
}

export function getPutApiTagsIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.tags)[':id']['$put']>>>>
    >,
    TError,
    InferRequestType<(typeof client.api.tags)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiTagsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.tags)[':id']['$put']>) {
      return parseResponse(client.api.tags[':id'].$put(args, options))
    },
  })
}

export function usePutApiTagsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.tags)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.api.tags)[':id']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiTagsIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiTagsIdModeratorsMutationKey() {
  return ['api', '/api/tags/:id/moderators', 'POST'] as const
}

export function getPostApiTagsIdModeratorsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.tags)[':id']['moderators']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.tags)[':id']['moderators']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiTagsIdModeratorsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.tags)[':id']['moderators']['$post']>,
    ) {
      return parseResponse(client.api.tags[':id'].moderators.$post(args, options))
    },
  })
}

export function usePostApiTagsIdModerators<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.tags)[':id']['moderators']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.tags)[':id']['moderators']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiTagsIdModeratorsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTagsIdModeratorsMutationKey() {
  return ['api', '/api/tags/:id/moderators', 'DELETE'] as const
}

export function getDeleteApiTagsIdModeratorsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.tags)[':id']['moderators']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.tags)[':id']['moderators']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTagsIdModeratorsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.tags)[':id']['moderators']['$delete']>,
    ) {
      return parseResponse(client.api.tags[':id'].moderators.$delete(args, options))
    },
  })
}

export function useDeleteApiTagsIdModerators<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.tags)[':id']['moderators']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.tags)[':id']['moderators']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiTagsIdModeratorsMutationOptions<TError, TOnMutateResult>(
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

export function getApiTrendsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.trends.$get>>,
) {
  return ['api', '/api/trends', toValue(args)] as const
}

export function getApiTrendsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.trends.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiTrendsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.trends.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiTrends<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.trends.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.trends.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.trends.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.trends.$get>>>>
          >,
          ReturnType<typeof getApiTrendsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.trends.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiTrendsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTrendsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.trends.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiTrendsIdOrSlugQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.trends)[':id_or_slug']['$get']>>,
) {
  return ['api', '/api/trends/:id_or_slug', toValue(args)] as const
}

export function getApiTrendsIdOrSlugQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.trends)[':id_or_slug']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiTrendsIdOrSlugQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.trends[':id_or_slug'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiTrendsIdOrSlug<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.trends)[':id_or_slug']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.trends)[':id_or_slug']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.trends)[':id_or_slug']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.trends)[':id_or_slug']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiTrendsIdOrSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.trends)[':id_or_slug']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiTrendsIdOrSlugQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTrendsIdOrSlugQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.trends[':id_or_slug'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiTrendsTrendIdOrSlugArticlesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>
  >,
) {
  return ['api', '/api/trends/:trend_id_or_slug/articles', toValue(args)] as const
}

export function getApiTrendsTrendIdOrSlugArticlesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiTrendsTrendIdOrSlugArticlesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.trends[':trend_id_or_slug'].articles.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiTrendsTrendIdOrSlugArticles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>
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
                  ReturnType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiTrendsTrendIdOrSlugArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiTrendsTrendIdOrSlugArticlesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTrendsTrendIdOrSlugArticlesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.trends[':trend_id_or_slug'].articles.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiUsersIdSuspendMutationKey() {
  return ['api', '/api/users/:id/suspend', 'PUT'] as const
}

export function getPutApiUsersIdSuspendMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.users)[':id']['suspend']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.users)[':id']['suspend']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdSuspendMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.users)[':id']['suspend']['$put']>) {
      return parseResponse(client.api.users[':id'].suspend.$put(args, options))
    },
  })
}

export function usePutApiUsersIdSuspend<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.users)[':id']['suspend']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.users)[':id']['suspend']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiUsersIdSuspendMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiUsersIdLimitedMutationKey() {
  return ['api', '/api/users/:id/limited', 'PUT'] as const
}

export function getPutApiUsersIdLimitedMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.users)[':id']['limited']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.users)[':id']['limited']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdLimitedMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.users)[':id']['limited']['$put']>) {
      return parseResponse(client.api.users[':id'].limited.$put(args, options))
    },
  })
}

export function usePutApiUsersIdLimited<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.users)[':id']['limited']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.users)[':id']['limited']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiUsersIdLimitedMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiUsersIdLimitedMutationKey() {
  return ['api', '/api/users/:id/limited', 'DELETE'] as const
}

export function getDeleteApiUsersIdLimitedMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.users)[':id']['limited']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.users)[':id']['limited']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersIdLimitedMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.users)[':id']['limited']['$delete']>,
    ) {
      return parseResponse(client.api.users[':id'].limited.$delete(args, options))
    },
  })
}

export function useDeleteApiUsersIdLimited<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.users)[':id']['limited']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.users)[':id']['limited']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiUsersIdLimitedMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiUsersIdSpamMutationKey() {
  return ['api', '/api/users/:id/spam', 'PUT'] as const
}

export function getPutApiUsersIdSpamMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.users)[':id']['spam']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.users)[':id']['spam']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdSpamMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.users)[':id']['spam']['$put']>) {
      return parseResponse(client.api.users[':id'].spam.$put(args, options))
    },
  })
}

export function usePutApiUsersIdSpam<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.users)[':id']['spam']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.users)[':id']['spam']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiUsersIdSpamMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiUsersIdSpamMutationKey() {
  return ['api', '/api/users/:id/spam', 'DELETE'] as const
}

export function getDeleteApiUsersIdSpamMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.users)[':id']['spam']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.users)[':id']['spam']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersIdSpamMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.users)[':id']['spam']['$delete']>) {
      return parseResponse(client.api.users[':id'].spam.$delete(args, options))
    },
  })
}

export function useDeleteApiUsersIdSpam<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.users)[':id']['spam']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.users)[':id']['spam']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiUsersIdSpamMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiUsersIdTrustedMutationKey() {
  return ['api', '/api/users/:id/trusted', 'PUT'] as const
}

export function getPutApiUsersIdTrustedMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.users)[':id']['trusted']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.users)[':id']['trusted']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdTrustedMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.users)[':id']['trusted']['$put']>) {
      return parseResponse(client.api.users[':id'].trusted.$put(args, options))
    },
  })
}

export function usePutApiUsersIdTrusted<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.users)[':id']['trusted']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.users)[':id']['trusted']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiUsersIdTrustedMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiUsersIdTrustedMutationKey() {
  return ['api', '/api/users/:id/trusted', 'DELETE'] as const
}

export function getDeleteApiUsersIdTrustedMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.users)[':id']['trusted']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.users)[':id']['trusted']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersIdTrustedMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.users)[':id']['trusted']['$delete']>,
    ) {
      return parseResponse(client.api.users[':id'].trusted.$delete(args, options))
    },
  })
}

export function useDeleteApiUsersIdTrusted<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.users)[':id']['trusted']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.users)[':id']['trusted']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiUsersIdTrustedMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiUsersIdBaseSubscriberMutationKey() {
  return ['api', '/api/users/:id/base_subscriber', 'PUT'] as const
}

export function getPutApiUsersIdBaseSubscriberMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.users)[':id']['base_subscriber']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.users)[':id']['base_subscriber']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdBaseSubscriberMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.users)[':id']['base_subscriber']['$put']>,
    ) {
      return parseResponse(client.api.users[':id'].base_subscriber.$put(args, options))
    },
  })
}

export function usePutApiUsersIdBaseSubscriber<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.users)[':id']['base_subscriber']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.users)[':id']['base_subscriber']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiUsersIdBaseSubscriberMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiUsersIdBaseSubscriberMutationKey() {
  return ['api', '/api/users/:id/base_subscriber', 'DELETE'] as const
}

export function getDeleteApiUsersIdBaseSubscriberMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.users)[':id']['base_subscriber']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.users)[':id']['base_subscriber']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersIdBaseSubscriberMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.users)[':id']['base_subscriber']['$delete']>,
    ) {
      return parseResponse(client.api.users[':id'].base_subscriber.$delete(args, options))
    },
  })
}

export function useDeleteApiUsersIdBaseSubscriber<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<
                    ReturnType<(typeof client.api.users)[':id']['base_subscriber']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.users)[':id']['base_subscriber']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApiUsersIdBaseSubscriberMutationOptions<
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

export function getApiUsersMeQueryKey() {
  return ['api', '/api/users/me'] as const
}

export function getApiUsersMeQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiUsersMeQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.users.me.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiUsersMe<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.me.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.me.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.me.$get>>>>
          >,
          ReturnType<typeof getApiUsersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.me.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiUsersMeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiUsersMeQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.users.me.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiUsersIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.users)[':id']['$get']>>,
) {
  return ['api', '/api/users/:id', toValue(args)] as const
}

export function getApiUsersIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.users)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiUsersIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.users[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiUsersId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.users)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.users)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.users)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.users)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getApiUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.users)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiUsersIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUsersIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.users[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiUsersSearchQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.users.search.$get>>,
) {
  return ['api', '/api/users/search', toValue(args)] as const
}

export function getApiUsersSearchQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.users.search.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiUsersSearchQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.users.search.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiUsersSearch<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.search.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.users.search.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.users.search.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.users.search.$get>>>
            >
          >,
          ReturnType<typeof getApiUsersSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.search.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiUsersSearchQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUsersSearchQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.users.search.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiUsersIdUnpublishMutationKey() {
  return ['api', '/api/users/:id/unpublish', 'PUT'] as const
}

export function getPutApiUsersIdUnpublishMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.users)[':id']['unpublish']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.users)[':id']['unpublish']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiUsersIdUnpublishMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.users)[':id']['unpublish']['$put']>,
    ) {
      return parseResponse(client.api.users[':id'].unpublish.$put(args, options))
    },
  })
}

export function usePutApiUsersIdUnpublish<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.users)[':id']['unpublish']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.users)[':id']['unpublish']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiUsersIdUnpublishMutationOptions<TError, TOnMutateResult>(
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

export function getApiAdminUsersQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.admin.users.$get>>,
) {
  return ['api', '/api/admin/users', toValue(args)] as const
}

export function getApiAdminUsersQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.admin.users.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAdminUsersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.admin.users.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAdminUsers<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.users.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.admin.users.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.users.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.users.$get>>>
            >
          >,
          ReturnType<typeof getApiAdminUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.users.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminUsersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAdminUsersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.admin.users.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiAdminUsersMutationKey() {
  return ['api', '/api/admin/users', 'POST'] as const
}

export function getPostApiAdminUsersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.users.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.admin.users.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUsersMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.admin.users.$post>) {
      return parseResponse(client.api.admin.users.$post(args, options))
    },
  })
}

export function usePostApiAdminUsers<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.users.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.admin.users.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiAdminUsersMutationOptions<TError, TOnMutateResult>(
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

export function getApiAdminUsersIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.admin.users)[':id']['$get']>>,
) {
  return ['api', '/api/admin/users/:id', toValue(args)] as const
}

export function getApiAdminUsersIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.admin.users)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAdminUsersIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.admin.users[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAdminUsersId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.admin.users)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.admin.users)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.users)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.users)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiAdminUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.admin.users)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminUsersIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAdminUsersIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.admin.users[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPatchApiAdminUsersIdMutationKey() {
  return ['api', '/api/admin/users/:id', 'PATCH'] as const
}

export function getPatchApiAdminUsersIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.admin.users)[':id']['$patch']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.admin.users)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchApiAdminUsersIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.admin.users)[':id']['$patch']>) {
      return parseResponse(client.api.admin.users[':id'].$patch(args, options))
    },
  })
}

export function usePatchApiAdminUsersId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.users)[':id']['$patch']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.admin.users)[':id']['$patch']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchApiAdminUsersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiAdminUsersIdEmailMutationKey() {
  return ['api', '/api/admin/users/:id/email', 'PUT'] as const
}

export function getPutApiAdminUsersIdEmailMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.admin.users)[':id']['email']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.admin.users)[':id']['email']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminUsersIdEmailMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.admin.users)[':id']['email']['$put']>,
    ) {
      return parseResponse(client.api.admin.users[':id'].email.$put(args, options))
    },
  })
}

export function usePutApiAdminUsersIdEmail<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.users)[':id']['email']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.admin.users)[':id']['email']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiAdminUsersIdEmailMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiAdminUsersIdStatusMutationKey() {
  return ['api', '/api/admin/users/:id/status', 'PUT'] as const
}

export function getPutApiAdminUsersIdStatusMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.admin.users)[':id']['status']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.admin.users)[':id']['status']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminUsersIdStatusMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.admin.users)[':id']['status']['$put']>,
    ) {
      return parseResponse(client.api.admin.users[':id'].status.$put(args, options))
    },
  })
}

export function usePutApiAdminUsersIdStatus<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.users)[':id']['status']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.admin.users)[':id']['status']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiAdminUsersIdStatusMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiAdminUsersIdNotificationSettingsMutationKey() {
  return ['api', '/api/admin/users/:id/notification_settings', 'PUT'] as const
}

export function getPutApiAdminUsersIdNotificationSettingsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.api.admin.users)[':id']['notification_settings']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.admin.users)[':id']['notification_settings']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminUsersIdNotificationSettingsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.admin.users)[':id']['notification_settings']['$put']
      >,
    ) {
      return parseResponse(client.api.admin.users[':id'].notification_settings.$put(args, options))
    },
  })
}

export function usePutApiAdminUsersIdNotificationSettings<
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
                    (typeof client.api.admin.users)[':id']['notification_settings']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.admin.users)[':id']['notification_settings']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApiAdminUsersIdNotificationSettingsMutationOptions<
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

export function getPostApiAdminUsersIdMergeMutationKey() {
  return ['api', '/api/admin/users/:id/merge', 'POST'] as const
}

export function getPostApiAdminUsersIdMergeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.admin.users)[':id']['merge']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.admin.users)[':id']['merge']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUsersIdMergeMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.admin.users)[':id']['merge']['$post']>,
    ) {
      return parseResponse(client.api.admin.users[':id'].merge.$post(args, options))
    },
  })
}

export function usePostApiAdminUsersIdMerge<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.users)[':id']['merge']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.admin.users)[':id']['merge']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiAdminUsersIdMergeMutationOptions<TError, TOnMutateResult>(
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

export function getApiAdminUsersUserIdNotesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>
  >,
) {
  return ['api', '/api/admin/users/:user_id/notes', toValue(args)] as const
}

export function getApiAdminUsersUserIdNotesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAdminUsersUserIdNotesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.admin.users[':user_id'].notes.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAdminUsersUserIdNotes<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiAdminUsersUserIdNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminUsersUserIdNotesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAdminUsersUserIdNotesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.admin.users[':user_id'].notes.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiAdminUsersUserIdNotesMutationKey() {
  return ['api', '/api/admin/users/:user_id/notes', 'POST'] as const
}

export function getPostApiAdminUsersUserIdNotesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['notes']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.admin.users)[':user_id']['notes']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUsersUserIdNotesMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.admin.users)[':user_id']['notes']['$post']>,
    ) {
      return parseResponse(client.api.admin.users[':user_id'].notes.$post(args, options))
    },
  })
}

export function usePostApiAdminUsersUserIdNotes<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['notes']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.admin.users)[':user_id']['notes']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiAdminUsersUserIdNotesMutationOptions<TError, TOnMutateResult>(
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

export function getApiAdminUsersUserIdIdentitiesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>
  >,
) {
  return ['api', '/api/admin/users/:user_id/identities', toValue(args)] as const
}

export function getApiAdminUsersUserIdIdentitiesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiAdminUsersUserIdIdentitiesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.admin.users[':user_id'].identities.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiAdminUsersUserIdIdentities<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>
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
                  ReturnType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiAdminUsersUserIdIdentitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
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
          Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminUsersUserIdIdentitiesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAdminUsersUserIdIdentitiesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.admin.users[':user_id'].identities.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiAdminUsersUserIdIdentitiesMutationKey() {
  return ['api', '/api/admin/users/:user_id/identities', 'POST'] as const
}

export function getPostApiAdminUsersUserIdIdentitiesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['identities']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.admin.users)[':user_id']['identities']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUsersUserIdIdentitiesMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.admin.users)[':user_id']['identities']['$post']>,
    ) {
      return parseResponse(client.api.admin.users[':user_id'].identities.$post(args, options))
    },
  })
}

export function usePostApiAdminUsersUserIdIdentities<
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
                  ReturnType<(typeof client.api.admin.users)[':user_id']['identities']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.admin.users)[':user_id']['identities']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiAdminUsersUserIdIdentitiesMutationOptions<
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

export function getDeleteApiAdminUsersUserIdIdentitiesIdMutationKey() {
  return ['api', '/api/admin/users/:user_id/identities/:id', 'DELETE'] as const
}

export function getDeleteApiAdminUsersUserIdIdentitiesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.admin.users)[':user_id']['identities'][':id']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.admin.users)[':user_id']['identities'][':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminUsersUserIdIdentitiesIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.admin.users)[':user_id']['identities'][':id']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.admin.users[':user_id'].identities[':id'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiAdminUsersUserIdIdentitiesId<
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
                      (typeof client.api.admin.users)[':user_id']['identities'][':id']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.admin.users)[':user_id']['identities'][':id']['$delete']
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
  const mutationDefaults = getDeleteApiAdminUsersUserIdIdentitiesIdMutationOptions<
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

export function getPostApiAdminUsersIdentitiesBulkMutationKey() {
  return ['api', '/api/admin/users/identities/bulk', 'POST'] as const
}

export function getPostApiAdminUsersIdentitiesBulkMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.admin.users.identities.bulk.$post>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.api.admin.users.identities.bulk.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUsersIdentitiesBulkMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.admin.users.identities.bulk.$post>) {
      return parseResponse(client.api.admin.users.identities.bulk.$post(args, options))
    },
  })
}

export function usePostApiAdminUsersIdentitiesBulk<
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
                Awaited<ReturnType<typeof client.api.admin.users.identities.bulk.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.admin.users.identities.bulk.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApiAdminUsersIdentitiesBulkMutationOptions<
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

export function getApiVideosQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.videos.$get>>,
) {
  return ['api', '/api/videos', toValue(args)] as const
}

export function getApiVideosQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.videos.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiVideosQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.videos.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiVideos<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.videos.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.videos.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.videos.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.videos.$get>>>>
          >,
          ReturnType<typeof getApiVideosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.videos.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiVideosQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiVideosQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.videos.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}
