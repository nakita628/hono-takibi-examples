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

export function getComponentsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.components.$get>>,
) {
  return ['components', '/components', toValue(args)] as const
}

export function getComponentsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.components.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getComponentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.components.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useComponents<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.components.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>
          >,
          ReturnType<typeof getComponentsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getComponentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getComponentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.components.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostComponentsMutationKey() {
  return ['components', '/components', 'POST'] as const
}

export function getPostComponentsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$post>>>>>,
    TError,
    InferRequestType<typeof client.components.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostComponentsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.components.$post>) {
      return parseResponse(client.components.$post(args, options))
    },
  })
}

export function usePostComponents<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.components.$post>,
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
  const mutationDefaults = getPostComponentsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExtensionPointsQueryKey() {
  return ['extension-points', '/extension-points'] as const
}

export function getExtensionPointsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getExtensionPointsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['extension-points'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useExtensionPoints<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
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
              typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
            >
          >,
          ReturnType<typeof getExtensionPointsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getExtensionPointsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getExtensionPointsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client['extension-points'].$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getExtensionPointsExtensionPointNameExtensionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
    >
  >,
) {
  return [
    'extension-points',
    '/extension-points/:extension_point_name/extensions',
    toValue(args),
  ] as const
}

export function getExtensionPointsExtensionPointNameExtensionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getExtensionPointsExtensionPointNameExtensionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['extension-points'][':extension_point_name'].extensions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useExtensionPointsExtensionPointNameExtensions<
  TData = Awaited<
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
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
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
                    (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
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
                    (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getExtensionPointsExtensionPointNameExtensionsQueryKey>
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
              (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getExtensionPointsExtensionPointNameExtensionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getExtensionPointsExtensionPointNameExtensionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['extension-points'][':extension_point_name'].extensions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
    >
  >,
) {
  return [
    'extension-points',
    '/extension-points/:extension_point_name/extensions/:extension_name/config',
    toValue(args),
  ] as const
}

export function getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() =>
      getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryKey(args),
    ),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['extension-points'][':extension_point_name'].extensions[
          ':extension_name'
        ].config.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useExtensionPointsExtensionPointNameExtensionsExtensionNameConfig<
  TData = Awaited<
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
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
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
                    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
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
                    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<
            typeof getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryKey
          >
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
              (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client['extension-points'][':extension_point_name'].extensions[
            ':extension_name'
          ].config.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutExtensionPointsExtensionPointNameExtensionsExtensionNameConfigMutationKey() {
  return [
    'extension-points',
    '/extension-points/:extension_point_name/extensions/:extension_name/config',
    'PUT',
  ] as const
}

export function getPutExtensionPointsExtensionPointNameExtensionsExtensionNameConfigMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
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
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutExtensionPointsExtensionPointNameExtensionsExtensionNameConfigMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$put']
      >,
    ) {
      return parseResponse(
        client['extension-points'][':extension_point_name'].extensions[
          ':extension_name'
        ].config.$put(args, options),
      )
    },
  })
}

export function usePutExtensionPointsExtensionPointNameExtensionsExtensionNameConfig<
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
                      (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$put']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$put']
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
    getPutExtensionPointsExtensionPointNameExtensionsExtensionNameConfigMutationOptions<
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

export function getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
    >
  >,
) {
  return [
    'extension-points',
    '/extension-points/:extension_point_name/extensions/:extension_name/config-schema',
    toValue(args),
  ] as const
}

export function getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() =>
      getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaQueryKey(args),
    ),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['extension-points'][':extension_point_name'].extensions[':extension_name'][
          'config-schema'
        ].$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchema<
  TData = Awaited<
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
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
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
                    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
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
                    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<
            typeof getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaQueryKey
          >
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
              (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<
      typeof getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaQueryKey
    >
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client['extension-points'][':extension_point_name'].extensions[':extension_name'][
            'config-schema'
          ].$get(toValue(args), { ...clientOptions, init: { ...clientOptions?.init, signal } }),
        )
      },
    },
    queryClient,
  )
}

export function getPostExtensionPointsExtensionPointNameExtensionsExtensionNameTestMutationKey() {
  return [
    'extension-points',
    '/extension-points/:extension_point_name/extensions/:extension_name/test',
    'POST',
  ] as const
}

