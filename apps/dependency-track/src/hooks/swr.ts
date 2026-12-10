import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getComponentsKey() {
  return ['components'] as const
}

export function getExtensionPointsKey() {
  return ['extension-points'] as const
}

export function getInternalKey() {
  return ['internal'] as const
}

export function getKevDataSourcesKey() {
  return ['kev-data-sources'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getSecretsKey() {
  return ['secrets'] as const
}

export function getServiceAccountsKey() {
  return ['service-accounts'] as const
}

export function getVulnDataSourcesKey() {
  return ['vuln-data-sources'] as const
}

export function getVulnPoliciesKey() {
  return ['vuln-policies'] as const
}

export function getVulnPolicyBundlesKey() {
  return ['vuln-policy-bundles'] as const
}

export function getVulnsKey() {
  return ['vulns'] as const
}

export function getWorkloadIdentityProvidersKey() {
  return ['workload-identity-providers'] as const
}

export function getGetComponentsKey(args: InferRequestType<typeof client.components.$get>) {
  return ['components', '/components', args] as const
}

export function useGetComponents<TError = unknown>(
  args: InferRequestType<typeof client.components.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetComponentsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.components.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetComponents<TError = unknown>(
  args: InferRequestType<typeof client.components.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetComponentsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.components.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostComponentsKey() {
  return ['components', '/components', 'POST'] as const
}

export function usePostComponents<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.components.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostComponentsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.components.$post> }) =>
        parseResponse(client.components.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetExtensionPointsKey() {
  return ['extension-points', '/extension-points'] as const
}

export function useGetExtensionPoints<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetExtensionPointsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['extension-points'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtensionPoints<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetExtensionPointsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['extension-points'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetExtensionPointsExtensionPointNameExtensionsKey(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
  >,
) {
  return ['extension-points', '/extension-points/:extension_point_name/extensions', args] as const
}

export function useGetExtensionPointsExtensionPointNameExtensions<TError = unknown>(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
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
        ? getGetExtensionPointsExtensionPointNameExtensionsKey(args)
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
                (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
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
          client['extension-points'][':extension_point_name'].extensions.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtensionPointsExtensionPointNameExtensions<TError = unknown>(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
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
        ? getGetExtensionPointsExtensionPointNameExtensionsKey(args)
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
                (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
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
          client['extension-points'][':extension_point_name'].extensions.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetExtensionPointsExtensionPointNameExtensionsExtensionNameConfigKey(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
  >,
) {
  return [
    'extension-points',
    '/extension-points/:extension_point_name/extensions/:extension_name/config',
    args,
  ] as const
}

export function useGetExtensionPointsExtensionPointNameExtensionsExtensionNameConfig<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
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
        ? getGetExtensionPointsExtensionPointNameExtensionsExtensionNameConfigKey(args)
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
                (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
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
          client['extension-points'][':extension_point_name'].extensions[
            ':extension_name'
          ].config.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtensionPointsExtensionPointNameExtensionsExtensionNameConfig<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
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
        ? getGetExtensionPointsExtensionPointNameExtensionsExtensionNameConfigKey(args)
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
                (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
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
          client['extension-points'][':extension_point_name'].extensions[
            ':extension_name'
          ].config.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutExtensionPointsExtensionPointNameExtensionsExtensionNameConfigKey() {
  return [
    'extension-points',
    '/extension-points/:extension_point_name/extensions/:extension_name/config',
    'PUT',
  ] as const
}

export function usePutExtensionPointsExtensionPointNameExtensionsExtensionNameConfig<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$put']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutExtensionPointsExtensionPointNameExtensionsExtensionNameConfigKey()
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
            (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$put']
          >
        },
      ) =>
        parseResponse(
          client['extension-points'][':extension_point_name'].extensions[
            ':extension_name'
          ].config.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaKey(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
  >,
) {
  return [
    'extension-points',
    '/extension-points/:extension_point_name/extensions/:extension_name/config-schema',
    args,
  ] as const
}

export function useGetExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchema<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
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
        ? getGetExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaKey(args)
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
                (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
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
          client['extension-points'][':extension_point_name'].extensions[':extension_name'][
            'config-schema'
          ].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchema<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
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
        ? getGetExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaKey(args)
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
                (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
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
          client['extension-points'][':extension_point_name'].extensions[':extension_name'][
            'config-schema'
          ].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostExtensionPointsExtensionPointNameExtensionsExtensionNameTestKey() {
  return [
    'extension-points',
    '/extension-points/:extension_point_name/extensions/:extension_name/test',
    'POST',
  ] as const
}

export function usePostExtensionPointsExtensionPointNameExtensionsExtensionNameTest<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['test']['$post']
            >
          >
        >
      >
    >,
    TError,
    Key,
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['test']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostExtensionPointsExtensionPointNameExtensionsExtensionNameTestKey()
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
            (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['test']['$post']
          >
        },
      ) =>
        parseResponse(
          client['extension-points'][':extension_point_name'].extensions[
            ':extension_name'
          ].test.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostKevDataSourcesNameMirrorRunsKey() {
  return ['kev-data-sources', '/kev-data-sources/:name/mirror-runs', 'POST'] as const
}

export function usePostKevDataSourcesNameMirrorRuns<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKevDataSourcesNameMirrorRunsKey()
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
            (typeof client)['kev-data-sources'][':name']['mirror-runs']['$post']
          >
        },
      ) =>
        parseResponse(client['kev-data-sources'][':name']['mirror-runs'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetKevDataSourcesNameMirrorRunsLatestKey(
  args: InferRequestType<
    (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
) {
  return ['kev-data-sources', '/kev-data-sources/:name/mirror-runs/latest', args] as const
}

export function useGetKevDataSourcesNameMirrorRunsLatest<TError = unknown>(
  args: InferRequestType<
    (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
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
        ? getGetKevDataSourcesNameMirrorRunsLatestKey(args)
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
                (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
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
          client['kev-data-sources'][':name']['mirror-runs'].latest.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKevDataSourcesNameMirrorRunsLatest<TError = unknown>(
  args: InferRequestType<
    (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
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
        ? getGetKevDataSourcesNameMirrorRunsLatestKey(args)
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
                (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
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
          client['kev-data-sources'][':name']['mirror-runs'].latest.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostOauthTokenKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function usePostOauthToken<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.oauth.token.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.oauth.token.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthTokenKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.oauth.token.$post> }) =>
        parseResponse(client.oauth.token.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetProjectsKey(args: InferRequestType<typeof client.projects.$get>) {
  return ['projects', '/projects', args] as const
}

export function useGetProjects<TError = unknown>(
  args: InferRequestType<typeof client.projects.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProjectsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.projects.$get(args, clientOptions)), restSwrOptions),
  }
}

export function useImmutableGetProjects<TError = unknown>(
  args: InferRequestType<typeof client.projects.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProjectsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.projects.$get(args, clientOptions)), restSwrOptions),
  }
}

export function getPostProjectsUuidCloneKey() {
  return ['projects', '/projects/:uuid/clone', 'POST'] as const
}

export function usePostProjectsUuidClone<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.projects)[':uuid']['clone']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.projects)[':uuid']['clone']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsUuidCloneKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.projects)[':uuid']['clone']['$post']> },
      ) => parseResponse(client.projects[':uuid'].clone.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetProjectsUuidComponentsKey(
  args: InferRequestType<(typeof client.projects)[':uuid']['components']['$get']>,
) {
  return ['projects', '/projects/:uuid/components', args] as const
}

export function useGetProjectsUuidComponents<TError = unknown>(
  args: InferRequestType<(typeof client.projects)[':uuid']['components']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.projects)[':uuid']['components']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsUuidComponentsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.projects)[':uuid']['components']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.projects[':uuid'].components.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsUuidComponents<TError = unknown>(
  args: InferRequestType<(typeof client.projects)[':uuid']['components']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.projects)[':uuid']['components']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsUuidComponentsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.projects)[':uuid']['components']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.projects[':uuid'].components.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetProjectsUuidDependencyGraphKey(
  args: InferRequestType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>,
) {
  return ['projects', '/projects/:uuid/dependency-graph', args] as const
}

export function useGetProjectsUuidDependencyGraph<TError = unknown>(
  args: InferRequestType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsUuidDependencyGraphKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.projects[':uuid']['dependency-graph'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsUuidDependencyGraph<TError = unknown>(
  args: InferRequestType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsUuidDependencyGraphKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.projects[':uuid']['dependency-graph'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetSecretsKey(args: InferRequestType<typeof client.secrets.$get>) {
  return ['secrets', '/secrets', args] as const
}

export function useGetSecrets<TError = unknown>(
  args: InferRequestType<typeof client.secrets.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSecretsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.secrets.$get(args, clientOptions)), restSwrOptions),
  }
}

export function useImmutableGetSecrets<TError = unknown>(
  args: InferRequestType<typeof client.secrets.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSecretsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.secrets.$get(args, clientOptions)), restSwrOptions),
  }
}

export function getPostSecretsKey() {
  return ['secrets', '/secrets', 'POST'] as const
}

export function usePostSecrets<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.secrets.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSecretsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.secrets.$post> }) =>
        parseResponse(client.secrets.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetSecretsNameKey(
  args: InferRequestType<(typeof client.secrets)[':name']['$get']>,
) {
  return ['secrets', '/secrets/:name', args] as const
}

export function useGetSecretsName<TError = unknown>(
  args: InferRequestType<(typeof client.secrets)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSecretsNameKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.secrets[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecretsName<TError = unknown>(
  args: InferRequestType<(typeof client.secrets)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSecretsNameKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.secrets[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteSecretsNameKey() {
  return ['secrets', '/secrets/:name', 'DELETE'] as const
}

export function useDeleteSecretsName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$delete']>>>
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.secrets)[':name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSecretsNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.secrets)[':name']['$delete']> },
      ) => parseResponse(client.secrets[':name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPatchSecretsNameKey() {
  return ['secrets', '/secrets/:name', 'PATCH'] as const
}

export function usePatchSecretsName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$patch']>>>
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.secrets)[':name']['$patch']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSecretsNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.secrets)[':name']['$patch']> },
      ) => parseResponse(client.secrets[':name'].$patch(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetServiceAccountsKey(
  args: InferRequestType<(typeof client)['service-accounts']['$get']>,
) {
  return ['service-accounts', '/service-accounts', args] as const
}

export function useGetServiceAccounts<TError = unknown>(
  args: InferRequestType<(typeof client)['service-accounts']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceAccountsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['service-accounts'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServiceAccounts<TError = unknown>(
  args: InferRequestType<(typeof client)['service-accounts']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceAccountsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['service-accounts'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostServiceAccountsKey() {
  return ['service-accounts', '/service-accounts', 'POST'] as const
}

export function usePostServiceAccounts<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$post']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client)['service-accounts']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServiceAccountsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client)['service-accounts']['$post']> },
      ) => parseResponse(client['service-accounts'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetServiceAccountsNameKey(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['$get']>,
) {
  return ['service-accounts', '/service-accounts/:name', args] as const
}

export function useGetServiceAccountsName<TError = unknown>(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceAccountsNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['service-accounts'][':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServiceAccountsName<TError = unknown>(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceAccountsNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['service-accounts'][':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteServiceAccountsNameKey() {
  return ['service-accounts', '/service-accounts/:name', 'DELETE'] as const
}

export function useDeleteServiceAccountsName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client)['service-accounts'][':name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteServiceAccountsNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client)['service-accounts'][':name']['$delete']> },
      ) => parseResponse(client['service-accounts'][':name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPatchServiceAccountsNameKey() {
  return ['service-accounts', '/service-accounts/:name', 'PATCH'] as const
}

export function usePatchServiceAccountsName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$patch']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client)['service-accounts'][':name']['$patch']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchServiceAccountsNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client)['service-accounts'][':name']['$patch']> },
      ) => parseResponse(client['service-accounts'][':name'].$patch(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetServiceAccountsNameApiKeysKey(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>,
) {
  return ['service-accounts', '/service-accounts/:name/api-keys', args] as const
}

export function useGetServiceAccountsNameApiKeys<TError = unknown>(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceAccountsNameApiKeysKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client['service-accounts'][':name']['api-keys'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServiceAccountsNameApiKeys<TError = unknown>(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceAccountsNameApiKeysKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client['service-accounts'][':name']['api-keys'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostServiceAccountsNameApiKeysKey() {
  return ['service-accounts', '/service-accounts/:name/api-keys', 'POST'] as const
}

export function usePostServiceAccountsNameApiKeys<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServiceAccountsNameApiKeysKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$post']>
        },
      ) => parseResponse(client['service-accounts'][':name']['api-keys'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteServiceAccountsNameApiKeysPublicIdKey() {
  return ['service-accounts', '/service-accounts/:name/api-keys/:public_id', 'DELETE'] as const
}

export function useDeleteServiceAccountsNameApiKeysPublicId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['service-accounts'][':name']['api-keys'][':public_id']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<
      (typeof client)['service-accounts'][':name']['api-keys'][':public_id']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteServiceAccountsNameApiKeysPublicIdKey()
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
            (typeof client)['service-accounts'][':name']['api-keys'][':public_id']['$delete']
          >
        },
      ) =>
        parseResponse(
          client['service-accounts'][':name']['api-keys'][':public_id'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetServiceAccountsNameWorkloadIdentityBindingsKey(
  args: InferRequestType<
    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
  >,
) {
  return ['service-accounts', '/service-accounts/:name/workload-identity-bindings', args] as const
}

export function useGetServiceAccountsNameWorkloadIdentityBindings<TError = unknown>(
  args: InferRequestType<
    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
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
        ? getGetServiceAccountsNameWorkloadIdentityBindingsKey(args)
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
                (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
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
          client['service-accounts'][':name']['workload-identity-bindings'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServiceAccountsNameWorkloadIdentityBindings<TError = unknown>(
  args: InferRequestType<
    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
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
        ? getGetServiceAccountsNameWorkloadIdentityBindingsKey(args)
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
                (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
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
          client['service-accounts'][':name']['workload-identity-bindings'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostServiceAccountsNameWorkloadIdentityBindingsKey() {
  return ['service-accounts', '/service-accounts/:name/workload-identity-bindings', 'POST'] as const
}

export function usePostServiceAccountsNameWorkloadIdentityBindings<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$post']
            >
          >
        >
      >
    >,
    TError,
    Key,
    InferRequestType<
      (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServiceAccountsNameWorkloadIdentityBindingsKey()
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
            (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$post']
          >
        },
      ) =>
        parseResponse(
          client['service-accounts'][':name']['workload-identity-bindings'].$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteServiceAccountsNameWorkloadIdentityBindingsBindingIdKey() {
  return [
    'service-accounts',
    '/service-accounts/:name/workload-identity-bindings/:binding_id',
    'DELETE',
  ] as const
}

export function useDeleteServiceAccountsNameWorkloadIdentityBindingsBindingId<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['service-accounts'][':name']['workload-identity-bindings'][':binding_id']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<
      (typeof client)['service-accounts'][':name']['workload-identity-bindings'][':binding_id']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteServiceAccountsNameWorkloadIdentityBindingsBindingIdKey()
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
            (typeof client)['service-accounts'][':name']['workload-identity-bindings'][':binding_id']['$delete']
          >
        },
      ) =>
        parseResponse(
          client['service-accounts'][':name']['workload-identity-bindings'][':binding_id'].$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetWorkloadIdentityProvidersKey(
  args: InferRequestType<(typeof client)['workload-identity-providers']['$get']>,
) {
  return ['workload-identity-providers', '/workload-identity-providers', args] as const
}

export function useGetWorkloadIdentityProviders<TError = unknown>(
  args: InferRequestType<(typeof client)['workload-identity-providers']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadIdentityProvidersKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['workload-identity-providers'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkloadIdentityProviders<TError = unknown>(
  args: InferRequestType<(typeof client)['workload-identity-providers']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadIdentityProvidersKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['workload-identity-providers'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostWorkloadIdentityProvidersKey() {
  return ['workload-identity-providers', '/workload-identity-providers', 'POST'] as const
}

export function usePostWorkloadIdentityProviders<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['workload-identity-providers']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client)['workload-identity-providers']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkloadIdentityProvidersKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client)['workload-identity-providers']['$post']> },
      ) => parseResponse(client['workload-identity-providers'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetWorkloadIdentityProvidersNameKey(
  args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$get']>,
) {
  return ['workload-identity-providers', '/workload-identity-providers/:name', args] as const
}

export function useGetWorkloadIdentityProvidersName<TError = unknown>(
  args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadIdentityProvidersNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client['workload-identity-providers'][':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkloadIdentityProvidersName<TError = unknown>(
  args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkloadIdentityProvidersNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client['workload-identity-providers'][':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteWorkloadIdentityProvidersNameKey() {
  return ['workload-identity-providers', '/workload-identity-providers/:name', 'DELETE'] as const
}

export function useDeleteWorkloadIdentityProvidersName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client)['workload-identity-providers'][':name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWorkloadIdentityProvidersNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$delete']>
        },
      ) =>
        parseResponse(client['workload-identity-providers'][':name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPatchWorkloadIdentityProvidersNameKey() {
  return ['workload-identity-providers', '/workload-identity-providers/:name', 'PATCH'] as const
}

export function usePatchWorkloadIdentityProvidersName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$patch']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client)['workload-identity-providers'][':name']['$patch']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWorkloadIdentityProvidersNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$patch']>
        },
      ) => parseResponse(client['workload-identity-providers'][':name'].$patch(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetVulnPoliciesKey(
  args: InferRequestType<(typeof client)['vuln-policies']['$get']>,
) {
  return ['vuln-policies', '/vuln-policies', args] as const
}

export function useGetVulnPolicies<TError = unknown>(
  args: InferRequestType<(typeof client)['vuln-policies']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVulnPoliciesKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['vuln-policies'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVulnPolicies<TError = unknown>(
  args: InferRequestType<(typeof client)['vuln-policies']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVulnPoliciesKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['vuln-policies'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostVulnPoliciesKey() {
  return ['vuln-policies', '/vuln-policies', 'POST'] as const
}

export function usePostVulnPolicies<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$post']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client)['vuln-policies']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVulnPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client)['vuln-policies']['$post']> },
      ) => parseResponse(client['vuln-policies'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetVulnPoliciesUuidKey(
  args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$get']>,
) {
  return ['vuln-policies', '/vuln-policies/:uuid', args] as const
}

export function useGetVulnPoliciesUuid<TError = unknown>(
  args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVulnPoliciesUuidKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['vuln-policies'][':uuid'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVulnPoliciesUuid<TError = unknown>(
  args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVulnPoliciesUuidKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['vuln-policies'][':uuid'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutVulnPoliciesUuidKey() {
  return ['vuln-policies', '/vuln-policies/:uuid', 'PUT'] as const
}

export function usePutVulnPoliciesUuid<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client)['vuln-policies'][':uuid']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVulnPoliciesUuidKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$put']> },
      ) => parseResponse(client['vuln-policies'][':uuid'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteVulnPoliciesUuidKey() {
  return ['vuln-policies', '/vuln-policies/:uuid', 'DELETE'] as const
}

export function useDeleteVulnPoliciesUuid<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client)['vuln-policies'][':uuid']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVulnPoliciesUuidKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$delete']> },
      ) => parseResponse(client['vuln-policies'][':uuid'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetVulnPolicyBundlesKey() {
  return ['vuln-policy-bundles', '/vuln-policy-bundles'] as const
}

export function useGetVulnPolicyBundles<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVulnPolicyBundlesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['vuln-policy-bundles'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVulnPolicyBundles<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVulnPolicyBundlesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client['vuln-policy-bundles'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteVulnPolicyBundlesUuidKey() {
  return ['vuln-policy-bundles', '/vuln-policy-bundles/:uuid', 'DELETE'] as const
}

export function useDeleteVulnPolicyBundlesUuid<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['vuln-policy-bundles'][':uuid']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVulnPolicyBundlesUuidKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['$delete']> },
      ) => parseResponse(client['vuln-policy-bundles'][':uuid'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostVulnPolicyBundlesUuidSyncRunsKey() {
  return ['vuln-policy-bundles', '/vuln-policy-bundles/:uuid/sync-runs', 'POST'] as const
}

export function usePostVulnPolicyBundlesUuidSyncRuns<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVulnPolicyBundlesUuidSyncRunsKey()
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
            (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['$post']
          >
        },
      ) =>
        parseResponse(
          client['vuln-policy-bundles'][':uuid']['sync-runs'].$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetVulnPolicyBundlesUuidSyncRunsLatestKey(
  args: InferRequestType<
    (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
  >,
) {
  return ['vuln-policy-bundles', '/vuln-policy-bundles/:uuid/sync-runs/latest', args] as const
}

export function useGetVulnPolicyBundlesUuidSyncRunsLatest<TError = unknown>(
  args: InferRequestType<
    (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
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
        ? getGetVulnPolicyBundlesUuidSyncRunsLatestKey(args)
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
                (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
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
          client['vuln-policy-bundles'][':uuid']['sync-runs'].latest.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVulnPolicyBundlesUuidSyncRunsLatest<TError = unknown>(
  args: InferRequestType<
    (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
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
        ? getGetVulnPolicyBundlesUuidSyncRunsLatestKey(args)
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
                (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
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
          client['vuln-policy-bundles'][':uuid']['sync-runs'].latest.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostVulnDataSourcesNameMirrorRunsKey() {
  return ['vuln-data-sources', '/vuln-data-sources/:name/mirror-runs', 'POST'] as const
}

export function usePostVulnDataSourcesNameMirrorRuns<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVulnDataSourcesNameMirrorRunsKey()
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
            (typeof client)['vuln-data-sources'][':name']['mirror-runs']['$post']
          >
        },
      ) =>
        parseResponse(
          client['vuln-data-sources'][':name']['mirror-runs'].$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetVulnDataSourcesNameMirrorRunsLatestKey(
  args: InferRequestType<
    (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
) {
  return ['vuln-data-sources', '/vuln-data-sources/:name/mirror-runs/latest', args] as const
}

export function useGetVulnDataSourcesNameMirrorRunsLatest<TError = unknown>(
  args: InferRequestType<
    (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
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
        ? getGetVulnDataSourcesNameMirrorRunsLatestKey(args)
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
                (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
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
          client['vuln-data-sources'][':name']['mirror-runs'].latest.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVulnDataSourcesNameMirrorRunsLatest<TError = unknown>(
  args: InferRequestType<
    (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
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
        ? getGetVulnDataSourcesNameMirrorRunsLatestKey(args)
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
                (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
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
          client['vuln-data-sources'][':name']['mirror-runs'].latest.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetVulnsSourceVulnIdKevAssertionsKey(
  args: InferRequestType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>,
) {
  return ['vulns', '/vulns/:source/:vuln_id/kev-assertions', args] as const
}

export function useGetVulnsSourceVulnIdKevAssertions<TError = unknown>(
  args: InferRequestType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>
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
        ? getGetVulnsSourceVulnIdKevAssertionsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.vulns[':source'][':vuln_id']['kev-assertions'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVulnsSourceVulnIdKevAssertions<TError = unknown>(
  args: InferRequestType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>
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
        ? getGetVulnsSourceVulnIdKevAssertionsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.vulns[':source'][':vuln_id']['kev-assertions'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetInternalSystemCapabilitiesKey() {
  return ['internal', '/internal/system-capabilities'] as const
}

export function useGetInternalSystemCapabilities<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.internal)['system-capabilities']['$get']>>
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
        ? getGetInternalSystemCapabilitiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['system-capabilities']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.internal['system-capabilities'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternalSystemCapabilities<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.internal)['system-capabilities']['$get']>>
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
        ? getGetInternalSystemCapabilitiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['system-capabilities']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.internal['system-capabilities'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetInternalSystemCapabilitiesPublicKey() {
  return ['internal', '/internal/system-capabilities/public'] as const
}

export function useGetInternalSystemCapabilitiesPublic<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.internal)['system-capabilities']['public']['$get']>>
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
        ? getGetInternalSystemCapabilitiesPublicKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['system-capabilities']['public']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.internal['system-capabilities'].public.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternalSystemCapabilitiesPublic<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.internal)['system-capabilities']['public']['$get']>>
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
        ? getGetInternalSystemCapabilitiesPublicKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['system-capabilities']['public']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.internal['system-capabilities'].public.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetInternalTaskQueuesTypeKey(
  args: InferRequestType<(typeof client.internal)['task-queues'][':type']['$get']>,
) {
  return ['internal', '/internal/task-queues/:type', args] as const
}

export function useGetInternalTaskQueuesType<TError = unknown>(
  args: InferRequestType<(typeof client.internal)['task-queues'][':type']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['task-queues'][':type']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalTaskQueuesTypeKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['task-queues'][':type']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.internal['task-queues'][':type'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternalTaskQueuesType<TError = unknown>(
  args: InferRequestType<(typeof client.internal)['task-queues'][':type']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['task-queues'][':type']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalTaskQueuesTypeKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['task-queues'][':type']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.internal['task-queues'][':type'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPatchInternalTaskQueuesTypeNameKey() {
  return ['internal', '/internal/task-queues/:type/:name', 'PATCH'] as const
}

export function usePatchInternalTaskQueuesTypeName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['task-queues'][':type'][':name']['$patch']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.internal)['task-queues'][':type'][':name']['$patch']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchInternalTaskQueuesTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.internal)['task-queues'][':type'][':name']['$patch']>
        },
      ) =>
        parseResponse(client.internal['task-queues'][':type'][':name'].$patch(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetInternalWorkflowInstancesIdKey(
  args: InferRequestType<(typeof client.internal)['workflow-instances'][':id']['$get']>,
) {
  return ['internal', '/internal/workflow-instances/:id', args] as const
}

export function useGetInternalWorkflowInstancesId<TError = unknown>(
  args: InferRequestType<(typeof client.internal)['workflow-instances'][':id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-instances'][':id']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalWorkflowInstancesIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-instances'][':id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.internal['workflow-instances'][':id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternalWorkflowInstancesId<TError = unknown>(
  args: InferRequestType<(typeof client.internal)['workflow-instances'][':id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-instances'][':id']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalWorkflowInstancesIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-instances'][':id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.internal['workflow-instances'][':id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetInternalWorkflowRunsKey(
  args: InferRequestType<(typeof client.internal)['workflow-runs']['$get']>,
) {
  return ['internal', '/internal/workflow-runs', args] as const
}

export function useGetInternalWorkflowRuns<TError = unknown>(
  args: InferRequestType<(typeof client.internal)['workflow-runs']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalWorkflowRunsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.internal['workflow-runs'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternalWorkflowRuns<TError = unknown>(
  args: InferRequestType<(typeof client.internal)['workflow-runs']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalWorkflowRunsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.internal['workflow-runs'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetInternalWorkflowRunsIdKey(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['$get']>,
) {
  return ['internal', '/internal/workflow-runs/:id', args] as const
}

export function useGetInternalWorkflowRunsId<TError = unknown>(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalWorkflowRunsIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.internal['workflow-runs'][':id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternalWorkflowRunsId<TError = unknown>(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalWorkflowRunsIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.internal['workflow-runs'][':id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetInternalWorkflowRunsIdEventsKey(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>,
) {
  return ['internal', '/internal/workflow-runs/:id/events', args] as const
}

export function useGetInternalWorkflowRunsIdEvents<TError = unknown>(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalWorkflowRunsIdEventsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.internal['workflow-runs'][':id'].events.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternalWorkflowRunsIdEvents<TError = unknown>(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>>
          >
        >
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalWorkflowRunsIdEventsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.internal['workflow-runs'][':id'].events.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}
