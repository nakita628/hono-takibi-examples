import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetV1TypebotsTypebotIdLinkedTypebotsKey(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>,
) {
  return ['v1', '/v1/typebots/:typebotId/linkedTypebots', args] as const
}

export function useGetV1TypebotsTypebotIdLinkedTypebots<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdLinkedTypebotsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.typebots[':typebotId'].linkedTypebots.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdLinkedTypebots<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdLinkedTypebotsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['linkedTypebots']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.typebots[':typebotId'].linkedTypebots.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdAnalyticsInDepthDataKey(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/analytics/inDepthData', args] as const
}

export function useGetV1TypebotsTypebotIdAnalyticsInDepthData<TError = unknown>(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdAnalyticsInDepthDataKey(args)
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
                (typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']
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
          client.v1.typebots[':typebotId'].analytics.inDepthData.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdAnalyticsInDepthData<TError = unknown>(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdAnalyticsInDepthDataKey(args)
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
                (typeof client.v1.typebots)[':typebotId']['analytics']['inDepthData']['$get']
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
          client.v1.typebots[':typebotId'].analytics.inDepthData.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdAnalyticsStatsKey(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>,
) {
  return ['v1', '/v1/typebots/:typebotId/analytics/stats', args] as const
}

export function useGetV1TypebotsTypebotIdAnalyticsStats<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>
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
        ? getGetV1TypebotsTypebotIdAnalyticsStatsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.typebots[':typebotId'].analytics.stats.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdAnalyticsStats<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>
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
        ? getGetV1TypebotsTypebotIdAnalyticsStatsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['analytics']['stats']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.typebots[':typebotId'].analytics.stats.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdKey() {
  return ['v1', '/v1/workspaces/:workspaceId/spaces/:spaceId', 'PATCH'] as const
}

export function usePatchV1WorkspacesWorkspaceIdSpacesSpaceId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['spaces'][':spaceId']['$patch']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdKey()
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
            (typeof client.v1.workspaces)[':workspaceId']['spaces'][':spaceId']['$patch']
          >
        },
      ) =>
        parseResponse(
          client.v1.workspaces[':workspaceId'].spaces[':spaceId'].$patch(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkspacesKey() {
  return ['v1', '/v1/workspaces'] as const
}

export function useGetV1Workspaces<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.workspaces.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WorkspacesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.workspaces.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.workspaces.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Workspaces<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.workspaces.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WorkspacesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.workspaces.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.workspaces.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkspacesKey() {
  return ['v1', '/v1/workspaces', 'POST'] as const
}

export function usePostV1Workspaces<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.workspaces.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.v1.workspaces.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.v1.workspaces.$post> }) =>
        parseResponse(client.v1.workspaces.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkspacesWorkspaceIdKey(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$get']>,
) {
  return ['v1', '/v1/workspaces/:workspaceId', args] as const
}

export function useGetV1WorkspacesWorkspaceId<TError = unknown>(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.workspaces[':workspaceId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkspacesWorkspaceId<TError = unknown>(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.workspaces[':workspaceId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteV1WorkspacesWorkspaceIdKey() {
  return ['v1', '/v1/workspaces/:workspaceId', 'DELETE'] as const
}

export function useDeleteV1WorkspacesWorkspaceId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$delete']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1WorkspacesWorkspaceIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$delete']> },
      ) => parseResponse(client.v1.workspaces[':workspaceId'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPatchV1WorkspacesWorkspaceIdKey() {
  return ['v1', '/v1/workspaces/:workspaceId', 'PATCH'] as const
}

export function usePatchV1WorkspacesWorkspaceId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['$patch']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$patch']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1WorkspacesWorkspaceIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['$patch']> },
      ) => parseResponse(client.v1.workspaces[':workspaceId'].$patch(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkspacesWorkspaceIdMembersKey(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>,
) {
  return ['v1', '/v1/workspaces/:workspaceId/members', args] as const
}

export function useGetV1WorkspacesWorkspaceIdMembers<TError = unknown>(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdMembersKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.workspaces[':workspaceId'].members.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkspacesWorkspaceIdMembers<TError = unknown>(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdMembersKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.workspaces)[':workspaceId']['members']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.workspaces[':workspaceId'].members.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkspacesWorkspaceIdInvitationsKey(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>,
) {
  return ['v1', '/v1/workspaces/:workspaceId/invitations', args] as const
}

export function useGetV1WorkspacesWorkspaceIdInvitations<TError = unknown>(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>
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
        ? getGetV1WorkspacesWorkspaceIdInvitationsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.workspaces[':workspaceId'].invitations.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkspacesWorkspaceIdInvitations<TError = unknown>(
  args: InferRequestType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>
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
        ? getGetV1WorkspacesWorkspaceIdInvitationsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.workspaces)[':workspaceId']['invitations']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.workspaces[':workspaceId'].invitations.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsKey(args: InferRequestType<typeof client.v1.typebots.$get>) {
  return ['v1', '/v1/typebots', args] as const
}

export function useGetV1Typebots<TError = unknown>(
  args: InferRequestType<typeof client.v1.typebots.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1TypebotsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.typebots.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Typebots<TError = unknown>(
  args: InferRequestType<typeof client.v1.typebots.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1TypebotsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.typebots.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostV1TypebotsKey() {
  return ['v1', '/v1/typebots', 'POST'] as const
}

export function usePostV1Typebots<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.v1.typebots.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.v1.typebots.$post> }) =>
        parseResponse(client.v1.typebots.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdKey(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['$get']>,
) {
  return ['v1', '/v1/typebots/:typebotId', args] as const
}

export function useGetV1TypebotsTypebotId<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.typebots[':typebotId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotId<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.typebots[':typebotId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteV1TypebotsTypebotIdKey() {
  return ['v1', '/v1/typebots/:typebotId', 'DELETE'] as const
}

export function useDeleteV1TypebotsTypebotId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$delete']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TypebotsTypebotIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.v1.typebots)[':typebotId']['$delete']> },
      ) => parseResponse(client.v1.typebots[':typebotId'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPatchV1TypebotsTypebotIdKey() {
  return ['v1', '/v1/typebots/:typebotId', 'PATCH'] as const
}

export function usePatchV1TypebotsTypebotId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['$patch']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['$patch']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1TypebotsTypebotIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.v1.typebots)[':typebotId']['$patch']> },
      ) => parseResponse(client.v1.typebots[':typebotId'].$patch(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdPublishKey() {
  return ['v1', '/v1/typebots/:typebotId/publish', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdPublish<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['publish']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['publish']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.v1.typebots)[':typebotId']['publish']['$post']> },
      ) => parseResponse(client.v1.typebots[':typebotId'].publish.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdUnpublishKey() {
  return ['v1', '/v1/typebots/:typebotId/unpublish', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdUnpublish<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['unpublish']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['unpublish']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdUnpublishKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.v1.typebots)[':typebotId']['unpublish']['$post']>
        },
      ) => parseResponse(client.v1.typebots[':typebotId'].unpublish.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdPublishedTypebotKey(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>,
) {
  return ['v1', '/v1/typebots/:typebotId/publishedTypebot', args] as const
}

export function useGetV1TypebotsTypebotIdPublishedTypebot<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>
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
        ? getGetV1TypebotsTypebotIdPublishedTypebotKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.typebots[':typebotId'].publishedTypebot.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdPublishedTypebot<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>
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
        ? getGetV1TypebotsTypebotIdPublishedTypebotKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['publishedTypebot']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.typebots[':typebotId'].publishedTypebot.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostV1TypebotsImportKey() {
  return ['v1', '/v1/typebots/import', 'POST'] as const
}

export function usePostV1TypebotsImport<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.typebots.import.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.v1.typebots.import.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsImportKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.v1.typebots.import.$post> }) =>
        parseResponse(client.v1.typebots.import.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdWebhookBlocksKey(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>,
) {
  return ['v1', '/v1/typebots/:typebotId/webhookBlocks', args] as const
}

export function useGetV1TypebotsTypebotIdWebhookBlocks<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdWebhookBlocksKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.typebots[':typebotId'].webhookBlocks.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdWebhookBlocks<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdWebhookBlocksKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['webhookBlocks']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.typebots[':typebotId'].webhookBlocks.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleKey(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/webhookBlocks/:blockId/getResultExample', args] as const
}

export function useGetV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExample<TError = unknown>(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleKey(args)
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
                (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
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
          client.v1.typebots[':typebotId'].webhookBlocks[':blockId'].getResultExample.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExample<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleKey(args)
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
                (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['getResultExample']['$get']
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
          client.v1.typebots[':typebotId'].webhookBlocks[':blockId'].getResultExample.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeKey() {
  return ['v1', '/v1/typebots/:typebotId/webhookBlocks/:blockId/subscribe', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribe<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['subscribe']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeKey()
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
            (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['subscribe']['$post']
          >
        },
      ) =>
        parseResponse(
          client.v1.typebots[':typebotId'].webhookBlocks[':blockId'].subscribe.$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeKey() {
  return ['v1', '/v1/typebots/:typebotId/webhookBlocks/:blockId/unsubscribe', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribe<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['unsubscribe']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeKey()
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
            (typeof client.v1.typebots)[':typebotId']['webhookBlocks'][':blockId']['unsubscribe']['$post']
          >
        },
      ) =>
        parseResponse(
          client.v1.typebots[':typebotId'].webhookBlocks[':blockId'].unsubscribe.$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdResultsKey(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>,
) {
  return ['v1', '/v1/typebots/:typebotId/results', args] as const
}

export function useGetV1TypebotsTypebotIdResults<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.typebots[':typebotId'].results.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdResults<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['results']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.typebots[':typebotId'].results.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteV1TypebotsTypebotIdResultsKey() {
  return ['v1', '/v1/typebots/:typebotId/results', 'DELETE'] as const
}

export function useDeleteV1TypebotsTypebotIdResults<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['results']['$delete']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TypebotsTypebotIdResultsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.v1.typebots)[':typebotId']['results']['$delete']>
        },
      ) => parseResponse(client.v1.typebots[':typebotId'].results.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdResultsResultIdKey(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>,
) {
  return ['v1', '/v1/typebots/:typebotId/results/:resultId', args] as const
}

export function useGetV1TypebotsTypebotIdResultsResultId<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>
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
        ? getGetV1TypebotsTypebotIdResultsResultIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.v1.typebots[':typebotId'].results[':resultId'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdResultsResultId<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>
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
        ? getGetV1TypebotsTypebotIdResultsResultIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.typebots)[':typebotId']['results'][':resultId']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.v1.typebots[':typebotId'].results[':resultId'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdResultsResultIdTranscriptKey(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/results/:resultId/transcript', args] as const
}

export function useGetV1TypebotsTypebotIdResultsResultIdTranscript<TError = unknown>(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsResultIdTranscriptKey(args)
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
                (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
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
          client.v1.typebots[':typebotId'].results[':resultId'].transcript.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdResultsResultIdTranscript<TError = unknown>(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsResultIdTranscriptKey(args)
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
                (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['transcript']['$get']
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
          client.v1.typebots[':typebotId'].results[':resultId'].transcript.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdResultsResultIdLogsKey(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
  >,
) {
  return ['v1', '/v1/typebots/:typebotId/results/:resultId/logs', args] as const
}

export function useGetV1TypebotsTypebotIdResultsResultIdLogs<TError = unknown>(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsResultIdLogsKey(args)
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
                (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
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
          client.v1.typebots[':typebotId'].results[':resultId'].logs.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdResultsResultIdLogs<TError = unknown>(
  args: InferRequestType<
    (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsResultIdLogsKey(args)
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
                (typeof client.v1.typebots)[':typebotId']['results'][':resultId']['logs']['$get']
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
          client.v1.typebots[':typebotId'].results[':resultId'].logs.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameKey(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
  >,
) {
  return [
    'typebots',
    '/typebots/:typebotId/results/:resultId/blocks/:blockId/:fileName',
    args,
  ] as const
}

export function useGetTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName<TError = unknown>(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameKey(args)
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
                (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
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
          client.typebots[':typebotId'].results[':resultId'].blocks[':blockId'][':fileName'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameKey(args)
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
                (typeof client.typebots)[':typebotId']['results'][':resultId']['blocks'][':blockId'][':fileName']['$get']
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
          client.typebots[':typebotId'].results[':resultId'].blocks[':blockId'][':fileName'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetV1ThemeTemplatesKey(
  args: InferRequestType<typeof client.v1.themeTemplates.$get>,
) {
  return ['v1', '/v1/themeTemplates', args] as const
}

export function useGetV1ThemeTemplates<TError = unknown>(
  args: InferRequestType<typeof client.v1.themeTemplates.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.themeTemplates.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ThemeTemplatesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.themeTemplates.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.themeTemplates.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ThemeTemplates<TError = unknown>(
  args: InferRequestType<typeof client.v1.themeTemplates.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.themeTemplates.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ThemeTemplatesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.themeTemplates.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.themeTemplates.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutV1ThemeTemplatesThemeTemplateIdKey() {
  return ['v1', '/v1/themeTemplates/:themeTemplateId', 'PUT'] as const
}

export function usePutV1ThemeTemplatesThemeTemplateId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ThemeTemplatesThemeTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$put']> },
      ) => parseResponse(client.v1.themeTemplates[':themeTemplateId'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ThemeTemplatesThemeTemplateIdKey() {
  return ['v1', '/v1/themeTemplates/:themeTemplateId', 'DELETE'] as const
}

export function useDeleteV1ThemeTemplatesThemeTemplateId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$delete']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ThemeTemplatesThemeTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.v1.themeTemplates)[':themeTemplateId']['$delete']>
        },
      ) => parseResponse(client.v1.themeTemplates[':themeTemplateId'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdCollaboratorsKey(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>,
) {
  return ['v1', '/v1/typebots/:typebotId/collaborators', args] as const
}

export function useGetV1TypebotsTypebotIdCollaborators<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdCollaboratorsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.typebots[':typebotId'].collaborators.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdCollaborators<TError = unknown>(
  args: InferRequestType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdCollaboratorsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.typebots)[':typebotId']['collaborators']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1.typebots[':typebotId'].collaborators.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetV1CustomDomainsKey(
  args: InferRequestType<(typeof client.v1)['custom-domains']['$get']>,
) {
  return ['v1', '/v1/custom-domains', args] as const
}

export function useGetV1CustomDomains<TError = unknown>(
  args: InferRequestType<(typeof client.v1)['custom-domains']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['custom-domains']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomDomainsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['custom-domains']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1['custom-domains'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CustomDomains<TError = unknown>(
  args: InferRequestType<(typeof client.v1)['custom-domains']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['custom-domains']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomDomainsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['custom-domains']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1['custom-domains'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostV1CustomDomainsKey() {
  return ['v1', '/v1/custom-domains', 'POST'] as const
}

export function usePostV1CustomDomains<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['custom-domains']['$post']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1)['custom-domains']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomDomainsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.v1)['custom-domains']['$post']> },
      ) => parseResponse(client.v1['custom-domains'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteV1CustomDomainsNameKey() {
  return ['v1', '/v1/custom-domains/:name', 'DELETE'] as const
}

export function useDeleteV1CustomDomainsName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1)['custom-domains'][':name']['$delete']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1)['custom-domains'][':name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CustomDomainsNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.v1)['custom-domains'][':name']['$delete']> },
      ) => parseResponse(client.v1['custom-domains'][':name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetV1CustomDomainsNameVerifyKey(
  args: InferRequestType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>,
) {
  return ['v1', '/v1/custom-domains/:name/verify', args] as const
}

export function useGetV1CustomDomainsNameVerify<TError = unknown>(
  args: InferRequestType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomDomainsNameVerifyKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1['custom-domains'][':name'].verify.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CustomDomainsNameVerify<TError = unknown>(
  args: InferRequestType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomDomainsNameVerifyKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['custom-domains'][':name']['verify']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.v1['custom-domains'][':name'].verify.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetV1WhatsappPreviewWebhookKey(
  args: InferRequestType<typeof client.v1.whatsapp.preview.webhook.$get>,
) {
  return ['v1', '/v1/whatsapp/preview/webhook', args] as const
}

export function useGetV1WhatsappPreviewWebhook<TError = unknown>(
  args: InferRequestType<typeof client.v1.whatsapp.preview.webhook.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.$get>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WhatsappPreviewWebhookKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.whatsapp.preview.webhook.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WhatsappPreviewWebhook<TError = unknown>(
  args: InferRequestType<typeof client.v1.whatsapp.preview.webhook.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.$get>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WhatsappPreviewWebhookKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.whatsapp.preview.webhook.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostV1WhatsappPreviewWebhookKey() {
  return ['v1', '/v1/whatsapp/preview/webhook', 'POST'] as const
}

export function usePostV1WhatsappPreviewWebhook<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.v1.whatsapp.preview.webhook.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WhatsappPreviewWebhookKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.v1.whatsapp.preview.webhook.$post> },
      ) => parseResponse(client.v1.whatsapp.preview.webhook.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdWhatsappStartPreviewKey() {
  return ['v1', '/v1/typebots/:typebotId/whatsapp/start-preview', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdWhatsappStartPreview<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.v1.typebots)[':typebotId']['whatsapp']['start-preview']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdWhatsappStartPreviewKey()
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
            (typeof client.v1.typebots)[':typebotId']['whatsapp']['start-preview']['$post']
          >
        },
      ) =>
        parseResponse(
          client.v1.typebots[':typebotId'].whatsapp['start-preview'].$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetTypebotsTypebotIdWhatsappMediaMediaIdKey(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
  >,
) {
  return ['typebots', '/typebots/:typebotId/whatsapp/media/:mediaId', args] as const
}

export function useGetTypebotsTypebotIdWhatsappMediaMediaId<TError = unknown>(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdWhatsappMediaMediaIdKey(args)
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
                (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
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
          client.typebots[':typebotId'].whatsapp.media[':mediaId'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTypebotsTypebotIdWhatsappMediaMediaId<TError = unknown>(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdWhatsappMediaMediaIdKey(args)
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
                (typeof client.typebots)[':typebotId']['whatsapp']['media'][':mediaId']['$get']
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
          client.typebots[':typebotId'].whatsapp.media[':mediaId'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetTypebotsTypebotIdWhatsappMediaPreviewMediaIdKey(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
  >,
) {
  return ['typebots', '/typebots/:typebotId/whatsapp/media/preview/:mediaId', args] as const
}

export function useGetTypebotsTypebotIdWhatsappMediaPreviewMediaId<TError = unknown>(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdWhatsappMediaPreviewMediaIdKey(args)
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
                (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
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
          client.typebots[':typebotId'].whatsapp.media.preview[':mediaId'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTypebotsTypebotIdWhatsappMediaPreviewMediaId<TError = unknown>(
  args: InferRequestType<
    (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdWhatsappMediaPreviewMediaIdKey(args)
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
                (typeof client.typebots)[':typebotId']['whatsapp']['media']['preview'][':mediaId']['$get']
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
          client.typebots[':typebotId'].whatsapp.media.preview[':mediaId'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetV1FoldersFolderIdKey(
  args: InferRequestType<(typeof client.v1.folders)[':folderId']['$get']>,
) {
  return ['v1', '/v1/folders/:folderId', args] as const
}

export function useGetV1FoldersFolderId<TError = unknown>(
  args: InferRequestType<(typeof client.v1.folders)[':folderId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FoldersFolderIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.folders[':folderId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FoldersFolderId<TError = unknown>(
  args: InferRequestType<(typeof client.v1.folders)[':folderId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FoldersFolderIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.folders[':folderId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteV1FoldersFolderIdKey() {
  return ['v1', '/v1/folders/:folderId', 'DELETE'] as const
}

export function useDeleteV1FoldersFolderId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$delete']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.folders)[':folderId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.v1.folders)[':folderId']['$delete']> },
      ) => parseResponse(client.v1.folders[':folderId'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPatchV1FoldersFolderIdKey() {
  return ['v1', '/v1/folders/:folderId', 'PATCH'] as const
}

export function usePatchV1FoldersFolderId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.folders)[':folderId']['$patch']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.folders)[':folderId']['$patch']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1FoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.v1.folders)[':folderId']['$patch']> },
      ) => parseResponse(client.v1.folders[':folderId'].$patch(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetV1FoldersKey(args: InferRequestType<typeof client.v1.folders.$get>) {
  return ['v1', '/v1/folders', args] as const
}

export function useGetV1Folders<TError = unknown>(
  args: InferRequestType<typeof client.v1.folders.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.folders.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1FoldersKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.folders.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.folders.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Folders<TError = unknown>(
  args: InferRequestType<typeof client.v1.folders.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.folders.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1FoldersKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.folders.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.folders.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostV1FoldersKey() {
  return ['v1', '/v1/folders', 'POST'] as const
}

export function usePostV1Folders<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.folders.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.v1.folders.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FoldersKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.v1.folders.$post> }) =>
        parseResponse(client.v1.folders.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostEmailsUnsubscribeKey() {
  return ['emails', '/emails/unsubscribe', 'POST'] as const
}

export function usePostEmailsUnsubscribe<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.emails.unsubscribe.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.emails.unsubscribe.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailsUnsubscribeKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.emails.unsubscribe.$post> }) =>
        parseResponse(client.emails.unsubscribe.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostEmailsUnsubscribeResubscribeKey() {
  return ['emails', '/emails/unsubscribe/resubscribe', 'POST'] as const
}

export function usePostEmailsUnsubscribeResubscribe<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.emails.unsubscribe.resubscribe.$post>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.emails.unsubscribe.resubscribe.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailsUnsubscribeResubscribeKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.emails.unsubscribe.resubscribe.$post> },
      ) => parseResponse(client.emails.unsubscribe.resubscribe.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPatchV1UsersMeKey() {
  return ['v1', '/v1/users/me', 'PATCH'] as const
}

export function usePatchV1UsersMe<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.me.$patch>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.v1.users.me.$patch>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1UsersMeKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.v1.users.me.$patch> }) =>
        parseResponse(client.v1.users.me.$patch(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetV1UsersMeApiTokensKey() {
  return ['v1', '/v1/users/me/api-tokens'] as const
}

export function useGetV1UsersMeApiTokens<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['$get']>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UsersMeApiTokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.users.me['api-tokens'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersMeApiTokens<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['$get']>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UsersMeApiTokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.users.me['api-tokens'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostV1UsersMeApiTokensKey() {
  return ['v1', '/v1/users/me/api-tokens', 'POST'] as const
}

export function usePostV1UsersMeApiTokens<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.users.me)['api-tokens']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersMeApiTokensKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.v1.users.me)['api-tokens']['$post']> },
      ) => parseResponse(client.v1.users.me['api-tokens'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteV1UsersMeApiTokensTokenIdKey() {
  return ['v1', '/v1/users/me/api-tokens/:tokenId', 'DELETE'] as const
}

export function useDeleteV1UsersMeApiTokensTokenId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens'][':tokenId']['$delete']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.users.me)['api-tokens'][':tokenId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UsersMeApiTokensTokenIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.v1.users.me)['api-tokens'][':tokenId']['$delete']>
        },
      ) => parseResponse(client.v1.users.me['api-tokens'][':tokenId'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostMockFailKey() {
  return ['mock', '/mock/fail', 'POST'] as const
}

export function usePostMockFail<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.mock.fail.$post>>>>>,
    TError,
    Key,
    undefined
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMockFailKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async () => parseResponse(client.mock.fail.$post(undefined, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostMockMirrorBodyKey() {
  return ['mock', '/mock/mirror-body', 'POST'] as const
}

export function usePostMockMirrorBody<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.mock)['mirror-body']['$post']>>>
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
  const swrKey = customKey ?? getPostMockMirrorBodyKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async () => parseResponse(client.mock['mirror-body'].$post(undefined, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetS3PrivateRestKey(
  args: InferRequestType<(typeof client.s3.private)[':rest']['$get']>,
) {
  return ['s3', '/s3/private/:rest', args] as const
}

export function useGetS3PrivateRest<TError = unknown>(
  args: InferRequestType<(typeof client.s3.private)[':rest']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.s3.private)[':rest']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetS3PrivateRestKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.s3.private)[':rest']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.s3.private[':rest'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetS3PrivateRest<TError = unknown>(
  args: InferRequestType<(typeof client.s3.private)[':rest']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.s3.private)[':rest']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetS3PrivateRestKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.s3.private)[':rest']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.s3.private[':rest'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostV3GenerateUploadUrlKey() {
  return ['v3', '/v3/generate-upload-url', 'POST'] as const
}

export function usePostV3GenerateUploadUrl<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v3)['generate-upload-url']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v3)['generate-upload-url']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3GenerateUploadUrlKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.v3)['generate-upload-url']['$post']> },
      ) => parseResponse(client.v3['generate-upload-url'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetCredentialsGoogleSheetsConsentUrlKey(
  args: InferRequestType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>,
) {
  return ['credentials', '/credentials/google-sheets/consent-url', args] as const
}

export function useGetCredentialsGoogleSheetsConsentUrl<TError = unknown>(
  args: InferRequestType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialsGoogleSheetsConsentUrlKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.credentials['google-sheets']['consent-url'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCredentialsGoogleSheetsConsentUrl<TError = unknown>(
  args: InferRequestType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialsGoogleSheetsConsentUrlKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.credentials['google-sheets']['consent-url'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetCredentialsGoogleSheetsCallbackKey(
  args: InferRequestType<(typeof client.credentials)['google-sheets']['callback']['$get']>,
) {
  return ['credentials', '/credentials/google-sheets/callback', args] as const
}

export function useGetCredentialsGoogleSheetsCallback<TError = unknown>(
  args: InferRequestType<(typeof client.credentials)['google-sheets']['callback']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialsGoogleSheetsCallbackKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.credentials['google-sheets'].callback.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCredentialsGoogleSheetsCallback<TError = unknown>(
  args: InferRequestType<(typeof client.credentials)['google-sheets']['callback']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialsGoogleSheetsCallbackKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.credentials['google-sheets'].callback.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostResendWebhookKey() {
  return ['resend', '/resend/webhook', 'POST'] as const
}

export function usePostResendWebhook<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.resend.webhook.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.resend.webhook.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResendWebhookKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.resend.webhook.$post> }) =>
        parseResponse(client.resend.webhook.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostV1SessionsSessionIdContinueChatKey() {
  return ['v1', '/v1/sessions/:sessionId/continueChat', 'POST'] as const
}

export function usePostV1SessionsSessionIdContinueChat<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.sessions)[':sessionId']['continueChat']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.v1.sessions)[':sessionId']['continueChat']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SessionsSessionIdContinueChatKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.v1.sessions)[':sessionId']['continueChat']['$post']>
        },
      ) => parseResponse(client.v1.sessions[':sessionId'].continueChat.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdPreviewStartChatKey() {
  return ['v1', '/v1/typebots/:typebotId/preview/startChat', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdPreviewStartChat<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.v1.typebots)[':typebotId']['preview']['startChat']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdPreviewStartChatKey()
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
            (typeof client.v1.typebots)[':typebotId']['preview']['startChat']['$post']
          >
        },
      ) =>
        parseResponse(client.v1.typebots[':typebotId'].preview.startChat.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostV1TemplatesTemplateSlugPreviewStartChatKey() {
  return ['v1', '/v1/templates/:templateSlug/preview/startChat', 'POST'] as const
}

export function usePostV1TemplatesTemplateSlugPreviewStartChat<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.v1.templates)[':templateSlug']['preview']['startChat']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TemplatesTemplateSlugPreviewStartChatKey()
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
            (typeof client.v1.templates)[':templateSlug']['preview']['startChat']['$post']
          >
        },
      ) =>
        parseResponse(
          client.v1.templates[':templateSlug'].preview.startChat.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetBlockTypeOauthAuthorizeKey(
  args: InferRequestType<(typeof client)[':blockType']['oauth']['authorize']['$get']>,
) {
  return [':blockType', '/:blockType/oauth/authorize', args] as const
}

export function useGetBlockTypeOauthAuthorize<TError = unknown>(
  args: InferRequestType<(typeof client)[':blockType']['oauth']['authorize']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)[':blockType']['oauth']['authorize']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockTypeOauthAuthorizeKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)[':blockType']['oauth']['authorize']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client[':blockType'].oauth.authorize.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlockTypeOauthAuthorize<TError = unknown>(
  args: InferRequestType<(typeof client)[':blockType']['oauth']['authorize']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)[':blockType']['oauth']['authorize']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockTypeOauthAuthorizeKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)[':blockType']['oauth']['authorize']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client[':blockType'].oauth.authorize.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostStripeWebhookKey() {
  return ['stripe', '/stripe/webhook', 'POST'] as const
}

export function usePostStripeWebhook<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.stripe.webhook.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.stripe.webhook.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStripeWebhookKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.stripe.webhook.$post> }) =>
        parseResponse(client.stripe.webhook.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetV1BillingUsageKey(
  args: InferRequestType<typeof client.v1.billing.usage.$get>,
) {
  return ['v1', '/v1/billing/usage', args] as const
}

export function useGetV1BillingUsage<TError = unknown>(
  args: InferRequestType<typeof client.v1.billing.usage.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.usage.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1BillingUsageKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.usage.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.billing.usage.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BillingUsage<TError = unknown>(
  args: InferRequestType<typeof client.v1.billing.usage.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.usage.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1BillingUsageKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.usage.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.billing.usage.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetV1BillingInvoicesKey(
  args: InferRequestType<typeof client.v1.billing.invoices.$get>,
) {
  return ['v1', '/v1/billing/invoices', args] as const
}

export function useGetV1BillingInvoices<TError = unknown>(
  args: InferRequestType<typeof client.v1.billing.invoices.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.invoices.$get>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingInvoicesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.invoices.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.billing.invoices.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BillingInvoices<TError = unknown>(
  args: InferRequestType<typeof client.v1.billing.invoices.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.invoices.$get>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingInvoicesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.v1.billing.invoices.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v1.billing.invoices.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}