export function getPostExtensionPointsExtensionPointNameExtensionsExtensionNameTestMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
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
    InferRequestType<
      (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['test']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostExtensionPointsExtensionPointNameExtensionsExtensionNameTestMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['test']['$post']
      >,
    ) {
      return parseResponse(
        client['extension-points'][':extension_point_name'].extensions[
          ':extension_name'
        ].test.$post(args, options),
      )
    },
  })
}

export function usePostExtensionPointsExtensionPointNameExtensionsExtensionNameTest<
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
                    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['test']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['test']['$post']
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
    getPostExtensionPointsExtensionPointNameExtensionsExtensionNameTestMutationOptions<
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

export function getPostKevDataSourcesNameMirrorRunsMutationKey() {
  return ['kev-data-sources', '/kev-data-sources/:name/mirror-runs', 'POST'] as const
}

export function getPostKevDataSourcesNameMirrorRunsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostKevDataSourcesNameMirrorRunsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['$post']>,
    ) {
      return parseResponse(client['kev-data-sources'][':name']['mirror-runs'].$post(args, options))
    },
  })
}

export function usePostKevDataSourcesNameMirrorRuns<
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
                  ReturnType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['$post']>,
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
  const mutationDefaults = getPostKevDataSourcesNameMirrorRunsMutationOptions<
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

export function getKevDataSourcesNameMirrorRunsLatestQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']>
  >,
) {
  return ['kev-data-sources', '/kev-data-sources/:name/mirror-runs/latest', toValue(args)] as const
}

export function getKevDataSourcesNameMirrorRunsLatestQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getKevDataSourcesNameMirrorRunsLatestQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['kev-data-sources'][':name']['mirror-runs'].latest.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useKevDataSourcesNameMirrorRunsLatest<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']>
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
                    (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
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
                    (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getKevDataSourcesNameMirrorRunsLatestQueryKey>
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
              (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getKevDataSourcesNameMirrorRunsLatestQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getKevDataSourcesNameMirrorRunsLatestQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['kev-data-sources'][':name']['mirror-runs'].latest.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostOauthTokenMutationKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function getPostOauthTokenMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.oauth.token.$post>>>>>,
    TError,
    InferRequestType<typeof client.oauth.token.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostOauthTokenMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.oauth.token.$post>) {
      return parseResponse(client.oauth.token.$post(args, options))
    },
  })
}

export function usePostOauthToken<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.oauth.token.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.oauth.token.$post>,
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
  const mutationDefaults = getPostOauthTokenMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.projects.$get>>,
) {
  return ['projects', '/projects', toValue(args)] as const
}

export function getProjectsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.projects.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getProjectsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.projects.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useProjects<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.projects.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>
          >,
          ReturnType<typeof getProjectsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.projects.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostProjectsUuidCloneMutationKey() {
  return ['projects', '/projects/:uuid/clone', 'POST'] as const
}

export function getPostProjectsUuidCloneMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.projects)[':uuid']['clone']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.projects)[':uuid']['clone']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostProjectsUuidCloneMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.projects)[':uuid']['clone']['$post']>) {
      return parseResponse(client.projects[':uuid'].clone.$post(args, options))
    },
  })
}

export function usePostProjectsUuidClone<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.projects)[':uuid']['clone']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.projects)[':uuid']['clone']['$post']>,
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
  const mutationDefaults = getPostProjectsUuidCloneMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsUuidComponentsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.projects)[':uuid']['components']['$get']>>,
) {
  return ['projects', '/projects/:uuid/components', toValue(args)] as const
}

export function getProjectsUuidComponentsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.projects)[':uuid']['components']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getProjectsUuidComponentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.projects[':uuid'].components.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useProjectsUuidComponents<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.projects)[':uuid']['components']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.projects)[':uuid']['components']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.projects)[':uuid']['components']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.projects)[':uuid']['components']['$get']>>
              >
            >
          >,
          ReturnType<typeof getProjectsUuidComponentsQueryKey>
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
          Awaited<ReturnType<(typeof client.projects)[':uuid']['components']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getProjectsUuidComponentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsUuidComponentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.projects[':uuid'].components.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getProjectsUuidDependencyGraphQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>
  >,
) {
  return ['projects', '/projects/:uuid/dependency-graph', toValue(args)] as const
}

export function getProjectsUuidDependencyGraphQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getProjectsUuidDependencyGraphQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.projects[':uuid']['dependency-graph'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useProjectsUuidDependencyGraph<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>>
              >
            >
          >,
          ReturnType<typeof getProjectsUuidDependencyGraphQueryKey>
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
          Awaited<ReturnType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getProjectsUuidDependencyGraphQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsUuidDependencyGraphQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.projects[':uuid']['dependency-graph'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getSecretsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.secrets.$get>>,
) {
  return ['secrets', '/secrets', toValue(args)] as const
}

export function getSecretsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.secrets.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getSecretsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.secrets.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useSecrets<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.secrets.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>
          >,
          ReturnType<typeof getSecretsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getSecretsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getSecretsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.secrets.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostSecretsMutationKey() {
  return ['secrets', '/secrets', 'POST'] as const
}

export function getPostSecretsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$post>>>>>,
    TError,
    InferRequestType<typeof client.secrets.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostSecretsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.secrets.$post>) {
      return parseResponse(client.secrets.$post(args, options))
    },
  })
}

export function usePostSecrets<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.secrets.$post>,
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
  const mutationDefaults = getPostSecretsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecretsNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.secrets)[':name']['$get']>>,
) {
  return ['secrets', '/secrets/:name', toValue(args)] as const
}

export function getSecretsNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.secrets)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getSecretsNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.secrets[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useSecretsName<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.secrets)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>
            >
          >,
          ReturnType<typeof getSecretsNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSecretsNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getSecretsNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.secrets[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteSecretsNameMutationKey() {
  return ['secrets', '/secrets/:name', 'DELETE'] as const
}

export function getDeleteSecretsNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.secrets)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteSecretsNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.secrets)[':name']['$delete']>) {
      return parseResponse(client.secrets[':name'].$delete(args, options))
    },
  })
}

export function useDeleteSecretsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.secrets)[':name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.secrets)[':name']['$delete']>,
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
  const mutationDefaults = getDeleteSecretsNameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchSecretsNameMutationKey() {
  return ['secrets', '/secrets/:name', 'PATCH'] as const
}

export function getPatchSecretsNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$patch']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.secrets)[':name']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchSecretsNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.secrets)[':name']['$patch']>) {
      return parseResponse(client.secrets[':name'].$patch(args, options))
    },
  })
}

export function usePatchSecretsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.secrets)[':name']['$patch']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.secrets)[':name']['$patch']>,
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
  const mutationDefaults = getPatchSecretsNameMutationOptions<TError, TOnMutateResult>(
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

export function getServiceAccountsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['service-accounts']['$get']>>,
) {
  return ['service-accounts', '/service-accounts', toValue(args)] as const
}

export function getServiceAccountsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['service-accounts']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getServiceAccountsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['service-accounts'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useServiceAccounts<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['service-accounts']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
            >
          >,
          ReturnType<typeof getServiceAccountsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getServiceAccountsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceAccountsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['service-accounts'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostServiceAccountsMutationKey() {
  return ['service-accounts', '/service-accounts', 'POST'] as const
}

export function getPostServiceAccountsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client)['service-accounts']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostServiceAccountsMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client)['service-accounts']['$post']>) {
      return parseResponse(client['service-accounts'].$post(args, options))
    },
  })
}

export function usePostServiceAccounts<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['service-accounts']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client)['service-accounts']['$post']>,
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
  const mutationDefaults = getPostServiceAccountsMutationOptions<TError, TOnMutateResult>(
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

export function getServiceAccountsNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['service-accounts'][':name']['$get']>>,
) {
  return ['service-accounts', '/service-accounts/:name', toValue(args)] as const
}

export function getServiceAccountsNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['service-accounts'][':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getServiceAccountsNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['service-accounts'][':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useServiceAccountsName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['service-accounts'][':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getServiceAccountsNameQueryKey>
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
          Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getServiceAccountsNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceAccountsNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['service-accounts'][':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteServiceAccountsNameMutationKey() {
  return ['service-accounts', '/service-accounts/:name', 'DELETE'] as const
}

export function getDeleteServiceAccountsNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client)['service-accounts'][':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteServiceAccountsNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['service-accounts'][':name']['$delete']>,
    ) {
      return parseResponse(client['service-accounts'][':name'].$delete(args, options))
    },
  })
}

export function useDeleteServiceAccountsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client)['service-accounts'][':name']['$delete']>,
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
  const mutationDefaults = getDeleteServiceAccountsNameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchServiceAccountsNameMutationKey() {
  return ['service-accounts', '/service-accounts/:name', 'PATCH'] as const
}

export function getPatchServiceAccountsNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$patch']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client)['service-accounts'][':name']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchServiceAccountsNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['service-accounts'][':name']['$patch']>,
    ) {
      return parseResponse(client['service-accounts'][':name'].$patch(args, options))
    },
  })
}

