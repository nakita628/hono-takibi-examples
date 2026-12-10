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

export function getComponentsQueryKey(args: InferRequestType<typeof client.components.$get>) {
  return ['components', '/components', args] as const
}

export function getComponentsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.components.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getComponentsQueryKey>
  >({
    queryKey: getComponentsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.components.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useComponents<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.components.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getComponentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getComponentsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseComponents<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.components.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getComponentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getComponentsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.components.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.components.$post>,
        TOnMutateResult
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

export function getExtensionPointsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getExtensionPointsQueryKey>
  >({
    queryKey: getExtensionPointsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client['extension-points'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getExtensionPointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExtensionPointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExtensionPoints<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client)['extension-points']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getExtensionPointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExtensionPointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExtensionPointsExtensionPointNameExtensionsQueryKey(
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
  >,
) {
  return ['extension-points', '/extension-points/:extension_point_name/extensions', args] as const
}

export function getExtensionPointsExtensionPointNameExtensionsQueryOptions<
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
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getExtensionPointsExtensionPointNameExtensionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['extension-points'][':extension_point_name'].extensions.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getExtensionPointsExtensionPointNameExtensionsQueryKey>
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
      ...getExtensionPointsExtensionPointNameExtensionsQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtensionPointsExtensionPointNameExtensions<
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
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getExtensionPointsExtensionPointNameExtensionsQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryKey(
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

export function getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryOptions<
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
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['extension-points'][':extension_point_name'].extensions[
          ':extension_name'
        ].config.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryKey>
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
      ...getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryOptions<
        TData,
        TError
      >(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtensionPointsExtensionPointNameExtensionsExtensionNameConfig<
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
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigQueryOptions<
        TData,
        TError
      >(args, clientOptions),
      ...queryOptions,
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

export function getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaQueryOptions<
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
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['extension-points'][':extension_point_name'].extensions[':extension_name'][
          'config-schema'
        ].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaQueryKey
        >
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
      ...getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaQueryOptions<
        TData,
        TError
      >(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchema<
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
  args: InferRequestType<
    (typeof client)['extension-points'][':extension_point_name']['extensions'][':extension_name']['config-schema']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaQueryOptions<
        TData,
        TError
      >(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
) {
  return ['kev-data-sources', '/kev-data-sources/:name/mirror-runs/latest', args] as const
}

export function getKevDataSourcesNameMirrorRunsLatestQueryOptions<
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
  args: InferRequestType<
    (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getKevDataSourcesNameMirrorRunsLatestQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['kev-data-sources'][':name']['mirror-runs'].latest.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getKevDataSourcesNameMirrorRunsLatestQueryKey>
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
      ...getKevDataSourcesNameMirrorRunsLatestQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKevDataSourcesNameMirrorRunsLatest<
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
  args: InferRequestType<
    (typeof client)['kev-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getKevDataSourcesNameMirrorRunsLatestQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.oauth.token.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.oauth.token.$post>,
        TOnMutateResult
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

export function getProjectsQueryKey(args: InferRequestType<typeof client.projects.$get>) {
  return ['projects', '/projects', args] as const
}

export function getProjectsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.projects.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >({
    queryKey: getProjectsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.projects.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useProjects<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.projects.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjects<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.projects.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.projects.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
  args: InferRequestType<(typeof client.projects)[':uuid']['components']['$get']>,
) {
  return ['projects', '/projects/:uuid/components', args] as const
}

export function getProjectsUuidComponentsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.projects)[':uuid']['components']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.projects)[':uuid']['components']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getProjectsUuidComponentsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.projects[':uuid'].components.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.projects)[':uuid']['components']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getProjectsUuidComponentsQueryKey>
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
      ...getProjectsUuidComponentsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsUuidComponents<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.projects)[':uuid']['components']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.projects)[':uuid']['components']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getProjectsUuidComponentsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsUuidDependencyGraphQueryKey(
  args: InferRequestType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>,
) {
  return ['projects', '/projects/:uuid/dependency-graph', args] as const
}

export function getProjectsUuidDependencyGraphQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getProjectsUuidDependencyGraphQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.projects[':uuid']['dependency-graph'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getProjectsUuidDependencyGraphQueryKey>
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
      ...getProjectsUuidDependencyGraphQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsUuidDependencyGraph<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.projects)[':uuid']['dependency-graph']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getProjectsUuidDependencyGraphQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSecretsQueryKey(args: InferRequestType<typeof client.secrets.$get>) {
  return ['secrets', '/secrets', args] as const
}

export function getSecretsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.secrets.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getSecretsQueryKey>
  >({
    queryKey: getSecretsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.secrets.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useSecrets<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.secrets.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSecretsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecrets<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.secrets.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSecretsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.secrets.$post>>>>>,
        TError,
        InferRequestType<typeof client.secrets.$post>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client.secrets)[':name']['$get']>,
) {
  return ['secrets', '/secrets/:name', args] as const
}

export function getSecretsNameQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.secrets)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSecretsNameQueryKey>
  >({
    queryKey: getSecretsNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.secrets[':name'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useSecretsName<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.secrets)[':name']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSecretsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSecretsNameQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecretsName<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.secrets)[':name']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSecretsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSecretsNameQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$delete']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.secrets)[':name']['$delete']>,
        TOnMutateResult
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
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.secrets)[':name']['$patch']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.secrets)[':name']['$patch']>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client)['service-accounts']['$get']>,
) {
  return ['service-accounts', '/service-accounts', args] as const
}

export function getServiceAccountsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['service-accounts']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getServiceAccountsQueryKey>
  >({
    queryKey: getServiceAccountsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['service-accounts'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useServiceAccounts<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['service-accounts']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getServiceAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServiceAccountsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServiceAccounts<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['service-accounts']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getServiceAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServiceAccountsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client)['service-accounts']['$post']>>>
          >
        >,
        TError,
        InferRequestType<(typeof client)['service-accounts']['$post']>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client)['service-accounts'][':name']['$get']>,
) {
  return ['service-accounts', '/service-accounts/:name', args] as const
}

export function getServiceAccountsNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getServiceAccountsNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['service-accounts'][':name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client)['service-accounts'][':name']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getServiceAccountsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServiceAccountsNameQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServiceAccountsName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['service-accounts'][':name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServiceAccountsNameQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
  args: InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>,
) {
  return ['service-accounts', '/service-accounts/:name/api-keys', args] as const
}

export function getServiceAccountsNameApiKeysQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getServiceAccountsNameApiKeysQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['service-accounts'][':name']['api-keys'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      ...getServiceAccountsNameApiKeysQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServiceAccountsNameApiKeys<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['service-accounts'][':name']['api-keys']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getServiceAccountsNameApiKeysQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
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
  args: InferRequestType<
    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
  >,
) {
  return ['service-accounts', '/service-accounts/:name/workload-identity-bindings', args] as const
}

export function getServiceAccountsNameWorkloadIdentityBindingsQueryOptions<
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
  args: InferRequestType<
    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getServiceAccountsNameWorkloadIdentityBindingsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['service-accounts'][':name']['workload-identity-bindings'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getServiceAccountsNameWorkloadIdentityBindingsQueryKey>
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
      ...getServiceAccountsNameWorkloadIdentityBindingsQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServiceAccountsNameWorkloadIdentityBindings<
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
  args: InferRequestType<
    (typeof client)['service-accounts'][':name']['workload-identity-bindings']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getServiceAccountsNameWorkloadIdentityBindingsQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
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
  args: InferRequestType<(typeof client)['workload-identity-providers']['$get']>,
) {
  return ['workload-identity-providers', '/workload-identity-providers', args] as const
}

export function getWorkloadIdentityProvidersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['workload-identity-providers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['workload-identity-providers']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getWorkloadIdentityProvidersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['workload-identity-providers'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client)['workload-identity-providers']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWorkloadIdentityProvidersQueryKey>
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
      ...getWorkloadIdentityProvidersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkloadIdentityProviders<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['workload-identity-providers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['workload-identity-providers']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getWorkloadIdentityProvidersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$get']>,
) {
  return ['workload-identity-providers', '/workload-identity-providers/:name', args] as const
}

export function getWorkloadIdentityProvidersNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getWorkloadIdentityProvidersNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['workload-identity-providers'][':name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWorkloadIdentityProvidersNameQueryKey>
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
      ...getWorkloadIdentityProvidersNameQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkloadIdentityProvidersName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['workload-identity-providers'][':name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['workload-identity-providers'][':name']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getWorkloadIdentityProvidersNameQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<(typeof client)['vuln-policies']['$get']>,
) {
  return ['vuln-policies', '/vuln-policies', args] as const
}

export function getVulnPoliciesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['vuln-policies']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getVulnPoliciesQueryKey>
  >({
    queryKey: getVulnPoliciesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['vuln-policies'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useVulnPolicies<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['vuln-policies']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getVulnPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVulnPoliciesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVulnPolicies<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['vuln-policies']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getVulnPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVulnPoliciesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
  args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$get']>,
) {
  return ['vuln-policies', '/vuln-policies/:uuid', args] as const
}

export function getVulnPoliciesUuidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getVulnPoliciesUuidQueryKey>
  >({
    queryKey: getVulnPoliciesUuidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['vuln-policies'][':uuid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useVulnPoliciesUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getVulnPoliciesUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVulnPoliciesUuidQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVulnPoliciesUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['vuln-policies'][':uuid']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client)['vuln-policies'][':uuid']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getVulnPoliciesUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVulnPoliciesUuidQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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

export function getVulnPolicyBundlesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getVulnPolicyBundlesQueryKey>
  >({
    queryKey: getVulnPolicyBundlesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client['vuln-policy-bundles'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
        ReturnType<typeof getVulnPolicyBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVulnPolicyBundlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVulnPolicyBundles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>>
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
              Awaited<ReturnType<(typeof client)['vuln-policy-bundles']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getVulnPolicyBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVulnPolicyBundlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  args: InferRequestType<
    (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
  >,
) {
  return ['vuln-policy-bundles', '/vuln-policy-bundles/:uuid/sync-runs/latest', args] as const
}

export function getVulnPolicyBundlesUuidSyncRunsLatestQueryOptions<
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
  args: InferRequestType<
    (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getVulnPolicyBundlesUuidSyncRunsLatestQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['vuln-policy-bundles'][':uuid']['sync-runs'].latest.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getVulnPolicyBundlesUuidSyncRunsLatestQueryKey>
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
      ...getVulnPolicyBundlesUuidSyncRunsLatestQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVulnPolicyBundlesUuidSyncRunsLatest<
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
  args: InferRequestType<
    (typeof client)['vuln-policy-bundles'][':uuid']['sync-runs']['latest']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getVulnPolicyBundlesUuidSyncRunsLatestQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
) {
  return ['vuln-data-sources', '/vuln-data-sources/:name/mirror-runs/latest', args] as const
}

export function getVulnDataSourcesNameMirrorRunsLatestQueryOptions<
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
  args: InferRequestType<
    (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getVulnDataSourcesNameMirrorRunsLatestQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['vuln-data-sources'][':name']['mirror-runs'].latest.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getVulnDataSourcesNameMirrorRunsLatestQueryKey>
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
      ...getVulnDataSourcesNameMirrorRunsLatestQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVulnDataSourcesNameMirrorRunsLatest<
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
  args: InferRequestType<
    (typeof client)['vuln-data-sources'][':name']['mirror-runs']['latest']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getVulnDataSourcesNameMirrorRunsLatestQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVulnsSourceVulnIdKevAssertionsQueryKey(
  args: InferRequestType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>,
) {
  return ['vulns', '/vulns/:source/:vuln_id/kev-assertions', args] as const
}

export function getVulnsSourceVulnIdKevAssertionsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getVulnsSourceVulnIdKevAssertionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.vulns[':source'][':vuln_id']['kev-assertions'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getVulnsSourceVulnIdKevAssertionsQueryKey>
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
      ...getVulnsSourceVulnIdKevAssertionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVulnsSourceVulnIdKevAssertions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.vulns)[':source'][':vuln_id']['kev-assertions']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getVulnsSourceVulnIdKevAssertionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInternalSystemCapabilitiesQueryKey() {
  return ['internal', '/internal/system-capabilities'] as const
}

export function getInternalSystemCapabilitiesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['system-capabilities']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getInternalSystemCapabilitiesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.internal['system-capabilities'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
        ReturnType<typeof getInternalSystemCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInternalSystemCapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInternalSystemCapabilities<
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
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInternalSystemCapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInternalSystemCapabilitiesPublicQueryKey() {
  return ['internal', '/internal/system-capabilities/public'] as const
}

export function getInternalSystemCapabilitiesPublicQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['system-capabilities']['public']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getInternalSystemCapabilitiesPublicQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.internal['system-capabilities'].public.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
      UseQueryOptions<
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
      ...getInternalSystemCapabilitiesPublicQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternalSystemCapabilitiesPublic<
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
      UseSuspenseQueryOptions<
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
      ...getInternalSystemCapabilitiesPublicQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInternalTaskQueuesTypeQueryKey(
  args: InferRequestType<(typeof client.internal)['task-queues'][':type']['$get']>,
) {
  return ['internal', '/internal/task-queues/:type', args] as const
}

export function getInternalTaskQueuesTypeQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['task-queues'][':type']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.internal)['task-queues'][':type']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getInternalTaskQueuesTypeQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.internal['task-queues'][':type'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.internal)['task-queues'][':type']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getInternalTaskQueuesTypeQueryKey>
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
      ...getInternalTaskQueuesTypeQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternalTaskQueuesType<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['task-queues'][':type']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.internal)['task-queues'][':type']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getInternalTaskQueuesTypeQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<(typeof client.internal)['workflow-instances'][':id']['$get']>,
) {
  return ['internal', '/internal/workflow-instances/:id', args] as const
}

export function getInternalWorkflowInstancesIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['workflow-instances'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.internal)['workflow-instances'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getInternalWorkflowInstancesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.internal['workflow-instances'][':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.internal)['workflow-instances'][':id']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getInternalWorkflowInstancesIdQueryKey>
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
      ...getInternalWorkflowInstancesIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternalWorkflowInstancesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['workflow-instances'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.internal)['workflow-instances'][':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getInternalWorkflowInstancesIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInternalWorkflowRunsQueryKey(
  args: InferRequestType<(typeof client.internal)['workflow-runs']['$get']>,
) {
  return ['internal', '/internal/workflow-runs', args] as const
}

export function getInternalWorkflowRunsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.internal)['workflow-runs']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getInternalWorkflowRunsQueryKey>
  >({
    queryKey: getInternalWorkflowRunsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.internal['workflow-runs'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useInternalWorkflowRuns<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.internal)['workflow-runs']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getInternalWorkflowRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInternalWorkflowRunsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInternalWorkflowRuns<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.internal)['workflow-runs']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.internal)['workflow-runs']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getInternalWorkflowRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInternalWorkflowRunsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInternalWorkflowRunsIdQueryKey(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['$get']>,
) {
  return ['internal', '/internal/workflow-runs/:id', args] as const
}

export function getInternalWorkflowRunsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getInternalWorkflowRunsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.internal['workflow-runs'][':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getInternalWorkflowRunsIdQueryKey>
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
      ...getInternalWorkflowRunsIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternalWorkflowRunsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      ...getInternalWorkflowRunsIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInternalWorkflowRunsIdEventsQueryKey(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>,
) {
  return ['internal', '/internal/workflow-runs/:id/events', args] as const
}

export function getInternalWorkflowRunsIdEventsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getInternalWorkflowRunsIdEventsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.internal['workflow-runs'][':id'].events.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getInternalWorkflowRunsIdEventsQueryKey>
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
      ...getInternalWorkflowRunsIdEventsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternalWorkflowRunsIdEvents<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.internal)['workflow-runs'][':id']['events']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getInternalWorkflowRunsIdEventsQueryKey>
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
      ...getInternalWorkflowRunsIdEventsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
