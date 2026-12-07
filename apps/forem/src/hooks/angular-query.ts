import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type {
  CreateQueryOptions,
  CreateMutationOptions,
  DefaultError,
} from '@tanstack/angular-query'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getApiKey() {
  return ['api'] as const
}

export function getApiAgentSessionsQueryKey() {
  return ['api', '/api/agent_sessions'] as const
}

export function getApiAgentSessionsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiAgentSessionsQueryKey>
  >({
    queryKey: getApiAgentSessionsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.agent_sessions.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAgentSessions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAgentSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAgentSessionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiAgentSessions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.agent_sessions.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.api.agent_sessions.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiAgentSessionsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAgentSessionsIdQueryKey(
  args: InferRequestType<(typeof client.api.agent_sessions)[':id']['$get']>,
) {
  return ['api', '/api/agent_sessions/:id', args] as const
}

export function getApiAgentSessionsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.agent_sessions)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAgentSessionsIdQueryKey>
  >({
    queryKey: getApiAgentSessionsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.agent_sessions[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAgentSessionsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.agent_sessions)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAgentSessionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAgentSessionsIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiAgentSessionsPresign<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiAgentSessionsPresignMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAgentSessionsIdRawUrlQueryKey(
  args: InferRequestType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>,
) {
  return ['api', '/api/agent_sessions/:id/raw_url', args] as const
}

export function getApiAgentSessionsIdRawUrlQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiAgentSessionsIdRawUrlQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.agent_sessions[':id'].raw_url.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAgentSessionsIdRawUrl<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.agent_sessions)[':id']['raw_url']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAgentSessionsIdRawUrlQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiAnalyticsTotalsQueryKey(
  args: InferRequestType<typeof client.api.analytics.totals.$get>,
) {
  return ['api', '/api/analytics/totals', args] as const
}

export function getApiAnalyticsTotalsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.totals.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.analytics.totals.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.totals.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsTotalsQueryKey>
  >({
    queryKey: getApiAnalyticsTotalsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.analytics.totals.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiAnalyticsTotals<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.totals.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.analytics.totals.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.totals.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAnalyticsTotalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAnalyticsTotalsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiAnalyticsHistoricalQueryKey(
  args: InferRequestType<typeof client.api.analytics.historical.$get>,
) {
  return ['api', '/api/analytics/historical', args] as const
}

export function getApiAnalyticsHistoricalQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.historical.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.analytics.historical.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.historical.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsHistoricalQueryKey>
  >({
    queryKey: getApiAnalyticsHistoricalQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.analytics.historical.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAnalyticsHistorical<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.historical.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.analytics.historical.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.historical.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAnalyticsHistoricalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAnalyticsHistoricalQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiAnalyticsPastDayQueryKey(
  args: InferRequestType<typeof client.api.analytics.past_day.$get>,
) {
  return ['api', '/api/analytics/past_day', args] as const
}

export function getApiAnalyticsPastDayQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.past_day.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.analytics.past_day.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.past_day.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsPastDayQueryKey>
  >({
    queryKey: getApiAnalyticsPastDayQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.analytics.past_day.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAnalyticsPastDay<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.past_day.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.analytics.past_day.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.past_day.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAnalyticsPastDayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAnalyticsPastDayQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiAnalyticsReferrersQueryKey(
  args: InferRequestType<typeof client.api.analytics.referrers.$get>,
) {
  return ['api', '/api/analytics/referrers', args] as const
}

export function getApiAnalyticsReferrersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.referrers.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.analytics.referrers.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.referrers.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsReferrersQueryKey>
  >({
    queryKey: getApiAnalyticsReferrersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.analytics.referrers.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAnalyticsReferrers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.referrers.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.analytics.referrers.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.referrers.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAnalyticsReferrersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAnalyticsReferrersQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiAnalyticsTopContributorsQueryKey(
  args: InferRequestType<typeof client.api.analytics.top_contributors.$get>,
) {
  return ['api', '/api/analytics/top_contributors', args] as const
}

export function getApiAnalyticsTopContributorsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.top_contributors.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.analytics.top_contributors.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.top_contributors.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsTopContributorsQueryKey>
  >({
    queryKey: getApiAnalyticsTopContributorsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.analytics.top_contributors.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAnalyticsTopContributors<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.top_contributors.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.analytics.top_contributors.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.api.analytics.top_contributors.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAnalyticsTopContributorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAnalyticsTopContributorsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiAnalyticsFollowerEngagementQueryKey(
  args: InferRequestType<typeof client.api.analytics.follower_engagement.$get>,
) {
  return ['api', '/api/analytics/follower_engagement', args] as const
}

export function getApiAnalyticsFollowerEngagementQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.analytics.follower_engagement.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.analytics.follower_engagement.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiAnalyticsFollowerEngagementQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.analytics.follower_engagement.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAnalyticsFollowerEngagement<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.analytics.follower_engagement.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.analytics.follower_engagement.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAnalyticsFollowerEngagementQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiAnalyticsDashboardQueryKey(
  args: InferRequestType<typeof client.api.analytics.dashboard.$get>,
) {
  return ['api', '/api/analytics/dashboard', args] as const
}

export function getApiAnalyticsDashboardQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.dashboard.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.analytics.dashboard.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.dashboard.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsDashboardQueryKey>
  >({
    queryKey: getApiAnalyticsDashboardQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.analytics.dashboard.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAnalyticsDashboard<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.dashboard.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.analytics.dashboard.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.dashboard.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAnalyticsDashboardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAnalyticsDashboardQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiAnalyticsHeatmapQueryKey(
  args: InferRequestType<typeof client.api.analytics.heatmap.$get>,
) {
  return ['api', '/api/analytics/heatmap', args] as const
}

export function getApiAnalyticsHeatmapQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.heatmap.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.analytics.heatmap.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.heatmap.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAnalyticsHeatmapQueryKey>
  >({
    queryKey: getApiAnalyticsHeatmapQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.analytics.heatmap.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiAnalyticsHeatmap<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.heatmap.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.analytics.heatmap.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.analytics.heatmap.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAnalyticsHeatmapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAnalyticsHeatmapQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiArticlesQueryKey(args: InferRequestType<typeof client.api.articles.$get>) {
  return ['api', '/api/articles', args] as const
}

export function getApiArticlesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.articles.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiArticlesQueryKey>
  >({
    queryKey: getApiArticlesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.articles.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiArticles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.articles.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiArticles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.api.articles.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiArticlesMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiArticlesSearchQueryKey(
  args: InferRequestType<typeof client.api.articles.search.$get>,
) {
  return ['api', '/api/articles/search', args] as const
}

export function getApiArticlesSearchQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.search.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.articles.search.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.search.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesSearchQueryKey>
  >({
    queryKey: getApiArticlesSearchQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.articles.search.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiArticlesSearch<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.search.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.articles.search.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.search.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiArticlesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesSearchQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiArticlesLatestQueryKey(
  args: InferRequestType<typeof client.api.articles.latest.$get>,
) {
  return ['api', '/api/articles/latest', args] as const
}

export function getApiArticlesLatestQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.latest.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.articles.latest.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.latest.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesLatestQueryKey>
  >({
    queryKey: getApiArticlesLatestQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.articles.latest.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiArticlesLatest<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.latest.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.articles.latest.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.latest.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiArticlesLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesLatestQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiArticlesIdQueryKey(
  args: InferRequestType<(typeof client.api.articles)[':id']['$get']>,
) {
  return ['api', '/api/articles/:id', args] as const
}

export function getApiArticlesIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.articles)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.articles)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.articles)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesIdQueryKey>
  >({
    queryKey: getApiArticlesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.articles[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiArticlesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.articles)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.articles)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.articles)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiArticlesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPutApiArticlesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.articles)[':id']['$put']>>>
          >
        >,
        TError,
        InferRequestType<(typeof client.api.articles)[':id']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiArticlesIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiArticlesUsernameSlugQueryKey(
  args: InferRequestType<(typeof client.api.articles)[':username'][':slug']['$get']>,
) {
  return ['api', '/api/articles/:username/:slug', args] as const
}

export function getApiArticlesUsernameSlugQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.articles)[':username'][':slug']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.articles)[':username'][':slug']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiArticlesUsernameSlugQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.articles[':username'][':slug'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiArticlesUsernameSlug<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.articles)[':username'][':slug']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.articles)[':username'][':slug']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiArticlesUsernameSlugQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiArticlesMeQueryKey(
  args: InferRequestType<typeof client.api.articles.me.$get>,
) {
  return ['api', '/api/articles/me', args] as const
}

export function getApiArticlesMeQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.articles.me.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeQueryKey>
  >({
    queryKey: getApiArticlesMeQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.articles.me.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiArticlesMe<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.articles.me.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiArticlesMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesMeQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiArticlesMePublishedQueryKey(
  args: InferRequestType<typeof client.api.articles.me.published.$get>,
) {
  return ['api', '/api/articles/me/published', args] as const
}

export function getApiArticlesMePublishedQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.published.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.articles.me.published.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.published.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesMePublishedQueryKey>
  >({
    queryKey: getApiArticlesMePublishedQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.articles.me.published.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiArticlesMePublished<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.published.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.articles.me.published.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.published.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiArticlesMePublishedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiArticlesMePublishedQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiArticlesMeUnpublishedQueryKey(
  args: InferRequestType<typeof client.api.articles.me.unpublished.$get>,
) {
  return ['api', '/api/articles/me/unpublished', args] as const
}

export function getApiArticlesMeUnpublishedQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.unpublished.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.articles.me.unpublished.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.unpublished.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeUnpublishedQueryKey>
  >({
    queryKey: getApiArticlesMeUnpublishedQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.articles.me.unpublished.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiArticlesMeUnpublished<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.unpublished.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.articles.me.unpublished.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.api.articles.me.unpublished.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiArticlesMeUnpublishedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiArticlesMeUnpublishedQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiArticlesMeAllQueryKey(
  args: InferRequestType<typeof client.api.articles.me.all.$get>,
) {
  return ['api', '/api/articles/me/all', args] as const
}

export function getApiArticlesMeAllQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.all.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.articles.me.all.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.all.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesMeAllQueryKey>
  >({
    queryKey: getApiArticlesMeAllQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.articles.me.all.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiArticlesMeAll<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.all.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.articles.me.all.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.me.all.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiArticlesMeAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticlesMeAllQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPutApiArticlesIdUnpublish<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiArticlesIdUnpublishMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiArticlesSemanticSearchQueryKey(
  args: InferRequestType<typeof client.api.articles.semantic_search.$get>,
) {
  return ['api', '/api/articles/semantic_search', args] as const
}

export function getApiArticlesSemanticSearchQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.semantic_search.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.articles.semantic_search.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.semantic_search.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiArticlesSemanticSearchQueryKey>
  >({
    queryKey: getApiArticlesSemanticSearchQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.articles.semantic_search.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiArticlesSemanticSearch<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.semantic_search.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.articles.semantic_search.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.api.articles.semantic_search.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiArticlesSemanticSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiArticlesSemanticSearchQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostApiArticlesPreview<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.articles.preview.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.api.articles.preview.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiArticlesPreviewMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSegmentsQueryKey(args: InferRequestType<typeof client.api.segments.$get>) {
  return ['api', '/api/segments', args] as const
}

export function getApiSegmentsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.segments.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.segments.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.segments.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiSegmentsQueryKey>
  >({
    queryKey: getApiSegmentsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.segments.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiSegments<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.segments.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.segments.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.segments.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSegmentsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiSegments<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.segments.$post>>>>
        >,
        TError,
        void,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiSegmentsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSegmentsIdQueryKey(
  args: InferRequestType<(typeof client.api.segments)[':id']['$get']>,
) {
  return ['api', '/api/segments/:id', args] as const
}

export function getApiSegmentsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.segments)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.segments)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.segments)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSegmentsIdQueryKey>
  >({
    queryKey: getApiSegmentsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.segments[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiSegmentsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.segments)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.segments)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.segments)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiSegmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSegmentsIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectDeleteApiSegmentsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSegmentsIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSegmentsIdUsersQueryKey(
  args: InferRequestType<(typeof client.api.segments)[':id']['users']['$get']>,
) {
  return ['api', '/api/segments/:id/users', args] as const
}

export function getApiSegmentsIdUsersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.segments)[':id']['users']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.segments)[':id']['users']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiSegmentsIdUsersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.segments[':id'].users.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiSegmentsIdUsers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.segments)[':id']['users']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.segments)[':id']['users']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSegmentsIdUsersQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPutApiSegmentsIdAddUsers<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiSegmentsIdAddUsersMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutApiSegmentsIdRemoveUsers<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiSegmentsIdRemoveUsersMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBadgeAchievementsQueryKey(
  args: InferRequestType<typeof client.api.badge_achievements.$get>,
) {
  return ['api', '/api/badge_achievements', args] as const
}

export function getApiBadgeAchievementsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badge_achievements.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.badge_achievements.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.badge_achievements.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBadgeAchievementsQueryKey>
  >({
    queryKey: getApiBadgeAchievementsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.badge_achievements.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiBadgeAchievements<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badge_achievements.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.badge_achievements.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.badge_achievements.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiBadgeAchievementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBadgeAchievementsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostApiBadgeAchievements<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.badge_achievements.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.api.badge_achievements.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiBadgeAchievementsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBadgeAchievementsIdQueryKey(
  args: InferRequestType<(typeof client.api.badge_achievements)[':id']['$get']>,
) {
  return ['api', '/api/badge_achievements/:id', args] as const
}

export function getApiBadgeAchievementsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.badge_achievements)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.badge_achievements)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBadgeAchievementsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.badge_achievements[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiBadgeAchievementsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.badge_achievements)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.badge_achievements)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBadgeAchievementsIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectDeleteApiBadgeAchievementsId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiBadgeAchievementsIdMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBadgesQueryKey(args: InferRequestType<typeof client.api.badges.$get>) {
  return ['api', '/api/badges', args] as const
}

export function getApiBadgesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badges.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.badges.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badges.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiBadgesQueryKey>
  >({
    queryKey: getApiBadgesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.badges.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiBadges<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badges.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.badges.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badges.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBadgesQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiBadges<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.badges.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.api.badges.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiBadgesMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBadgesIdQueryKey(
  args: InferRequestType<(typeof client.api.badges)[':id']['$get']>,
) {
  return ['api', '/api/badges/:id', args] as const
}

export function getApiBadgesIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.badges)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBadgesIdQueryKey>
  >({
    queryKey: getApiBadgesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.badges[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiBadgesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.badges)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiBadgesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBadgesIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectDeleteApiBadgesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiBadgesIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchApiBadgesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.badges)[':id']['$patch']>>>
          >
        >,
        TError,
        InferRequestType<(typeof client.api.badges)[':id']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPatchApiBadgesIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBillboardCampaignsQueryKey() {
  return ['api', '/api/billboard_campaigns'] as const
}

export function getApiBillboardCampaignsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.billboard_campaigns.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.billboard_campaigns.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBillboardCampaignsQueryKey>
  >({
    queryKey: getApiBillboardCampaignsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.billboard_campaigns.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiBillboardCampaigns<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.billboard_campaigns.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.billboard_campaigns.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiBillboardCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBillboardCampaignsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiBillboardCampaigns<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.billboard_campaigns.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.api.billboard_campaigns.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiBillboardCampaignsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBillboardCampaignsIdQueryKey(
  args: InferRequestType<(typeof client.api.billboard_campaigns)[':id']['$get']>,
) {
  return ['api', '/api/billboard_campaigns/:id', args] as const
}

export function getApiBillboardCampaignsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.billboard_campaigns)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.billboard_campaigns)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBillboardCampaignsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.billboard_campaigns[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiBillboardCampaignsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.billboard_campaigns)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.billboard_campaigns)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBillboardCampaignsIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPutApiBillboardCampaignsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiBillboardCampaignsIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBillboardsQueryKey() {
  return ['api', '/api/billboards'] as const
}

export function getApiBillboardsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiBillboardsQueryKey>
  >({
    queryKey: getApiBillboardsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.billboards.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiBillboards<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiBillboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBillboardsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiBillboards<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.api.billboards.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiBillboardsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBillboardsIdQueryKey(
  args: InferRequestType<(typeof client.api.billboards)[':id']['$get']>,
) {
  return ['api', '/api/billboards/:id', args] as const
}

export function getApiBillboardsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.billboards)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.billboards)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.billboards)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBillboardsIdQueryKey>
  >({
    queryKey: getApiBillboardsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.billboards[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiBillboardsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.billboards)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.billboards)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.billboards)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiBillboardsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBillboardsIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPutApiBillboardsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.billboards)[':id']['$put']>>>
          >
        >,
        TError,
        InferRequestType<(typeof client.api.billboards)[':id']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiBillboardsIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutApiBillboardsIdUnpublish<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiBillboardsIdUnpublishMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiBillboardsPreview<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.billboards.preview.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.api.billboards.preview.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiBillboardsPreviewMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCommentsQueryKey(args: InferRequestType<typeof client.api.comments.$get>) {
  return ['api', '/api/comments', args] as const
}

export function getApiCommentsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.comments.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.comments.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.comments.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiCommentsQueryKey>
  >({
    queryKey: getApiCommentsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.comments.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiComments<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.comments.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.comments.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.comments.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCommentsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiCommentsIdQueryKey(
  args: InferRequestType<(typeof client.api.comments)[':id']['$get']>,
) {
  return ['api', '/api/comments/:id', args] as const
}

export function getApiCommentsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.comments)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.comments)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.comments)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCommentsIdQueryKey>
  >({
    queryKey: getApiCommentsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.comments[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiCommentsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.comments)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.comments)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.comments)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiCommentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCommentsIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiCommentsPreview<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.comments.preview.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.api.comments.preview.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiCommentsPreviewMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiConceptsQueryKey(args: InferRequestType<typeof client.api.concepts.$get>) {
  return ['api', '/api/concepts', args] as const
}

export function getApiConceptsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.concepts.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiConceptsQueryKey>
  >({
    queryKey: getApiConceptsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.concepts.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiConcepts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.concepts.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiConceptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiConceptsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiConceptsIdQueryKey(
  args: InferRequestType<(typeof client.api.concepts)[':id']['$get']>,
) {
  return ['api', '/api/concepts/:id', args] as const
}

export function getApiConceptsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.concepts)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.concepts)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.concepts)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiConceptsIdQueryKey>
  >({
    queryKey: getApiConceptsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.concepts[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiConceptsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.concepts)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.concepts)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.concepts)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiConceptsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiConceptsIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPatchApiConceptsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.concepts)[':id']['$patch']>>>
          >
        >,
        TError,
        InferRequestType<(typeof client.api.concepts)[':id']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPatchApiConceptsIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiConceptsIdArticlesQueryKey(
  args: InferRequestType<(typeof client.api.concepts)[':id']['articles']['$get']>,
) {
  return ['api', '/api/concepts/:id/articles', args] as const
}

export function getApiConceptsIdArticlesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.concepts)[':id']['articles']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.concepts)[':id']['articles']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiConceptsIdArticlesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.concepts[':id'].articles.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiConceptsIdArticles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.concepts)[':id']['articles']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.concepts)[':id']['articles']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiConceptsIdArticlesQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiAdminConceptsQueryKey(
  args: InferRequestType<typeof client.api.admin.concepts.$get>,
) {
  return ['api', '/api/admin/concepts', args] as const
}

export function getApiAdminConceptsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.concepts.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.admin.concepts.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.concepts.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminConceptsQueryKey>
  >({
    queryKey: getApiAdminConceptsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.admin.concepts.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiAdminConcepts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.concepts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.admin.concepts.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.concepts.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAdminConceptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminConceptsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiAdminConcepts<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.concepts.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.api.admin.concepts.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiAdminConceptsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAdminConceptsIdQueryKey(
  args: InferRequestType<(typeof client.api.admin.concepts)[':id']['$get']>,
) {
  return ['api', '/api/admin/concepts/:id', args] as const
}

export function getApiAdminConceptsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.admin.concepts)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminConceptsIdQueryKey>
  >({
    queryKey: getApiAdminConceptsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.admin.concepts[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAdminConceptsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.admin.concepts)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.api.admin.concepts)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAdminConceptsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminConceptsIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectDeleteApiAdminConceptsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiAdminConceptsIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchApiAdminConceptsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPatchApiAdminConceptsIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiAdminConceptsIdTriggerLookback<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiAdminConceptsIdTriggerLookbackMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiConceptsSearchQueryKey(
  args: InferRequestType<typeof client.api.concepts.search.$get>,
) {
  return ['api', '/api/concepts/search', args] as const
}

export function getApiConceptsSearchQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.search.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.concepts.search.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.search.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiConceptsSearchQueryKey>
  >({
    queryKey: getApiConceptsSearchQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.concepts.search.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiConceptsSearch<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.search.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.concepts.search.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.concepts.search.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiConceptsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiConceptsSearchQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiEventsQueryKey(args: InferRequestType<typeof client.api.events.$get>) {
  return ['api', '/api/events', args] as const
}

export function getApiEventsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.events.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.events.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.events.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiEventsQueryKey>
  >({
    queryKey: getApiEventsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.events.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiEvents<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.events.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.events.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.events.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEventsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiEvents<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.events.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.api.events.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiEventsMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiEventsIdQueryKey(
  args: InferRequestType<(typeof client.api.events)[':id']['$get']>,
) {
  return ['api', '/api/events/:id', args] as const
}

export function getApiEventsIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.events)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiEventsIdQueryKey>
  >({
    queryKey: getApiEventsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.events[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiEventsId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.events)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEventsIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectDeleteApiEventsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiEventsIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchApiEventsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.events)[':id']['$patch']>>>
          >
        >,
        TError,
        InferRequestType<(typeof client.api.events)[':id']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPatchApiEventsIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiEventsEventIdMembershipsQueryKey(
  args: InferRequestType<(typeof client.api.events)[':event_id']['memberships']['$get']>,
) {
  return ['api', '/api/events/:event_id/memberships', args] as const
}

export function getApiEventsEventIdMembershipsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.events)[':event_id']['memberships']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.events)[':event_id']['memberships']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiEventsEventIdMembershipsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.events[':event_id'].memberships.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiEventsEventIdMemberships<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.events)[':event_id']['memberships']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.events)[':event_id']['memberships']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiEventsEventIdMembershipsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostApiEventsEventIdMemberships<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiEventsEventIdMembershipsMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteApiEventsEventIdMembershipsId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        InferRequestType<(typeof client.api.events)[':event_id']['memberships'][':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiEventsEventIdMembershipsIdMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchApiEventsEventIdMembershipsId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPatchApiEventsEventIdMembershipsIdMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchApiFeedbackMessagesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPatchApiFeedbackMessagesIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiFollowsTagsQueryKey() {
  return ['api', '/api/follows/tags'] as const
}

export function getApiFollowsTagsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.follows.tags.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.follows.tags.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiFollowsTagsQueryKey>
  >({
    queryKey: getApiFollowsTagsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.follows.tags.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiFollowsTags<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.follows.tags.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.follows.tags.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiFollowsTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFollowsTagsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiFollowersUsersQueryKey(
  args: InferRequestType<typeof client.api.followers.users.$get>,
) {
  return ['api', '/api/followers/users', args] as const
}

export function getApiFollowersUsersQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.followers.users.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.followers.users.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.followers.users.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiFollowersUsersQueryKey>
  >({
    queryKey: getApiFollowersUsersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.followers.users.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiFollowersUsers<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.followers.users.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.followers.users.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.followers.users.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiFollowersUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFollowersUsersQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiFollows<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.follows.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.api.follows.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiFollowsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiHealthChecksAppQueryKey(
  args: InferRequestType<typeof client.api.health_checks.app.$get>,
) {
  const { header: _, ...keyArgs } = args
  return ['api', '/api/health_checks/app', keyArgs] as const
}

export function getApiHealthChecksAppQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.app.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.health_checks.app.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.app.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthChecksAppQueryKey>
  >({
    queryKey: getApiHealthChecksAppQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.health_checks.app.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiHealthChecksApp<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.app.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.health_checks.app.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.app.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiHealthChecksAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHealthChecksAppQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiHealthChecksDatabaseQueryKey(
  args: InferRequestType<typeof client.api.health_checks.database.$get>,
) {
  const { header: _, ...keyArgs } = args
  return ['api', '/api/health_checks/database', keyArgs] as const
}

export function getApiHealthChecksDatabaseQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.database.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.health_checks.database.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.database.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthChecksDatabaseQueryKey>
  >({
    queryKey: getApiHealthChecksDatabaseQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.health_checks.database.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiHealthChecksDatabase<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.database.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.health_checks.database.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.database.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiHealthChecksDatabaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiHealthChecksDatabaseQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiHealthChecksCacheQueryKey(
  args: InferRequestType<typeof client.api.health_checks.cache.$get>,
) {
  const { header: _, ...keyArgs } = args
  return ['api', '/api/health_checks/cache', keyArgs] as const
}

export function getApiHealthChecksCacheQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.cache.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.health_checks.cache.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.cache.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthChecksCacheQueryKey>
  >({
    queryKey: getApiHealthChecksCacheQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.health_checks.cache.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiHealthChecksCache<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.cache.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.health_checks.cache.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.health_checks.cache.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiHealthChecksCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiHealthChecksCacheQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostApiImages<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.images.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.api.images.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiImagesMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiImagesGenerate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.images.generate.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.api.images.generate.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiImagesGenerateMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiInstanceQueryKey() {
  return ['api', '/api/instance'] as const
}

export function getApiInstanceQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.instance.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.instance.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiInstanceQueryKey>
  >({
    queryKey: getApiInstanceQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.instance.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiInstance<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.instance.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.instance.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiInstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiInstanceQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiV1OpenapiJsonQueryKey() {
  return ['api', '/api/v1/openapi.json'] as const
}

export function getApiV1OpenapiJsonQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['$get']>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiV1OpenapiJsonQueryKey>
  >({
    queryKey: getApiV1OpenapiJsonQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.v1['openapi.json'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiV1OpenapiJson<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.api.v1)['openapi.json']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiV1OpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1OpenapiJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiOrganizationsOrganizationIdArticleAnalyticsQueryKey(
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id']['article_analytics']['$get']
  >,
) {
  return ['api', '/api/organizations/:organization_id/article_analytics', args] as const
}

export function getApiOrganizationsOrganizationIdArticleAnalyticsQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id']['article_analytics']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiOrganizationsOrganizationIdArticleAnalyticsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.organizations[':organization_id'].article_analytics.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiOrganizationsOrganizationIdArticleAnalytics<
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
  args: () => InferRequestType<
    (typeof client.api.organizations)[':organization_id']['article_analytics']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsOrganizationIdArticleAnalyticsQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiOrganizationsOrganizationIdArticleReactionsQueryKey(
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id']['article_reactions']['$get']
  >,
) {
  return ['api', '/api/organizations/:organization_id/article_reactions', args] as const
}

export function getApiOrganizationsOrganizationIdArticleReactionsQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id']['article_reactions']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiOrganizationsOrganizationIdArticleReactionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.organizations[':organization_id'].article_reactions.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiOrganizationsOrganizationIdArticleReactions<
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
  args: () => InferRequestType<
    (typeof client.api.organizations)[':organization_id']['article_reactions']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsOrganizationIdArticleReactionsQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiOrganizationsUsernameQueryKey(
  args: InferRequestType<(typeof client.api.organizations)[':username']['$get']>,
) {
  return ['api', '/api/organizations/:username', args] as const
}

export function getApiOrganizationsUsernameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.organizations)[':username']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.organizations)[':username']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiOrganizationsUsernameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.organizations[':username'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiOrganizationsUsername<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.organizations)[':username']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.organizations)[':username']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsUsernameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiOrganizationsOrganizationIdOrUsernameUsersQueryKey(
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['users']['$get']
  >,
) {
  return ['api', '/api/organizations/:organization_id_or_username/users', args] as const
}

export function getApiOrganizationsOrganizationIdOrUsernameUsersQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['users']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiOrganizationsOrganizationIdOrUsernameUsersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.organizations[':organization_id_or_username'].users.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiOrganizationsOrganizationIdOrUsernameUsers<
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
  args: () => InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['users']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsOrganizationIdOrUsernameUsersQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiOrganizationsOrganizationIdOrUsernameListingsQueryKey(
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['listings']['$get']
  >,
) {
  return ['api', '/api/organizations/:organization_id_or_username/listings', args] as const
}

export function getApiOrganizationsOrganizationIdOrUsernameListingsQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['listings']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiOrganizationsOrganizationIdOrUsernameListingsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.organizations[':organization_id_or_username'].listings.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiOrganizationsOrganizationIdOrUsernameListings<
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
  args: () => InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['listings']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsOrganizationIdOrUsernameListingsQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiOrganizationsOrganizationIdOrUsernameArticlesQueryKey(
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['articles']['$get']
  >,
) {
  return ['api', '/api/organizations/:organization_id_or_username/articles', args] as const
}

export function getApiOrganizationsOrganizationIdOrUsernameArticlesQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['articles']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiOrganizationsOrganizationIdOrUsernameArticlesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.organizations[':organization_id_or_username'].articles.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiOrganizationsOrganizationIdOrUsernameArticles<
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
  args: () => InferRequestType<
    (typeof client.api.organizations)[':organization_id_or_username']['articles']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiOrganizationsOrganizationIdOrUsernameArticlesQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiOrganizationsQueryKey(
  args: InferRequestType<typeof client.api.organizations.$get>,
) {
  return ['api', '/api/organizations', args] as const
}

export function getApiOrganizationsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.organizations.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.organizations.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.organizations.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsQueryKey>
  >({
    queryKey: getApiOrganizationsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.organizations.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiOrganizations<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.organizations.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.organizations.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.organizations.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOrganizationsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiOrganizations<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.organizations.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.api.organizations.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiOrganizationsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiOrganizationsIdQueryKey(
  args: InferRequestType<(typeof client.api.organizations)[':id']['$get']>,
) {
  return ['api', '/api/organizations/:id', args] as const
}

export function getApiOrganizationsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.organizations)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.organizations)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.organizations)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsIdQueryKey>
  >({
    queryKey: getApiOrganizationsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.organizations[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiOrganizationsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.organizations)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.organizations)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.api.organizations)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOrganizationsIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPutApiOrganizationsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteApiOrganizationsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPagesQueryKey(args: InferRequestType<typeof client.api.pages.$get>) {
  return ['api', '/api/pages', args] as const
}

export function getApiPagesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.pages.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiPagesQueryKey>
  >({
    queryKey: getApiPagesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.pages.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiPages<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.pages.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPagesQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiPages<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.api.pages.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiPagesMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPagesIdQueryKey(
  args: InferRequestType<(typeof client.api.pages)[':id']['$get']>,
) {
  return ['api', '/api/pages/:id', args] as const
}

export function getApiPagesIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.pages)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPagesIdQueryKey>
  >({
    queryKey: getApiPagesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.pages[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiPagesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.pages)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiPagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPagesIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPutApiPagesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$put']>>>
          >
        >,
        TError,
        InferRequestType<(typeof client.api.pages)[':id']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiPagesIdMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteApiPagesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.pages)[':id']['$delete']>>>
          >
        >,
        TError,
        InferRequestType<(typeof client.api.pages)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiPagesIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiPagesPreview<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.pages.preview.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.api.pages.preview.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiPagesPreviewMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPodcastEpisodesQueryKey(
  args: InferRequestType<typeof client.api.podcast_episodes.$get>,
) {
  return ['api', '/api/podcast_episodes', args] as const
}

export function getApiPodcastEpisodesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.podcast_episodes.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.podcast_episodes.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.podcast_episodes.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiPodcastEpisodesQueryKey>
  >({
    queryKey: getApiPodcastEpisodesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.podcast_episodes.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiPodcastEpisodes<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.podcast_episodes.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.podcast_episodes.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.podcast_episodes.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiPodcastEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPodcastEpisodesQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiProfileImagesUsernameQueryKey(
  args: InferRequestType<(typeof client.api.profile_images)[':username']['$get']>,
) {
  return ['api', '/api/profile_images/:username', args] as const
}

export function getApiProfileImagesUsernameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.profile_images)[':username']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.profile_images)[':username']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiProfileImagesUsernameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.profile_images[':username'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiProfileImagesUsername<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.profile_images)[':username']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.profile_images)[':username']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiProfileImagesUsernameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostApiReactionsToggle<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.reactions.toggle.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.api.reactions.toggle.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiReactionsToggleMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiReactions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.reactions.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.api.reactions.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiReactionsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiReadinglistQueryKey(
  args: InferRequestType<typeof client.api.readinglist.$get>,
) {
  return ['api', '/api/readinglist', args] as const
}

export function getApiReadinglistQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.readinglist.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.readinglist.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.readinglist.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiReadinglistQueryKey>
  >({
    queryKey: getApiReadinglistQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.readinglist.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiReadinglist<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.readinglist.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.readinglist.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.readinglist.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiReadinglistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiReadinglistQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiRecommendedArticlesListsQueryKey(
  args: InferRequestType<typeof client.api.recommended_articles_lists.$get>,
) {
  return ['api', '/api/recommended_articles_lists', args] as const
}

export function getApiRecommendedArticlesListsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.recommended_articles_lists.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.recommended_articles_lists.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.recommended_articles_lists.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRecommendedArticlesListsQueryKey>
  >({
    queryKey: getApiRecommendedArticlesListsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.recommended_articles_lists.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiRecommendedArticlesLists<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.recommended_articles_lists.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.recommended_articles_lists.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.api.recommended_articles_lists.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiRecommendedArticlesListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRecommendedArticlesListsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostApiRecommendedArticlesLists<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiRecommendedArticlesListsMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRecommendedArticlesListsIdQueryKey(
  args: InferRequestType<(typeof client.api.recommended_articles_lists)[':id']['$get']>,
) {
  return ['api', '/api/recommended_articles_lists/:id', args] as const
}

export function getApiRecommendedArticlesListsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.recommended_articles_lists)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.recommended_articles_lists)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRecommendedArticlesListsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.recommended_articles_lists[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiRecommendedArticlesListsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.recommended_articles_lists)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.recommended_articles_lists)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRecommendedArticlesListsIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPatchApiRecommendedArticlesListsId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPatchApiRecommendedArticlesListsIdMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiRelatedArticlesQueryKey(
  args: InferRequestType<typeof client.api.related_articles.$get>,
) {
  return ['api', '/api/related_articles', args] as const
}

export function getApiRelatedArticlesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.related_articles.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.related_articles.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.related_articles.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRelatedArticlesQueryKey>
  >({
    queryKey: getApiRelatedArticlesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.related_articles.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiRelatedArticles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.related_articles.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.related_articles.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.related_articles.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiRelatedArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRelatedArticlesQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiAdminRequestRedirectsQueryKey(
  args: InferRequestType<typeof client.api.admin.request_redirects.$get>,
) {
  return ['api', '/api/admin/request_redirects', args] as const
}

export function getApiAdminRequestRedirectsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.request_redirects.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.admin.request_redirects.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.request_redirects.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminRequestRedirectsQueryKey>
  >({
    queryKey: getApiAdminRequestRedirectsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.admin.request_redirects.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAdminRequestRedirects<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.request_redirects.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.admin.request_redirects.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.api.admin.request_redirects.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAdminRequestRedirectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminRequestRedirectsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostApiAdminRequestRedirects<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiAdminRequestRedirectsMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAdminRequestRedirectsIdQueryKey(
  args: InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$get']>,
) {
  return ['api', '/api/admin/request_redirects/:id', args] as const
}

export function getApiAdminRequestRedirectsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.admin.request_redirects)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiAdminRequestRedirectsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.admin.request_redirects[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAdminRequestRedirectsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.admin.request_redirects)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.admin.request_redirects)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminRequestRedirectsIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectDeleteApiAdminRequestRedirectsId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiAdminRequestRedirectsIdMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchApiAdminRequestRedirectsId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPatchApiAdminRequestRedirectsIdMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSubforemsQueryKey() {
  return ['api', '/api/subforems'] as const
}

export function getApiSubforemsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.subforems.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.subforems.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiSubforemsQueryKey>
  >({
    queryKey: getApiSubforemsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.subforems.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiSubforems<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.subforems.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.subforems.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiSubforemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSubforemsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiSurveysQueryKey(args: InferRequestType<typeof client.api.surveys.$get>) {
  return ['api', '/api/surveys', args] as const
}

export function getApiSurveysQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.surveys.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.surveys.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.surveys.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiSurveysQueryKey>
  >({
    queryKey: getApiSurveysQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.surveys.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiSurveys<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.surveys.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.surveys.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.surveys.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiSurveysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSurveysQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiSurveys<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.surveys.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.api.surveys.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiSurveysMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSurveysIdOrSlugQueryKey(
  args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$get']>,
) {
  return ['api', '/api/surveys/:id_or_slug', args] as const
}

export function getApiSurveysIdOrSlugQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiSurveysIdOrSlugQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.surveys[':id_or_slug'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiSurveysIdOrSlug<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.surveys)[':id_or_slug']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSurveysIdOrSlugQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectDeleteApiSurveysIdOrSlug<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSurveysIdOrSlugMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchApiSurveysIdOrSlug<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPatchApiSurveysIdOrSlugMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSurveysIdOrSlugPollVotesQueryKey(
  args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>,
) {
  return ['api', '/api/surveys/:id_or_slug/poll_votes', args] as const
}

export function getApiSurveysIdOrSlugPollVotesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiSurveysIdOrSlugPollVotesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.surveys[':id_or_slug'].poll_votes.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiSurveysIdOrSlugPollVotes<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_votes']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSurveysIdOrSlugPollVotesQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiSurveysIdOrSlugPollTextResponsesQueryKey(
  args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_text_responses']['$get']>,
) {
  return ['api', '/api/surveys/:id_or_slug/poll_text_responses', args] as const
}

export function getApiSurveysIdOrSlugPollTextResponsesQueryOptions<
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
  args: InferRequestType<(typeof client.api.surveys)[':id_or_slug']['poll_text_responses']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiSurveysIdOrSlugPollTextResponsesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.surveys[':id_or_slug'].poll_text_responses.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiSurveysIdOrSlugPollTextResponses<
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
  args: () => InferRequestType<
    (typeof client.api.surveys)[':id_or_slug']['poll_text_responses']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getApiSurveysIdOrSlugPollTextResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSurveysIdOrSlugPollTextResponsesQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getApiTagsQueryKey(args: InferRequestType<typeof client.api.tags.$get>) {
  return ['api', '/api/tags', args] as const
}

export function getApiTagsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.tags.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiTagsQueryKey>
  >({
    queryKey: getApiTagsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.tags.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiTags<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.tags.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getApiTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTagsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiTags<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.api.tags.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiTagsMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTagsSupportedQueryKey() {
  return ['api', '/api/tags/supported'] as const
}

export function getApiTagsSupportedQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.supported.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.supported.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiTagsSupportedQueryKey>
  >({
    queryKey: getApiTagsSupportedQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.tags.supported.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiTagsSupported<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.supported.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.api.tags.supported.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiTagsSupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTagsSupportedQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutApiTagsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.tags)[':id']['$put']>>>
          >
        >,
        TError,
        InferRequestType<(typeof client.api.tags)[':id']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiTagsIdMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiTagsIdModerators<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiTagsIdModeratorsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteApiTagsIdModerators<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTagsIdModeratorsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTrendsQueryKey(args: InferRequestType<typeof client.api.trends.$get>) {
  return ['api', '/api/trends', args] as const
}

export function getApiTrendsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.trends.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.trends.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.trends.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiTrendsQueryKey>
  >({
    queryKey: getApiTrendsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.trends.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiTrends<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.trends.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.trends.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.trends.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiTrendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTrendsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiTrendsIdOrSlugQueryKey(
  args: InferRequestType<(typeof client.api.trends)[':id_or_slug']['$get']>,
) {
  return ['api', '/api/trends/:id_or_slug', args] as const
}

export function getApiTrendsIdOrSlugQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.trends)[':id_or_slug']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.trends)[':id_or_slug']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.trends)[':id_or_slug']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiTrendsIdOrSlugQueryKey>
  >({
    queryKey: getApiTrendsIdOrSlugQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.trends[':id_or_slug'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiTrendsIdOrSlug<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.trends)[':id_or_slug']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.trends)[':id_or_slug']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.api.trends)[':id_or_slug']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiTrendsIdOrSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTrendsIdOrSlugQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiTrendsTrendIdOrSlugArticlesQueryKey(
  args: InferRequestType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>,
) {
  return ['api', '/api/trends/:trend_id_or_slug/articles', args] as const
}

export function getApiTrendsTrendIdOrSlugArticlesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiTrendsTrendIdOrSlugArticlesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.trends[':trend_id_or_slug'].articles.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiTrendsTrendIdOrSlugArticles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.trends)[':trend_id_or_slug']['articles']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getApiTrendsTrendIdOrSlugArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTrendsTrendIdOrSlugArticlesQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPutApiUsersIdSuspend<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiUsersIdSuspendMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutApiUsersIdLimited<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiUsersIdLimitedMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteApiUsersIdLimited<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiUsersIdLimitedMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutApiUsersIdSpam<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiUsersIdSpamMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteApiUsersIdSpam<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiUsersIdSpamMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutApiUsersIdTrusted<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiUsersIdTrustedMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteApiUsersIdTrusted<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiUsersIdTrustedMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutApiUsersIdBaseSubscriber<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiUsersIdBaseSubscriberMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteApiUsersIdBaseSubscriber<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiUsersIdBaseSubscriberMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiUsersMeQueryKey() {
  return ['api', '/api/users/me'] as const
}

export function getApiUsersMeQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.me.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.me.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiUsersMeQueryKey>
  >({
    queryKey: getApiUsersMeQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.users.me.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiUsersMe<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.me.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.me.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsersMeQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiUsersIdQueryKey(
  args: InferRequestType<(typeof client.api.users)[':id']['$get']>,
) {
  return ['api', '/api/users/:id', args] as const
}

export function getApiUsersIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.users)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.users)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.users)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiUsersIdQueryKey>
  >({
    queryKey: getApiUsersIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.users[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiUsersId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.users)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.users)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.api.users)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsersIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getApiUsersSearchQueryKey(
  args: InferRequestType<typeof client.api.users.search.$get>,
) {
  return ['api', '/api/users/search', args] as const
}

export function getApiUsersSearchQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.search.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.users.search.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.search.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiUsersSearchQueryKey>
  >({
    queryKey: getApiUsersSearchQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.users.search.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiUsersSearch<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.search.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.users.search.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.users.search.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiUsersSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsersSearchQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPutApiUsersIdUnpublish<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiUsersIdUnpublishMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAdminUsersQueryKey(
  args: InferRequestType<typeof client.api.admin.users.$get>,
) {
  return ['api', '/api/admin/users', args] as const
}

export function getApiAdminUsersQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.users.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.admin.users.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.users.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminUsersQueryKey>
  >({
    queryKey: getApiAdminUsersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.admin.users.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiAdminUsers<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.users.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.admin.users.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.users.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiAdminUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUsersQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPostApiAdminUsers<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.admin.users.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.api.admin.users.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiAdminUsersMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAdminUsersIdQueryKey(
  args: InferRequestType<(typeof client.api.admin.users)[':id']['$get']>,
) {
  return ['api', '/api/admin/users/:id', args] as const
}

export function getApiAdminUsersIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.admin.users)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.admin.users)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.admin.users)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiAdminUsersIdQueryKey>
  >({
    queryKey: getApiAdminUsersIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.admin.users[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAdminUsersId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.admin.users)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.admin.users)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.api.admin.users)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getApiAdminUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUsersIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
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

export function injectPatchApiAdminUsersId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPatchApiAdminUsersIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutApiAdminUsersIdEmail<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiAdminUsersIdEmailMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutApiAdminUsersIdStatus<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiAdminUsersIdStatusMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutApiAdminUsersIdNotificationSettings<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPutApiAdminUsersIdNotificationSettingsMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiAdminUsersIdMerge<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiAdminUsersIdMergeMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAdminUsersUserIdNotesQueryKey(
  args: InferRequestType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>,
) {
  return ['api', '/api/admin/users/:user_id/notes', args] as const
}

export function getApiAdminUsersUserIdNotesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiAdminUsersUserIdNotesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.admin.users[':user_id'].notes.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAdminUsersUserIdNotes<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.admin.users)[':user_id']['notes']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminUsersUserIdNotesQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostApiAdminUsersUserIdNotes<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiAdminUsersUserIdNotesMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAdminUsersUserIdIdentitiesQueryKey(
  args: InferRequestType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>,
) {
  return ['api', '/api/admin/users/:user_id/identities', args] as const
}

export function getApiAdminUsersUserIdIdentitiesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiAdminUsersUserIdIdentitiesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.admin.users[':user_id'].identities.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectApiAdminUsersUserIdIdentities<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.admin.users)[':user_id']['identities']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminUsersUserIdIdentitiesQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostApiAdminUsersUserIdIdentities<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiAdminUsersUserIdIdentitiesMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteApiAdminUsersUserIdIdentitiesId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getDeleteApiAdminUsersUserIdIdentitiesIdMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostApiAdminUsersIdentitiesBulk<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostApiAdminUsersIdentitiesBulkMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiVideosQueryKey(args: InferRequestType<typeof client.api.videos.$get>) {
  return ['api', '/api/videos', args] as const
}

export function getApiVideosQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.videos.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.videos.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.videos.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiVideosQueryKey>
  >({
    queryKey: getApiVideosQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.videos.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectApiVideos<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.videos.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.videos.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.videos.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getApiVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiVideosQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}