export function usePatchServiceAccountsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$patch']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client)['service-accounts'][':name']['$patch']>,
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
  const mutationDefaults = getPatchServiceAccountsNameMutationOptions<TError, TOnMutateResult>(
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

export function getServiceAccountsNameApiKeysQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>
  >,
) {
  return ['service-accounts', '/service-accounts/:name/api-keys', toValue(args)] as const
}

export function getServiceAccountsNameApiKeysQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getServiceAccountsNameApiKeysQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['service-accounts'][':name']['api-keys'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useServiceAccountsNameApiKeys<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>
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
                  ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getServiceAccountsNameApiKeysQueryKey>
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
          Awaited<ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getServiceAccountsNameApiKeysQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceAccountsNameApiKeysQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['service-accounts'][':name']['api-keys'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostServiceAccountsNameApiKeysMutationKey() {
  return ['service-accounts', '/service-accounts/:name/api-keys', 'POST'] as const
}

export function getPostServiceAccountsNameApiKeysMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostServiceAccountsNameApiKeysMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$post']>,
    ) {
      return parseResponse(client['service-accounts'][':name']['api-keys'].$post(args, options))
    },
  })
}

export function usePostServiceAccountsNameApiKeys<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$post']>,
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
  const mutationDefaults = getPostServiceAccountsNameApiKeysMutationOptions<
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

export function getDeleteServiceAccountsNameApiKeysPublicIdMutationKey() {
  return ['service-accounts', '/service-accounts/:name/api-keys/:public_id', 'DELETE'] as const
}

export function getDeleteServiceAccountsNameApiKeysPublicIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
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
    InferRequestType<
      (typeof client)['service-accounts'][':name']['api-keys'][':public_id']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteServiceAccountsNameApiKeysPublicIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client)['service-accounts'][':name']['api-keys'][':public_id']['$delete']
      >,
    ) {
      return parseResponse(
        client['service-accounts'][':name']['api-keys'][':public_id'].$delete(args, options),
      )
    },
  })
}

export function useDeleteServiceAccountsNameApiKeysPublicId<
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
                      (typeof client)['service-accounts'][':name']['api-keys'][':public_id']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client)['service-accounts'][':name']['api-keys'][':public_id']['$delete']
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
  const mutationDefaults = getDeleteServiceAccountsNameApiKeysPublicIdMutationOptions<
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

export function getServiceAccountsNameWorkloadIdentityBindingsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
    >
  >,
) {
  return [
    'service-accounts',
    '/service-accounts/:name/workload-identity-bindings',
    toValue(args),
  ] as const
}

export function getServiceAccountsNameWorkloadIdentityBindingsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getServiceAccountsNameWorkloadIdentityBindingsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['service-accounts'][':name']['workload-identity-bindings'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useServiceAccountsNameWorkloadIdentityBindings<
  TData = Awaited<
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
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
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
                    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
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
                    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getServiceAccountsNameWorkloadIdentityBindingsQueryKey>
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
              (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getServiceAccountsNameWorkloadIdentityBindingsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceAccountsNameWorkloadIdentityBindingsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['service-accounts'][':name']['workload-identity-bindings'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostServiceAccountsNameWorkloadIdentityBindingsMutationKey() {
  return ['service-accounts', '/service-accounts/:name/workload-identity-bindings', 'POST'] as const
}

export function getPostServiceAccountsNameWorkloadIdentityBindingsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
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
    InferRequestType<
      (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostServiceAccountsNameWorkloadIdentityBindingsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$post']
      >,
    ) {
      return parseResponse(
        client['service-accounts'][':name']['workload-identity-bindings'].$post(args, options),
      )
    },
  })
}

export function usePostServiceAccountsNameWorkloadIdentityBindings<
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
                    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$post']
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
  const mutationDefaults = getPostServiceAccountsNameWorkloadIdentityBindingsMutationOptions<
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

export function getDeleteServiceAccountsNameWorkloadIdentityBindingsBindingIdMutationKey() {
  return [
    'service-accounts',
    '/service-accounts/:name/workload-identity-bindings/:binding_id',
    'DELETE',
  ] as const
}

export function getDeleteServiceAccountsNameWorkloadIdentityBindingsBindingIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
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
    InferRequestType<
      (typeof client)['service-accounts'][':name']['workload-identity-bindings'][':binding_id']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteServiceAccountsNameWorkloadIdentityBindingsBindingIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client)['service-accounts'][':name']['workload-identity-bindings'][':binding_id']['$delete']
      >,
    ) {
      return parseResponse(
        client['service-accounts'][':name']['workload-identity-bindings'][':binding_id'].$delete(
          args,
          options,
        ),
      )
    },
  })
}

export function useDeleteServiceAccountsNameWorkloadIdentityBindingsBindingId<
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
                      (typeof client)['service-accounts'][':name']['workload-identity-bindings'][':binding_id']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client)['service-accounts'][':name']['workload-identity-bindings'][':binding_id']['$delete']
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
    getDeleteServiceAccountsNameWorkloadIdentityBindingsBindingIdMutationOptions<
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

export function getWorkloadIdentityProvidersQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['workload-identity-providers']['$get']>>,
) {
  return ['workload-identity-providers', '/workload-identity-providers', toValue(args)] as const
}

export function getWorkloadIdentityProvidersQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['workload-identity-providers']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getWorkloadIdentityProvidersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['workload-identity-providers'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useWorkloadIdentityProviders<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['workload-identity-providers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['workload-identity-providers']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['workload-identity-providers']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['workload-identity-providers']['$get']>>
              >
            >
          >,
          ReturnType<typeof getWorkloadIdentityProvidersQueryKey>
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
          Awaited<ReturnType<(typeof client)['workload-identity-providers']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWorkloadIdentityProvidersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkloadIdentityProvidersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['workload-identity-providers'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostWorkloadIdentityProvidersMutationKey() {
  return ['workload-identity-providers', '/workload-identity-providers', 'POST'] as const
}

export function getPostWorkloadIdentityProvidersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['workload-identity-providers']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client)['workload-identity-providers']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostWorkloadIdentityProvidersMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['workload-identity-providers']['$post']>,
    ) {
      return parseResponse(client['workload-identity-providers'].$post(args, options))
    },
  })
}

export function usePostWorkloadIdentityProviders<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['workload-identity-providers']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client)['workload-identity-providers']['$post']>,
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
  const mutationDefaults = getPostWorkloadIdentityProvidersMutationOptions<TError, TOnMutateResult>(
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

export function getWorkloadIdentityProvidersNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['workload-identity-providers'][':name']['$get']>
  >,
) {
  return [
    'workload-identity-providers',
    '/workload-identity-providers/:name',
    toValue(args),
  ] as const
}

export function getWorkloadIdentityProvidersNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['workload-identity-providers'][':name']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getWorkloadIdentityProvidersNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['workload-identity-providers'][':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useWorkloadIdentityProvidersName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['workload-identity-providers'][':name']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getWorkloadIdentityProvidersNameQueryKey>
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
          Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWorkloadIdentityProvidersNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkloadIdentityProvidersNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['workload-identity-providers'][':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteWorkloadIdentityProvidersNameMutationKey() {
  return ['workload-identity-providers', '/workload-identity-providers/:name', 'DELETE'] as const
}

export function getDeleteWorkloadIdentityProvidersNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client)['workload-identity-providers'][':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkloadIdentityProvidersNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$delete']>,
    ) {
      return parseResponse(client['workload-identity-providers'][':name'].$delete(args, options))
    },
  })
}

export function useDeleteWorkloadIdentityProvidersName<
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
                    ReturnType<(typeof client)['workload-identity-providers'][':name']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client)['workload-identity-providers'][':name']['$delete']>,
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
  const mutationDefaults = getDeleteWorkloadIdentityProvidersNameMutationOptions<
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

export function getPatchWorkloadIdentityProvidersNameMutationKey() {
  return ['workload-identity-providers', '/workload-identity-providers/:name', 'PATCH'] as const
}

export function getPatchWorkloadIdentityProvidersNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$patch']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client)['workload-identity-providers'][':name']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchWorkloadIdentityProvidersNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$patch']>,
    ) {
      return parseResponse(client['workload-identity-providers'][':name'].$patch(args, options))
    },
  })
}

export function usePatchWorkloadIdentityProvidersName<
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
                    ReturnType<(typeof client)['workload-identity-providers'][':name']['$patch']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client)['workload-identity-providers'][':name']['$patch']>,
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
  const mutationDefaults = getPatchWorkloadIdentityProvidersNameMutationOptions<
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

export function getVulnPoliciesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['vuln-policies']['$get']>>,
) {
  return ['vuln-policies', '/vuln-policies', toValue(args)] as const
}

export function getVulnPoliciesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['vuln-policies']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getVulnPoliciesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['vuln-policies'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useVulnPolicies<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['vuln-policies']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>
            >
          >,
          ReturnType<typeof getVulnPoliciesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getVulnPoliciesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getVulnPoliciesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['vuln-policies'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostVulnPoliciesMutationKey() {
  return ['vuln-policies', '/vuln-policies', 'POST'] as const
}

export function getPostVulnPoliciesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client)['vuln-policies']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostVulnPoliciesMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client)['vuln-policies']['$post']>) {
      return parseResponse(client['vuln-policies'].$post(args, options))
    },
  })
}

export function usePostVulnPolicies<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$post']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client)['vuln-policies']['$post']>,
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
  const mutationDefaults = getPostVulnPoliciesMutationOptions<TError, TOnMutateResult>(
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

export function getVulnPoliciesUuidQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['vuln-policies'][':uuid']['$get']>>,
) {
  return ['vuln-policies', '/vuln-policies/:uuid', toValue(args)] as const
}

export function getVulnPoliciesUuidQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['vuln-policies'][':uuid']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getVulnPoliciesUuidQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['vuln-policies'][':uuid'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useVulnPoliciesUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client)['vuln-policies'][':uuid']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>
              >
            >
          >,
          ReturnType<typeof getVulnPoliciesUuidQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getVulnPoliciesUuidQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getVulnPoliciesUuidQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['vuln-policies'][':uuid'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutVulnPoliciesUuidMutationKey() {
  return ['vuln-policies', '/vuln-policies/:uuid', 'PUT'] as const
}

export function getPutVulnPoliciesUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client)['vuln-policies'][':uuid']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutVulnPoliciesUuidMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$put']>) {
      return parseResponse(client['vuln-policies'][':uuid'].$put(args, options))
    },
  })
}

export function usePutVulnPoliciesUuid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client)['vuln-policies'][':uuid']['$put']>,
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
  const mutationDefaults = getPutVulnPoliciesUuidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteVulnPoliciesUuidMutationKey() {
  return ['vuln-policies', '/vuln-policies/:uuid', 'DELETE'] as const
}

export function getDeleteVulnPoliciesUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client)['vuln-policies'][':uuid']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteVulnPoliciesUuidMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$delete']>) {
      return parseResponse(client['vuln-policies'][':uuid'].$delete(args, options))
    },
  })
}

export function useDeleteVulnPoliciesUuid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client)['vuln-policies'][':uuid']['$delete']>,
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
  const mutationDefaults = getDeleteVulnPoliciesUuidMutationOptions<TError, TOnMutateResult>(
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

export function getVulnPolicyBundlesQueryKey() {
  return ['vuln-policy-bundles', '/vuln-policy-bundles'] as const
}

export function getVulnPolicyBundlesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getVulnPolicyBundlesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['vuln-policy-bundles'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useVulnPolicyBundles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>>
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
                Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>
              >
            >
          >,
          ReturnType<typeof getVulnPolicyBundlesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getVulnPolicyBundlesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getVulnPolicyBundlesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client['vuln-policy-bundles'].$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteVulnPolicyBundlesUuidMutationKey() {
  return ['vuln-policy-bundles', '/vuln-policy-bundles/:uuid', 'DELETE'] as const
}

export function getDeleteVulnPolicyBundlesUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['vuln-policy-bundles'][':uuid']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteVulnPolicyBundlesUuidMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['$delete']>,
    ) {
      return parseResponse(client['vuln-policy-bundles'][':uuid'].$delete(args, options))
    },
  })
}

export function useDeleteVulnPolicyBundlesUuid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client)['vuln-policy-bundles'][':uuid']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['$delete']>,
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
  const mutationDefaults = getDeleteVulnPolicyBundlesUuidMutationOptions<TError, TOnMutateResult>(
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

export function getPostVulnPolicyBundlesUuidSyncRunsMutationKey() {
  return ['vuln-policy-bundles', '/vuln-policy-bundles/:uuid/sync-runs', 'POST'] as const
}

export function getPostVulnPolicyBundlesUuidSyncRunsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostVulnPolicyBundlesUuidSyncRunsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['$post']>,
    ) {
      return parseResponse(client['vuln-policy-bundles'][':uuid']['sync-runs'].$post(args, options))
    },
  })
}

export function usePostVulnPolicyBundlesUuidSyncRuns<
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
                  ReturnType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['$post']>,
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
  const mutationDefaults = getPostVulnPolicyBundlesUuidSyncRunsMutationOptions<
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

export function getVulnPolicyBundlesUuidSyncRunsLatestQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']>
  >,
) {
  return [
    'vuln-policy-bundles',
    '/vuln-policy-bundles/:uuid/sync-runs/latest',
    toValue(args),
  ] as const
}

export function getVulnPolicyBundlesUuidSyncRunsLatestQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getVulnPolicyBundlesUuidSyncRunsLatestQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['vuln-policy-bundles'][':uuid']['sync-runs'].latest.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useVulnPolicyBundlesUuidSyncRunsLatest<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']>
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
                    (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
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
                    (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getVulnPolicyBundlesUuidSyncRunsLatestQueryKey>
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
              (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getVulnPolicyBundlesUuidSyncRunsLatestQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getVulnPolicyBundlesUuidSyncRunsLatestQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['vuln-policy-bundles'][':uuid']['sync-runs'].latest.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostVulnDataSourcesNameMirrorRunsMutationKey() {
  return ['vuln-data-sources', '/vuln-data-sources/:name/mirror-runs', 'POST'] as const
}

export function getPostVulnDataSourcesNameMirrorRunsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostVulnDataSourcesNameMirrorRunsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['$post']>,
    ) {
      return parseResponse(client['vuln-data-sources'][':name']['mirror-runs'].$post(args, options))
    },
  })
}

export function usePostVulnDataSourcesNameMirrorRuns<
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
                  ReturnType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['$post']>,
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
  const mutationDefaults = getPostVulnDataSourcesNameMirrorRunsMutationOptions<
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

export function getVulnDataSourcesNameMirrorRunsLatestQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']>
  >,
) {
  return [
    'vuln-data-sources',
    '/vuln-data-sources/:name/mirror-runs/latest',
    toValue(args),
  ] as const
}

export function getVulnDataSourcesNameMirrorRunsLatestQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getVulnDataSourcesNameMirrorRunsLatestQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['vuln-data-sources'][':name']['mirror-runs'].latest.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useVulnDataSourcesNameMirrorRunsLatest<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']>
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
                    (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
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
                    (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getVulnDataSourcesNameMirrorRunsLatestQueryKey>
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
              (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getVulnDataSourcesNameMirrorRunsLatestQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getVulnDataSourcesNameMirrorRunsLatestQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client['vuln-data-sources'][':name']['mirror-runs'].latest.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getVulnsSourceVulnIdKevAssertionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>
  >,
) {
  return ['vulns', '/vulns/:source/:vuln_id/kev-assertions', toValue(args)] as const
}

export function getVulnsSourceVulnIdKevAssertionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getVulnsSourceVulnIdKevAssertionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.vulns[':source'][':vuln_id']['kev-assertions'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useVulnsSourceVulnIdKevAssertions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>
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
                  ReturnType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getVulnsSourceVulnIdKevAssertionsQueryKey>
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
            ReturnType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getVulnsSourceVulnIdKevAssertionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getVulnsSourceVulnIdKevAssertionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.vulns[':source'][':vuln_id']['kev-assertions'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getInternalSystemCapabilitiesQueryKey() {
  return ['internal', '/internal/system-capabilities'] as const
}

export function getInternalSystemCapabilitiesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getInternalSystemCapabilitiesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.internal['system-capabilities'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useInternalSystemCapabilities<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['system-capabilities']['$get']>>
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
                Awaited<ReturnType<(typeof client.internal)['system-capabilities']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.internal)['system-capabilities']['$get']>>
              >
            >
          >,
          ReturnType<typeof getInternalSystemCapabilitiesQueryKey>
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
          Awaited<ReturnType<(typeof client.internal)['system-capabilities']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getInternalSystemCapabilitiesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getInternalSystemCapabilitiesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.internal['system-capabilities'].$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getInternalSystemCapabilitiesPublicQueryKey() {
  return ['internal', '/internal/system-capabilities/public'] as const
}

export function getInternalSystemCapabilitiesPublicQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getInternalSystemCapabilitiesPublicQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.internal['system-capabilities'].public.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useInternalSystemCapabilitiesPublic<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['system-capabilities']['public']['$get']>>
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
                Awaited<
                  ReturnType<(typeof client.internal)['system-capabilities']['public']['$get']>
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
                  ReturnType<(typeof client.internal)['system-capabilities']['public']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getInternalSystemCapabilitiesPublicQueryKey>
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
          Awaited<ReturnType<(typeof client.internal)['system-capabilities']['public']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getInternalSystemCapabilitiesPublicQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getInternalSystemCapabilitiesPublicQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.internal['system-capabilities'].public.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getInternalTaskQueuesTypeQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['task-queues'][':type']['$get']>
  >,
) {
  return ['internal', '/internal/task-queues/:type', toValue(args)] as const
}

export function getInternalTaskQueuesTypeQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['task-queues'][':type']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getInternalTaskQueuesTypeQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.internal['task-queues'][':type'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useInternalTaskQueuesType<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['task-queues'][':type']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['task-queues'][':type']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.internal)['task-queues'][':type']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.internal)['task-queues'][':type']['$get']>>
              >
            >
          >,
          ReturnType<typeof getInternalTaskQueuesTypeQueryKey>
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
          Awaited<ReturnType<(typeof client.internal)['task-queues'][':type']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getInternalTaskQueuesTypeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getInternalTaskQueuesTypeQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.internal['task-queues'][':type'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPatchInternalTaskQueuesTypeNameMutationKey() {
  return ['internal', '/internal/task-queues/:type/:name', 'PATCH'] as const
}

export function getPatchInternalTaskQueuesTypeNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.internal)['task-queues'][':type'][':name']['$patch']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.internal)['task-queues'][':type'][':name']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchInternalTaskQueuesTypeNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.internal)['task-queues'][':type'][':name']['$patch']>,
    ) {
      return parseResponse(client.internal['task-queues'][':type'][':name'].$patch(args, options))
    },
  })
}

export function usePatchInternalTaskQueuesTypeName<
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
                    ReturnType<(typeof client.internal)['task-queues'][':type'][':name']['$patch']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.internal)['task-queues'][':type'][':name']['$patch']>,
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
  const mutationDefaults = getPatchInternalTaskQueuesTypeNameMutationOptions<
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

export function getInternalWorkflowInstancesIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['workflow-instances'][':id']['$get']>
  >,
) {
  return ['internal', '/internal/workflow-instances/:id', toValue(args)] as const
}

export function getInternalWorkflowInstancesIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['workflow-instances'][':id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getInternalWorkflowInstancesIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.internal['workflow-instances'][':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useInternalWorkflowInstancesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['workflow-instances'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['workflow-instances'][':id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.internal)['workflow-instances'][':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.internal)['workflow-instances'][':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getInternalWorkflowInstancesIdQueryKey>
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
          Awaited<ReturnType<(typeof client.internal)['workflow-instances'][':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getInternalWorkflowInstancesIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getInternalWorkflowInstancesIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.internal['workflow-instances'][':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getInternalWorkflowRunsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.internal)['workflow-runs']['$get']>>,
) {
  return ['internal', '/internal/workflow-runs', toValue(args)] as const
}

export function getInternalWorkflowRunsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.internal)['workflow-runs']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getInternalWorkflowRunsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.internal['workflow-runs'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useInternalWorkflowRuns<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.internal)['workflow-runs']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>
              >
            >
          >,
          ReturnType<typeof getInternalWorkflowRunsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getInternalWorkflowRunsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getInternalWorkflowRunsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.internal['workflow-runs'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getInternalWorkflowRunsIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['workflow-runs'][':id']['$get']>
  >,
) {
  return ['internal', '/internal/workflow-runs/:id', toValue(args)] as const
}

export function getInternalWorkflowRunsIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['workflow-runs'][':id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getInternalWorkflowRunsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.internal['workflow-runs'][':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useInternalWorkflowRunsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['workflow-runs'][':id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getInternalWorkflowRunsIdQueryKey>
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
          Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getInternalWorkflowRunsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getInternalWorkflowRunsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.internal['workflow-runs'][':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getInternalWorkflowRunsIdEventsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>
  >,
) {
  return ['internal', '/internal/workflow-runs/:id/events', toValue(args)] as const
}

export function getInternalWorkflowRunsIdEventsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getInternalWorkflowRunsIdEventsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.internal['workflow-runs'][':id'].events.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useInternalWorkflowRunsIdEvents<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>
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
                  ReturnType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getInternalWorkflowRunsIdEventsQueryKey>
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
          Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getInternalWorkflowRunsIdEventsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getInternalWorkflowRunsIdEventsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.internal['workflow-runs'][':id'].events.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}
