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

export function getAccountKey() {
  return ['account'] as const
}

export function getAutomationKey() {
  return ['automation'] as const
}

export function getBrandingKey() {
  return ['branding'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getCorporateKey() {
  return ['corporate'] as const
}

export function getCouponCollectionsKey() {
  return ['couponCollections'] as const
}

export function getCouponsKey() {
  return ['coupons'] as const
}

export function getCrmKey() {
  return ['crm'] as const
}

export function getEcommerceKey() {
  return ['ecommerce'] as const
}

export function getEmailCampaignsKey() {
  return ['emailCampaigns'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFeedsKey() {
  return ['feeds'] as const
}

export function getInboundKey() {
  return ['inbound'] as const
}

export function getLoyaltyKey() {
  return ['loyalty'] as const
}

export function getObjectsKey() {
  return ['objects'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getOrganizationKey() {
  return ['organization'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getProcessesKey() {
  return ['processes'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getSendersKey() {
  return ['senders'] as const
}

export function getSmsCampaignsKey() {
  return ['smsCampaigns'] as const
}

export function getSmtpKey() {
  return ['smtp'] as const
}

export function getTransactionalSMSKey() {
  return ['transactionalSMS'] as const
}

export function getWalletKey() {
  return ['wallet'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getWhatsappKey() {
  return ['whatsapp'] as const
}

export function getWhatsappCampaignsKey() {
  return ['whatsappCampaigns'] as const
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.account.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.account.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.account.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useAccount<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.account.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.account.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccount<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.account.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.account.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBrandingAccountWebsiteMutationKey() {
  return ['branding', '/branding/account/website', 'PUT'] as const
}

export function getPutBrandingAccountWebsiteMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.branding.account.website.$put>>>
      >
    >,
    TError,
    InferRequestType<typeof client.branding.account.website.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutBrandingAccountWebsiteMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.branding.account.website.$put>) {
      return parseResponse(client.branding.account.website.$put(args, options))
    },
  })
}

export function usePutBrandingAccountWebsite<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.branding.account.website.$put>>>
          >
        >,
        TError,
        InferRequestType<typeof client.branding.account.website.$put>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutBrandingAccountWebsiteMutationOptions<TError, TOnMutateResult>(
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

export function getBrandingBrandQueryKey() {
  return ['branding', '/branding/brand'] as const
}

export function getBrandingBrandQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.branding.brand.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.branding.brand.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getBrandingBrandQueryKey>
  >({
    queryKey: getBrandingBrandQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.branding.brand.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useBrandingBrand<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.branding.brand.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.branding.brand.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getBrandingBrandQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBrandingBrandQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBrandingBrand<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.branding.brand.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.branding.brand.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getBrandingBrandQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBrandingBrandQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBrandingBrandMutationKey() {
  return ['branding', '/branding/brand', 'POST'] as const
}

export function getPostBrandingBrandMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.branding.brand.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.branding.brand.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostBrandingBrandMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.branding.brand.$post>) {
      return parseResponse(client.branding.brand.$post(args, options))
    },
  })
}

export function usePostBrandingBrand<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.branding.brand.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.branding.brand.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostBrandingBrandMutationOptions<TError, TOnMutateResult>(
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

export function getPostBrandingBrandFetchMutationKey() {
  return ['branding', '/branding/brand-fetch', 'POST'] as const
}

export function getPostBrandingBrandFetchMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.branding)['brand-fetch']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.branding)['brand-fetch']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostBrandingBrandFetchMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.branding)['brand-fetch']['$post']>) {
      return parseResponse(client.branding['brand-fetch'].$post(args, options))
    },
  })
}

export function usePostBrandingBrandFetch<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.branding)['brand-fetch']['$post']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.branding)['brand-fetch']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostBrandingBrandFetchMutationOptions<TError, TOnMutateResult>(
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

export function getBrandingSocialIconsQueryKey() {
  return ['branding', '/branding/social-icons'] as const
}

export function getBrandingSocialIconsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.branding)['social-icons']['$get']>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.branding)['social-icons']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getBrandingSocialIconsQueryKey>
  >({
    queryKey: getBrandingSocialIconsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.branding['social-icons'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useBrandingSocialIcons<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.branding)['social-icons']['$get']>>>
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
              Awaited<ReturnType<(typeof client.branding)['social-icons']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getBrandingSocialIconsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBrandingSocialIconsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBrandingSocialIcons<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.branding)['social-icons']['$get']>>>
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
              Awaited<ReturnType<(typeof client.branding)['social-icons']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getBrandingSocialIconsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBrandingSocialIconsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBrandingSocialIconsMutationKey() {
  return ['branding', '/branding/social-icons', 'POST'] as const
}

export function getPostBrandingSocialIconsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.branding)['social-icons']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.branding)['social-icons']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostBrandingSocialIconsMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.branding)['social-icons']['$post']>) {
      return parseResponse(client.branding['social-icons'].$post(args, options))
    },
  })
}

export function usePostBrandingSocialIcons<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.branding)['social-icons']['$post']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.branding)['social-icons']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostBrandingSocialIconsMutationOptions<TError, TOnMutateResult>(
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

export function getPostCorporateGroupMutationKey() {
  return ['corporate', '/corporate/group', 'POST'] as const
}

export function getPostCorporateGroupMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.group.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.corporate.group.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCorporateGroupMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.corporate.group.$post>) {
      return parseResponse(client.corporate.group.$post(args, options))
    },
  })
}

export function usePostCorporateGroup<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.group.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.corporate.group.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCorporateGroupMutationOptions<TError, TOnMutateResult>(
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

export function getPutCorporateGroupUnlinkGroupIdSubAccountsMutationKey() {
  return ['corporate', '/corporate/group/unlink/:groupId/subAccounts', 'PUT'] as const
}

export function getPutCorporateGroupUnlinkGroupIdSubAccountsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.corporate.group.unlink)[':groupId']['subAccounts']['$put']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.corporate.group.unlink)[':groupId']['subAccounts']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutCorporateGroupUnlinkGroupIdSubAccountsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.corporate.group.unlink)[':groupId']['subAccounts']['$put']
      >,
    ) {
      return parseResponse(
        client.corporate.group.unlink[':groupId'].subAccounts.$put(args, options),
      )
    },
  })
}

export function usePutCorporateGroupUnlinkGroupIdSubAccounts<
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
                    (typeof client.corporate.group.unlink)[':groupId']['subAccounts']['$put']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.corporate.group.unlink)[':groupId']['subAccounts']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutCorporateGroupUnlinkGroupIdSubAccountsMutationOptions<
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

export function getCorporateGroupIdQueryKey(
  args: InferRequestType<(typeof client.corporate.group)[':id']['$get']>,
) {
  return ['corporate', '/corporate/group/:id', args] as const
}

export function getCorporateGroupIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.corporate.group)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.corporate.group)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.corporate.group)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCorporateGroupIdQueryKey>
  >({
    queryKey: getCorporateGroupIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.corporate.group[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useCorporateGroupId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.corporate.group)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.corporate.group)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.corporate.group)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateGroupIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateGroupId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.corporate.group)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.corporate.group)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.corporate.group)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateGroupIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCorporateGroupIdMutationKey() {
  return ['corporate', '/corporate/group/:id', 'PUT'] as const
}

export function getPutCorporateGroupIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.corporate.group)[':id']['$put']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.corporate.group)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutCorporateGroupIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.corporate.group)[':id']['$put']>) {
      return parseResponse(client.corporate.group[':id'].$put(args, options))
    },
  })
}

export function usePutCorporateGroupId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.corporate.group)[':id']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.corporate.group)[':id']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutCorporateGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCorporateGroupIdMutationKey() {
  return ['corporate', '/corporate/group/:id', 'DELETE'] as const
}

export function getDeleteCorporateGroupIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.corporate.group)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.corporate.group)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteCorporateGroupIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.corporate.group)[':id']['$delete']>) {
      return parseResponse(client.corporate.group[':id'].$delete(args, options))
    },
  })
}

export function useDeleteCorporateGroupId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.corporate.group)[':id']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.corporate.group)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteCorporateGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getCorporateGroupsQueryKey() {
  return ['corporate', '/corporate/groups'] as const
}

export function getCorporateGroupsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.groups.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.groups.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getCorporateGroupsQueryKey>
  >({
    queryKey: getCorporateGroupsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.corporate.groups.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCorporateGroups<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.groups.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.groups.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateGroups<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.groups.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.groups.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCorporateInvitedUsersQueryKey(
  args: InferRequestType<typeof client.corporate.invited.users.$get>,
) {
  return ['corporate', '/corporate/invited/users', args] as const
}

export function getCorporateInvitedUsersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.corporate.invited.users.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.corporate.invited.users.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.corporate.invited.users.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCorporateInvitedUsersQueryKey>
  >({
    queryKey: getCorporateInvitedUsersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.corporate.invited.users.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useCorporateInvitedUsers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.corporate.invited.users.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.corporate.invited.users.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.corporate.invited.users.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateInvitedUsersQueryKey>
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
      ...getCorporateInvitedUsersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCorporateInvitedUsers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.corporate.invited.users.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.corporate.invited.users.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.corporate.invited.users.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateInvitedUsersQueryKey>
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
      ...getCorporateInvitedUsersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCorporateIpQueryKey() {
  return ['corporate', '/corporate/ip'] as const
}

export function getCorporateIpQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.ip.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.ip.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getCorporateIpQueryKey>
  >({
    queryKey: getCorporateIpQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.corporate.ip.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCorporateIp<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.ip.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.ip.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateIp<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.ip.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.ip.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCorporateMasterAccountQueryKey() {
  return ['corporate', '/corporate/masterAccount'] as const
}

export function getCorporateMasterAccountQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.corporate.masterAccount.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.corporate.masterAccount.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCorporateMasterAccountQueryKey>
  >({
    queryKey: getCorporateMasterAccountQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.corporate.masterAccount.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useCorporateMasterAccount<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.corporate.masterAccount.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.corporate.masterAccount.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateMasterAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateMasterAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateMasterAccount<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.corporate.masterAccount.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.corporate.masterAccount.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateMasterAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateMasterAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCorporateSsoTokenMutationKey() {
  return ['corporate', '/corporate/ssoToken', 'POST'] as const
}

export function getPostCorporateSsoTokenMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.ssoToken.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.corporate.ssoToken.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCorporateSsoTokenMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.corporate.ssoToken.$post>) {
      return parseResponse(client.corporate.ssoToken.$post(args, options))
    },
  })
}

export function usePostCorporateSsoToken<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.corporate.ssoToken.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.corporate.ssoToken.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCorporateSsoTokenMutationOptions<TError, TOnMutateResult>(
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

export function getCorporateSubAccountQueryKey(
  args: InferRequestType<typeof client.corporate.subAccount.$get>,
) {
  return ['corporate', '/corporate/subAccount', args] as const
}

export function getCorporateSubAccountQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccount.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.corporate.subAccount.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccount.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getCorporateSubAccountQueryKey>
  >({
    queryKey: getCorporateSubAccountQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.corporate.subAccount.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCorporateSubAccount<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccount.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.corporate.subAccount.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccount.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateSubAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateSubAccountQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateSubAccount<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccount.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.corporate.subAccount.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccount.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateSubAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateSubAccountQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCorporateSubAccountMutationKey() {
  return ['corporate', '/corporate/subAccount', 'POST'] as const
}

export function getPostCorporateSubAccountMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccount.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.corporate.subAccount.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCorporateSubAccountMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.corporate.subAccount.$post>) {
      return parseResponse(client.corporate.subAccount.$post(args, options))
    },
  })
}

export function usePostCorporateSubAccount<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccount.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.corporate.subAccount.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCorporateSubAccountMutationOptions<TError, TOnMutateResult>(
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

export function getPostCorporateSubAccountIpAssociateMutationKey() {
  return ['corporate', '/corporate/subAccount/ip/associate', 'POST'] as const
}

export function getPostCorporateSubAccountIpAssociateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.corporate.subAccount.ip.associate.$post>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.corporate.subAccount.ip.associate.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCorporateSubAccountIpAssociateMutationKey(),
    async mutationFn(
      args: InferRequestType<typeof client.corporate.subAccount.ip.associate.$post>,
    ) {
      return parseResponse(client.corporate.subAccount.ip.associate.$post(args, options))
    },
  })
}

export function usePostCorporateSubAccountIpAssociate<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.corporate.subAccount.ip.associate.$post>>
            >
          >
        >,
        TError,
        InferRequestType<typeof client.corporate.subAccount.ip.associate.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCorporateSubAccountIpAssociateMutationOptions<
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

export function getPutCorporateSubAccountIpDissociateMutationKey() {
  return ['corporate', '/corporate/subAccount/ip/dissociate', 'PUT'] as const
}

export function getPutCorporateSubAccountIpDissociateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.corporate.subAccount.ip.dissociate.$put>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<typeof client.corporate.subAccount.ip.dissociate.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutCorporateSubAccountIpDissociateMutationKey(),
    async mutationFn(
      args: InferRequestType<typeof client.corporate.subAccount.ip.dissociate.$put>,
    ) {
      return parseResponse(client.corporate.subAccount.ip.dissociate.$put(args, options))
    },
  })
}

export function usePutCorporateSubAccountIpDissociate<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.corporate.subAccount.ip.dissociate.$put>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<typeof client.corporate.subAccount.ip.dissociate.$put>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutCorporateSubAccountIpDissociateMutationOptions<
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

export function getPostCorporateSubAccountKeyMutationKey() {
  return ['corporate', '/corporate/subAccount/key', 'POST'] as const
}

export function getPostCorporateSubAccountKeyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccount.key.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.corporate.subAccount.key.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCorporateSubAccountKeyMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.corporate.subAccount.key.$post>) {
      return parseResponse(client.corporate.subAccount.key.$post(args, options))
    },
  })
}

export function usePostCorporateSubAccountKey<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccount.key.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.corporate.subAccount.key.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCorporateSubAccountKeyMutationOptions<TError, TOnMutateResult>(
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

export function getPostCorporateSubAccountSsoTokenMutationKey() {
  return ['corporate', '/corporate/subAccount/ssoToken', 'POST'] as const
}

export function getPostCorporateSubAccountSsoTokenMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccount.ssoToken.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.corporate.subAccount.ssoToken.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCorporateSubAccountSsoTokenMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.corporate.subAccount.ssoToken.$post>) {
      return parseResponse(client.corporate.subAccount.ssoToken.$post(args, options))
    },
  })
}

export function usePostCorporateSubAccountSsoToken<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.corporate.subAccount.ssoToken.$post>>
            >
          >
        >,
        TError,
        InferRequestType<typeof client.corporate.subAccount.ssoToken.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCorporateSubAccountSsoTokenMutationOptions<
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

export function getCorporateSubAccountIdQueryKey(
  args: InferRequestType<(typeof client.corporate.subAccount)[':id']['$get']>,
) {
  return ['corporate', '/corporate/subAccount/:id', args] as const
}

export function getCorporateSubAccountIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.corporate.subAccount)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.corporate.subAccount)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.corporate.subAccount)[':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCorporateSubAccountIdQueryKey>
  >({
    queryKey: getCorporateSubAccountIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.corporate.subAccount[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useCorporateSubAccountId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.corporate.subAccount)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.corporate.subAccount)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.corporate.subAccount)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateSubAccountIdQueryKey>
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
      ...getCorporateSubAccountIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCorporateSubAccountId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.corporate.subAccount)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.corporate.subAccount)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.corporate.subAccount)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateSubAccountIdQueryKey>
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
      ...getCorporateSubAccountIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCorporateSubAccountIdMutationKey() {
  return ['corporate', '/corporate/subAccount/:id', 'DELETE'] as const
}

export function getDeleteCorporateSubAccountIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.corporate.subAccount)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.corporate.subAccount)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteCorporateSubAccountIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.corporate.subAccount)[':id']['$delete']>,
    ) {
      return parseResponse(client.corporate.subAccount[':id'].$delete(args, options))
    },
  })
}

export function useDeleteCorporateSubAccountId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.corporate.subAccount)[':id']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.corporate.subAccount)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteCorporateSubAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutCorporateSubAccountIdApplicationsToggleMutationKey() {
  return ['corporate', '/corporate/subAccount/:id/applications/toggle', 'PUT'] as const
}

export function getPutCorporateSubAccountIdApplicationsToggleMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.corporate.subAccount)[':id']['applications']['toggle']['$put']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.corporate.subAccount)[':id']['applications']['toggle']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutCorporateSubAccountIdApplicationsToggleMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.corporate.subAccount)[':id']['applications']['toggle']['$put']
      >,
    ) {
      return parseResponse(
        client.corporate.subAccount[':id'].applications.toggle.$put(args, options),
      )
    },
  })
}

export function usePutCorporateSubAccountIdApplicationsToggle<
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
                    (typeof client.corporate.subAccount)[':id']['applications']['toggle']['$put']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<
          (typeof client.corporate.subAccount)[':id']['applications']['toggle']['$put']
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
  const mutationDefaults = getPutCorporateSubAccountIdApplicationsToggleMutationOptions<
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

export function getPutCorporateSubAccountIdPlanMutationKey() {
  return ['corporate', '/corporate/subAccount/:id/plan', 'PUT'] as const
}

export function getPutCorporateSubAccountIdPlanMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.corporate.subAccount)[':id']['plan']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.corporate.subAccount)[':id']['plan']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutCorporateSubAccountIdPlanMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.corporate.subAccount)[':id']['plan']['$put']>,
    ) {
      return parseResponse(client.corporate.subAccount[':id'].plan.$put(args, options))
    },
  })
}

export function usePutCorporateSubAccountIdPlan<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.corporate.subAccount)[':id']['plan']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.corporate.subAccount)[':id']['plan']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutCorporateSubAccountIdPlanMutationOptions<TError, TOnMutateResult>(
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

export function getPutCorporateSubAccountsPlanMutationKey() {
  return ['corporate', '/corporate/subAccounts/plan', 'PUT'] as const
}

export function getPutCorporateSubAccountsPlanMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccounts.plan.$put>>>
      >
    >,
    TError,
    InferRequestType<typeof client.corporate.subAccounts.plan.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutCorporateSubAccountsPlanMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.corporate.subAccounts.plan.$put>) {
      return parseResponse(client.corporate.subAccounts.plan.$put(args, options))
    },
  })
}

export function usePutCorporateSubAccountsPlan<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.corporate.subAccounts.plan.$put>>>
          >
        >,
        TError,
        InferRequestType<typeof client.corporate.subAccounts.plan.$put>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutCorporateSubAccountsPlanMutationOptions<TError, TOnMutateResult>(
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

export function getPostCorporateUserInvitationSendMutationKey() {
  return ['corporate', '/corporate/user/invitation/send', 'POST'] as const
}

export function getPostCorporateUserInvitationSendMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.corporate.user.invitation.send.$post>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.corporate.user.invitation.send.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCorporateUserInvitationSendMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.corporate.user.invitation.send.$post>) {
      return parseResponse(client.corporate.user.invitation.send.$post(args, options))
    },
  })
}

export function usePostCorporateUserInvitationSend<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.corporate.user.invitation.send.$post>>
            >
          >
        >,
        TError,
        InferRequestType<typeof client.corporate.user.invitation.send.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCorporateUserInvitationSendMutationOptions<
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

export function getPutCorporateUserInvitationActionEmailMutationKey() {
  return ['corporate', '/corporate/user/invitation/:action/:email', 'PUT'] as const
}

export function getPutCorporateUserInvitationActionEmailMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.corporate.user.invitation)[':action'][':email']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.corporate.user.invitation)[':action'][':email']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutCorporateUserInvitationActionEmailMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.corporate.user.invitation)[':action'][':email']['$put']
      >,
    ) {
      return parseResponse(
        client.corporate.user.invitation[':action'][':email'].$put(args, options),
      )
    },
  })
}

export function usePutCorporateUserInvitationActionEmail<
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
                ReturnType<(typeof client.corporate.user.invitation)[':action'][':email']['$put']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.corporate.user.invitation)[':action'][':email']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutCorporateUserInvitationActionEmailMutationOptions<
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

export function getDeleteCorporateUserRevokeEmailMutationKey() {
  return ['corporate', '/corporate/user/revoke/:email', 'DELETE'] as const
}

export function getDeleteCorporateUserRevokeEmailMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.corporate.user.revoke)[':email']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.corporate.user.revoke)[':email']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteCorporateUserRevokeEmailMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.corporate.user.revoke)[':email']['$delete']>,
    ) {
      return parseResponse(client.corporate.user.revoke[':email'].$delete(args, options))
    },
  })
}

export function useDeleteCorporateUserRevokeEmail<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.corporate.user.revoke)[':email']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.corporate.user.revoke)[':email']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteCorporateUserRevokeEmailMutationOptions<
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

export function getCorporateUserEmailPermissionsQueryKey(
  args: InferRequestType<(typeof client.corporate.user)[':email']['permissions']['$get']>,
) {
  return ['corporate', '/corporate/user/:email/permissions', args] as const
}

export function getCorporateUserEmailPermissionsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.corporate.user)[':email']['permissions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.corporate.user)[':email']['permissions']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.corporate.user)[':email']['permissions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCorporateUserEmailPermissionsQueryKey>
  >({
    queryKey: getCorporateUserEmailPermissionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.corporate.user[':email'].permissions.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useCorporateUserEmailPermissions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.corporate.user)[':email']['permissions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.corporate.user)[':email']['permissions']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.corporate.user)[':email']['permissions']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateUserEmailPermissionsQueryKey>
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
      ...getCorporateUserEmailPermissionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCorporateUserEmailPermissions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.corporate.user)[':email']['permissions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.corporate.user)[':email']['permissions']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.corporate.user)[':email']['permissions']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCorporateUserEmailPermissionsQueryKey>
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
      ...getCorporateUserEmailPermissionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCorporateUserEmailPermissionsMutationKey() {
  return ['corporate', '/corporate/user/:email/permissions', 'PUT'] as const
}

export function getPutCorporateUserEmailPermissionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.corporate.user)[':email']['permissions']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.corporate.user)[':email']['permissions']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutCorporateUserEmailPermissionsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.corporate.user)[':email']['permissions']['$put']>,
    ) {
      return parseResponse(client.corporate.user[':email'].permissions.$put(args, options))
    },
  })
}

export function usePutCorporateUserEmailPermissions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.corporate.user)[':email']['permissions']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.corporate.user)[':email']['permissions']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutCorporateUserEmailPermissionsMutationOptions<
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

export function getOrganizationActivitiesQueryKey(
  args: InferRequestType<typeof client.organization.activities.$get>,
) {
  return ['organization', '/organization/activities', args] as const
}

export function getOrganizationActivitiesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.organization.activities.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.organization.activities.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.organization.activities.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getOrganizationActivitiesQueryKey>
  >({
    queryKey: getOrganizationActivitiesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.organization.activities.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useOrganizationActivities<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.organization.activities.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.organization.activities.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.organization.activities.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getOrganizationActivitiesQueryKey>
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
      ...getOrganizationActivitiesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationActivities<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.organization.activities.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.organization.activities.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.organization.activities.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getOrganizationActivitiesQueryKey>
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
      ...getOrganizationActivitiesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationInvitedUsersQueryKey() {
  return ['organization', '/organization/invited/users'] as const
}

export function getOrganizationInvitedUsersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.organization.invited.users.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.organization.invited.users.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getOrganizationInvitedUsersQueryKey>
  >({
    queryKey: getOrganizationInvitedUsersQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.organization.invited.users.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useOrganizationInvitedUsers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.organization.invited.users.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.organization.invited.users.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getOrganizationInvitedUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationInvitedUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationInvitedUsers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.organization.invited.users.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.organization.invited.users.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getOrganizationInvitedUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationInvitedUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrganizationRolesQueryKey(
  args: InferRequestType<typeof client.organization.roles.$get>,
) {
  return ['organization', '/organization/roles', args] as const
}

export function getOrganizationRolesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.organization.roles.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.organization.roles.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.organization.roles.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getOrganizationRolesQueryKey>
  >({
    queryKey: getOrganizationRolesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.organization.roles.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useOrganizationRoles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.organization.roles.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.organization.roles.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.organization.roles.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationRolesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationRoles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.organization.roles.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.organization.roles.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.organization.roles.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationRolesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrganizationRolesMutationKey() {
  return ['organization', '/organization/roles', 'POST'] as const
}

export function getPostOrganizationRolesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.organization.roles.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.organization.roles.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationRolesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.organization.roles.$post>) {
      return parseResponse(client.organization.roles.$post(args, options))
    },
  })
}

export function usePostOrganizationRoles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.organization.roles.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.organization.roles.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostOrganizationRolesMutationOptions<TError, TOnMutateResult>(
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

export function getOrganizationRolesRoleIdQueryKey(
  args: InferRequestType<(typeof client.organization.roles)[':roleId']['$get']>,
) {
  return ['organization', '/organization/roles/:roleId', args] as const
}

export function getOrganizationRolesRoleIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.organization.roles)[':roleId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.organization.roles)[':roleId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.organization.roles)[':roleId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getOrganizationRolesRoleIdQueryKey>
  >({
    queryKey: getOrganizationRolesRoleIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.organization.roles[':roleId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useOrganizationRolesRoleId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.organization.roles)[':roleId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.organization.roles)[':roleId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.organization.roles)[':roleId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesRoleIdQueryKey>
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
      ...getOrganizationRolesRoleIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationRolesRoleId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.organization.roles)[':roleId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.organization.roles)[':roleId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.organization.roles)[':roleId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesRoleIdQueryKey>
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
      ...getOrganizationRolesRoleIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganizationRolesRoleIdMutationKey() {
  return ['organization', '/organization/roles/:roleId', 'PUT'] as const
}

export function getPutOrganizationRolesRoleIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.organization.roles)[':roleId']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.organization.roles)[':roleId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationRolesRoleIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.organization.roles)[':roleId']['$put']>,
    ) {
      return parseResponse(client.organization.roles[':roleId'].$put(args, options))
    },
  })
}

export function usePutOrganizationRolesRoleId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.organization.roles)[':roleId']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.organization.roles)[':roleId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutOrganizationRolesRoleIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOrganizationRolesRoleIdMutationKey() {
  return ['organization', '/organization/roles/:roleId', 'DELETE'] as const
}

export function getDeleteOrganizationRolesRoleIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.organization.roles)[':roleId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.organization.roles)[':roleId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationRolesRoleIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.organization.roles)[':roleId']['$delete']>,
    ) {
      return parseResponse(client.organization.roles[':roleId'].$delete(args, options))
    },
  })
}

export function useDeleteOrganizationRolesRoleId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.organization.roles)[':roleId']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.organization.roles)[':roleId']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteOrganizationRolesRoleIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutOrganizationUserInvitationRevokeEmailMutationKey() {
  return ['organization', '/organization/user/invitation/revoke/:email', 'PUT'] as const
}

export function getPutOrganizationUserInvitationRevokeEmailMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.organization.user.invitation.revoke)[':email']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.organization.user.invitation.revoke)[':email']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationUserInvitationRevokeEmailMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.organization.user.invitation.revoke)[':email']['$put']>,
    ) {
      return parseResponse(client.organization.user.invitation.revoke[':email'].$put(args, options))
    },
  })
}

export function usePutOrganizationUserInvitationRevokeEmail<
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
                ReturnType<(typeof client.organization.user.invitation.revoke)[':email']['$put']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.organization.user.invitation.revoke)[':email']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutOrganizationUserInvitationRevokeEmailMutationOptions<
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

export function getPostOrganizationUserInvitationSendMutationKey() {
  return ['organization', '/organization/user/invitation/send', 'POST'] as const
}

export function getPostOrganizationUserInvitationSendMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.organization.user.invitation.send.$post>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.organization.user.invitation.send.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationUserInvitationSendMutationKey(),
    async mutationFn(
      args: InferRequestType<typeof client.organization.user.invitation.send.$post>,
    ) {
      return parseResponse(client.organization.user.invitation.send.$post(args, options))
    },
  })
}

export function usePostOrganizationUserInvitationSend<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.organization.user.invitation.send.$post>>
            >
          >
        >,
        TError,
        InferRequestType<typeof client.organization.user.invitation.send.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostOrganizationUserInvitationSendMutationOptions<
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

export function getPutOrganizationUserInvitationActionEmailMutationKey() {
  return ['organization', '/organization/user/invitation/:action/:email', 'PUT'] as const
}

export function getPutOrganizationUserInvitationActionEmailMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.organization.user.invitation)[':action'][':email']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.organization.user.invitation)[':action'][':email']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationUserInvitationActionEmailMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.organization.user.invitation)[':action'][':email']['$put']
      >,
    ) {
      return parseResponse(
        client.organization.user.invitation[':action'][':email'].$put(args, options),
      )
    },
  })
}

export function usePutOrganizationUserInvitationActionEmail<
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
                  (typeof client.organization.user.invitation)[':action'][':email']['$put']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.organization.user.invitation)[':action'][':email']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutOrganizationUserInvitationActionEmailMutationOptions<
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

export function getPostOrganizationUserUpdatePermissionsMutationKey() {
  return ['organization', '/organization/user/update/permissions', 'POST'] as const
}

export function getPostOrganizationUserUpdatePermissionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.organization.user.update.permissions.$post>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.organization.user.update.permissions.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationUserUpdatePermissionsMutationKey(),
    async mutationFn(
      args: InferRequestType<typeof client.organization.user.update.permissions.$post>,
    ) {
      return parseResponse(client.organization.user.update.permissions.$post(args, options))
    },
  })
}

export function usePostOrganizationUserUpdatePermissions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.organization.user.update.permissions.$post>>
            >
          >
        >,
        TError,
        InferRequestType<typeof client.organization.user.update.permissions.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostOrganizationUserUpdatePermissionsMutationOptions<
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

export function getOrganizationUserEmailPermissionsQueryKey(
  args: InferRequestType<(typeof client.organization.user)[':email']['permissions']['$get']>,
) {
  return ['organization', '/organization/user/:email/permissions', args] as const
}

export function getOrganizationUserEmailPermissionsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.organization.user)[':email']['permissions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.organization.user)[':email']['permissions']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.organization.user)[':email']['permissions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getOrganizationUserEmailPermissionsQueryKey>
  >({
    queryKey: getOrganizationUserEmailPermissionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.organization.user[':email'].permissions.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useOrganizationUserEmailPermissions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.organization.user)[':email']['permissions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.organization.user)[':email']['permissions']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.organization.user)[':email']['permissions']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getOrganizationUserEmailPermissionsQueryKey>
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
      ...getOrganizationUserEmailPermissionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationUserEmailPermissions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.organization.user)[':email']['permissions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.organization.user)[':email']['permissions']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.organization.user)[':email']['permissions']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getOrganizationUserEmailPermissionsQueryKey>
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
      ...getOrganizationUserEmailPermissionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProcessesQueryKey(args: InferRequestType<typeof client.processes.$get>) {
  return ['processes', '/processes', args] as const
}

export function getProcessesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.processes.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.processes.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.processes.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getProcessesQueryKey>
  >({
    queryKey: getProcessesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.processes.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useProcesses<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.processes.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.processes.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.processes.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getProcessesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProcessesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProcesses<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.processes.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.processes.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.processes.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getProcessesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProcessesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProcessesProcessIdQueryKey(
  args: InferRequestType<(typeof client.processes)[':processId']['$get']>,
) {
  return ['processes', '/processes/:processId', args] as const
}

export function getProcessesProcessIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.processes)[':processId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.processes)[':processId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.processes)[':processId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getProcessesProcessIdQueryKey>
  >({
    queryKey: getProcessesProcessIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.processes[':processId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useProcessesProcessId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.processes)[':processId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.processes)[':processId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.processes)[':processId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getProcessesProcessIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProcessesProcessIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProcessesProcessId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.processes)[':processId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.processes)[':processId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.processes)[':processId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getProcessesProcessIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProcessesProcessIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSendersQueryKey(args: InferRequestType<typeof client.senders.$get>) {
  return ['senders', '/senders', args] as const
}

export function getSendersQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.senders.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getSendersQueryKey>
  >({
    queryKey: getSendersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.senders.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useSenders<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.senders.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getSendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSendersQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSenders<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.senders.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getSendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSendersQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSendersMutationKey() {
  return ['senders', '/senders', 'POST'] as const
}

export function getPostSendersMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.$post>>>>>,
    TError,
    InferRequestType<typeof client.senders.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostSendersMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.senders.$post>) {
      return parseResponse(client.senders.$post(args, options))
    },
  })
}

export function usePostSenders<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.$post>>>>>,
        TError,
        InferRequestType<typeof client.senders.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSendersMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSendersDomainsQueryKey() {
  return ['senders', '/senders/domains'] as const
}

export function getSendersDomainsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.domains.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.domains.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getSendersDomainsQueryKey>
  >({
    queryKey: getSendersDomainsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.senders.domains.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useSendersDomains<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.domains.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.domains.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSendersDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSendersDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSendersDomains<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.domains.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.domains.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSendersDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSendersDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSendersDomainsMutationKey() {
  return ['senders', '/senders/domains', 'POST'] as const
}

export function getPostSendersDomainsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.domains.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.senders.domains.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostSendersDomainsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.senders.domains.$post>) {
      return parseResponse(client.senders.domains.$post(args, options))
    },
  })
}

export function usePostSendersDomains<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.domains.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.senders.domains.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSendersDomainsMutationOptions<TError, TOnMutateResult>(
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

export function getSendersDomainsDomainNameQueryKey(
  args: InferRequestType<(typeof client.senders.domains)[':domainName']['$get']>,
) {
  return ['senders', '/senders/domains/:domainName', args] as const
}

export function getSendersDomainsDomainNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.senders.domains)[':domainName']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.senders.domains)[':domainName']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.senders.domains)[':domainName']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSendersDomainsDomainNameQueryKey>
  >({
    queryKey: getSendersDomainsDomainNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.senders.domains[':domainName'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useSendersDomainsDomainName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.senders.domains)[':domainName']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.senders.domains)[':domainName']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.senders.domains)[':domainName']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSendersDomainsDomainNameQueryKey>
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
      ...getSendersDomainsDomainNameQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSendersDomainsDomainName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.senders.domains)[':domainName']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.senders.domains)[':domainName']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.senders.domains)[':domainName']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSendersDomainsDomainNameQueryKey>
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
      ...getSendersDomainsDomainNameQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSendersDomainsDomainNameMutationKey() {
  return ['senders', '/senders/domains/:domainName', 'DELETE'] as const
}

export function getDeleteSendersDomainsDomainNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.senders.domains)[':domainName']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.senders.domains)[':domainName']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteSendersDomainsDomainNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.senders.domains)[':domainName']['$delete']>,
    ) {
      return parseResponse(client.senders.domains[':domainName'].$delete(args, options))
    },
  })
}

export function useDeleteSendersDomainsDomainName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.senders.domains)[':domainName']['$delete']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.senders.domains)[':domainName']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteSendersDomainsDomainNameMutationOptions<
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

export function getPutSendersDomainsDomainNameAuthenticateMutationKey() {
  return ['senders', '/senders/domains/:domainName/authenticate', 'PUT'] as const
}

export function getPutSendersDomainsDomainNameAuthenticateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.senders.domains)[':domainName']['authenticate']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.senders.domains)[':domainName']['authenticate']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutSendersDomainsDomainNameAuthenticateMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.senders.domains)[':domainName']['authenticate']['$put']
      >,
    ) {
      return parseResponse(client.senders.domains[':domainName'].authenticate.$put(args, options))
    },
  })
}

export function usePutSendersDomainsDomainNameAuthenticate<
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
                ReturnType<(typeof client.senders.domains)[':domainName']['authenticate']['$put']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.senders.domains)[':domainName']['authenticate']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutSendersDomainsDomainNameAuthenticateMutationOptions<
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

export function getSendersIpsQueryKey() {
  return ['senders', '/senders/ips'] as const
}

export function getSendersIpsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.ips.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.ips.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getSendersIpsQueryKey>
  >({
    queryKey: getSendersIpsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.senders.ips.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useSendersIps<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.ips.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.ips.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSendersIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSendersIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSendersIps<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.ips.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.senders.ips.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSendersIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSendersIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSendersSenderIdMutationKey() {
  return ['senders', '/senders/:senderId', 'PUT'] as const
}

export function getPutSendersSenderIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.senders)[':senderId']['$put']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.senders)[':senderId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutSendersSenderIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.senders)[':senderId']['$put']>) {
      return parseResponse(client.senders[':senderId'].$put(args, options))
    },
  })
}

export function usePutSendersSenderId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.senders)[':senderId']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.senders)[':senderId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutSendersSenderIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSendersSenderIdMutationKey() {
  return ['senders', '/senders/:senderId', 'DELETE'] as const
}

export function getDeleteSendersSenderIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.senders)[':senderId']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.senders)[':senderId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteSendersSenderIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.senders)[':senderId']['$delete']>) {
      return parseResponse(client.senders[':senderId'].$delete(args, options))
    },
  })
}

export function useDeleteSendersSenderId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.senders)[':senderId']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.senders)[':senderId']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteSendersSenderIdMutationOptions<TError, TOnMutateResult>(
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

export function getSendersSenderIdIpsQueryKey(
  args: InferRequestType<(typeof client.senders)[':senderId']['ips']['$get']>,
) {
  return ['senders', '/senders/:senderId/ips', args] as const
}

export function getSendersSenderIdIpsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.senders)[':senderId']['ips']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.senders)[':senderId']['ips']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.senders)[':senderId']['ips']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSendersSenderIdIpsQueryKey>
  >({
    queryKey: getSendersSenderIdIpsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.senders[':senderId'].ips.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useSendersSenderIdIps<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.senders)[':senderId']['ips']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.senders)[':senderId']['ips']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.senders)[':senderId']['ips']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSendersSenderIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSendersSenderIdIpsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSendersSenderIdIps<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.senders)[':senderId']['ips']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.senders)[':senderId']['ips']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.senders)[':senderId']['ips']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSendersSenderIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSendersSenderIdIpsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSendersSenderIdValidateMutationKey() {
  return ['senders', '/senders/:senderId/validate', 'PUT'] as const
}

export function getPutSendersSenderIdValidateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.senders)[':senderId']['validate']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.senders)[':senderId']['validate']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutSendersSenderIdValidateMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.senders)[':senderId']['validate']['$put']>,
    ) {
      return parseResponse(client.senders[':senderId'].validate.$put(args, options))
    },
  })
}

export function usePutSendersSenderIdValidate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.senders)[':senderId']['validate']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.senders)[':senderId']['validate']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutSendersSenderIdValidateMutationOptions<TError, TOnMutateResult>(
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

export function getWebhooksQueryKey(args: InferRequestType<typeof client.webhooks.$get>) {
  return ['webhooks', '/webhooks', args] as const
}

export function getWebhooksQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.webhooks.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.webhooks.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.webhooks.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.webhooks.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useWebhooks<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.webhooks.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.webhooks.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.webhooks.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooks<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.webhooks.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.webhooks.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.webhooks.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.webhooks.$post>>>>>,
    TError,
    InferRequestType<typeof client.webhooks.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.webhooks.$post>) {
      return parseResponse(client.webhooks.$post(args, options))
    },
  })
}

export function usePostWebhooks<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.webhooks.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.webhooks.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksExportMutationKey() {
  return ['webhooks', '/webhooks/export', 'POST'] as const
}

export function getPostWebhooksExportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.webhooks.export.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.webhooks.export.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksExportMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.webhooks.export.$post>) {
      return parseResponse(client.webhooks.export.$post(args, options))
    },
  })
}

export function usePostWebhooksExport<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.webhooks.export.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.webhooks.export.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostWebhooksExportMutationOptions<TError, TOnMutateResult>(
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

export function getWebhooksWebhookIdQueryKey(
  args: InferRequestType<(typeof client.webhooks)[':webhookId']['$get']>,
) {
  return ['webhooks', '/webhooks/:webhookId', args] as const
}

export function getWebhooksWebhookIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.webhooks)[':webhookId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.webhooks)[':webhookId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.webhooks)[':webhookId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdQueryKey>
  >({
    queryKey: getWebhooksWebhookIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.webhooks[':webhookId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useWebhooksWebhookId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.webhooks)[':webhookId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.webhooks)[':webhookId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.webhooks)[':webhookId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.webhooks)[':webhookId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.webhooks)[':webhookId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.webhooks)[':webhookId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/:webhookId', 'PUT'] as const
}

export function getPutWebhooksWebhookIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.webhooks)[':webhookId']['$put']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.webhooks)[':webhookId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksWebhookIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.webhooks)[':webhookId']['$put']>) {
      return parseResponse(client.webhooks[':webhookId'].$put(args, options))
    },
  })
}

export function usePutWebhooksWebhookId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.webhooks)[':webhookId']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.webhooks)[':webhookId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/:webhookId', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.webhooks)[':webhookId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.webhooks)[':webhookId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksWebhookIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.webhooks)[':webhookId']['$delete']>) {
      return parseResponse(client.webhooks[':webhookId'].$delete(args, options))
    },
  })
}

export function useDeleteWebhooksWebhookId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.webhooks)[':webhookId']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.webhooks)[':webhookId']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getFeedsQueryKey(args: InferRequestType<typeof client.feeds.$get>) {
  return ['feeds', '/feeds', args] as const
}

export function getFeedsQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.feeds.$get>>>>>,
  TError = DefaultError,
>(args: InferRequestType<typeof client.feeds.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.feeds.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getFeedsQueryKey>
  >({
    queryKey: getFeedsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.feeds.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useFeeds<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.feeds.$get>>>>>,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.feeds.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.feeds.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getFeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeeds<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.feeds.$get>>>>>,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.feeds.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.feeds.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getFeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFeedsMutationKey() {
  return ['feeds', '/feeds', 'POST'] as const
}

export function getPostFeedsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.feeds.$post>>>>>,
    TError,
    InferRequestType<typeof client.feeds.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostFeedsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.feeds.$post>) {
      return parseResponse(client.feeds.$post(args, options))
    },
  })
}

export function usePostFeeds<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.feeds.$post>>>>>,
        TError,
        InferRequestType<typeof client.feeds.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostFeedsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFeedsUuidQueryKey(
  args: InferRequestType<(typeof client.feeds)[':uuid']['$get']>,
) {
  return ['feeds', '/feeds/:uuid', args] as const
}

export function getFeedsUuidQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.feeds)[':uuid']['$get']>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<(typeof client.feeds)[':uuid']['$get']>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.feeds)[':uuid']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getFeedsUuidQueryKey>
  >({
    queryKey: getFeedsUuidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.feeds[':uuid'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useFeedsUuid<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.feeds)[':uuid']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.feeds)[':uuid']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.feeds)[':uuid']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getFeedsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedsUuidQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeedsUuid<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.feeds)[':uuid']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.feeds)[':uuid']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.feeds)[':uuid']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getFeedsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedsUuidQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFeedsUuidMutationKey() {
  return ['feeds', '/feeds/:uuid', 'PUT'] as const
}

export function getPutFeedsUuidMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.feeds)[':uuid']['$put']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.feeds)[':uuid']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutFeedsUuidMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.feeds)[':uuid']['$put']>) {
      return parseResponse(client.feeds[':uuid'].$put(args, options))
    },
  })
}

export function usePutFeedsUuid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.feeds)[':uuid']['$put']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.feeds)[':uuid']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutFeedsUuidMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFeedsUuidMutationKey() {
  return ['feeds', '/feeds/:uuid', 'DELETE'] as const
}

export function getDeleteFeedsUuidMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.feeds)[':uuid']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.feeds)[':uuid']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteFeedsUuidMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.feeds)[':uuid']['$delete']>) {
      return parseResponse(client.feeds[':uuid'].$delete(args, options))
    },
  })
}

export function useDeleteFeedsUuid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.feeds)[':uuid']['$delete']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.feeds)[':uuid']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteFeedsUuidMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostObjectsObjectTypeBatchUpsertMutationKey() {
  return ['objects', '/objects/:object_type/batch/upsert', 'POST'] as const
}

export function getPostObjectsObjectTypeBatchUpsertMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.objects)[':object_type']['batch']['upsert']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.objects)[':object_type']['batch']['upsert']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostObjectsObjectTypeBatchUpsertMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.objects)[':object_type']['batch']['upsert']['$post']>,
    ) {
      return parseResponse(client.objects[':object_type'].batch.upsert.$post(args, options))
    },
  })
}

export function usePostObjectsObjectTypeBatchUpsert<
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
                ReturnType<(typeof client.objects)[':object_type']['batch']['upsert']['$post']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.objects)[':object_type']['batch']['upsert']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostObjectsObjectTypeBatchUpsertMutationOptions<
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

export function getObjectsObjectTypeRecordsQueryKey(
  args: InferRequestType<(typeof client.objects)[':object_type']['records']['$get']>,
) {
  return ['objects', '/objects/:object_type/records', args] as const
}

export function getObjectsObjectTypeRecordsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.objects)[':object_type']['records']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.objects)[':object_type']['records']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.objects)[':object_type']['records']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getObjectsObjectTypeRecordsQueryKey>
  >({
    queryKey: getObjectsObjectTypeRecordsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.objects[':object_type'].records.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useObjectsObjectTypeRecords<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.objects)[':object_type']['records']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.objects)[':object_type']['records']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.objects)[':object_type']['records']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getObjectsObjectTypeRecordsQueryKey>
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
      ...getObjectsObjectTypeRecordsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseObjectsObjectTypeRecords<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.objects)[':object_type']['records']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.objects)[':object_type']['records']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.objects)[':object_type']['records']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getObjectsObjectTypeRecordsQueryKey>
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
      ...getObjectsObjectTypeRecordsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostObjectsObjectTypeBatchDeleteMutationKey() {
  return ['objects', '/objects/:object_type/batch/delete', 'POST'] as const
}

export function getPostObjectsObjectTypeBatchDeleteMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.objects)[':object_type']['batch']['delete']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.objects)[':object_type']['batch']['delete']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostObjectsObjectTypeBatchDeleteMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.objects)[':object_type']['batch']['delete']['$post']>,
    ) {
      return parseResponse(client.objects[':object_type'].batch.delete.$post(args, options))
    },
  })
}

export function usePostObjectsObjectTypeBatchDelete<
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
                ReturnType<(typeof client.objects)[':object_type']['batch']['delete']['$post']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.objects)[':object_type']['batch']['delete']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostObjectsObjectTypeBatchDeleteMutationOptions<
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

export function getObjectsObjectTypeAssociatedRecordsQueryKey(
  args: InferRequestType<(typeof client.objects)[':object_type']['associated-records']['$get']>,
) {
  return ['objects', '/objects/:object_type/associated-records', args] as const
}

export function getObjectsObjectTypeAssociatedRecordsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.objects)[':object_type']['associated-records']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.objects)[':object_type']['associated-records']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.objects)[':object_type']['associated-records']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getObjectsObjectTypeAssociatedRecordsQueryKey>
  >({
    queryKey: getObjectsObjectTypeAssociatedRecordsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.objects[':object_type']['associated-records'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useObjectsObjectTypeAssociatedRecords<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.objects)[':object_type']['associated-records']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.objects)[':object_type']['associated-records']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.objects)[':object_type']['associated-records']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getObjectsObjectTypeAssociatedRecordsQueryKey>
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
      ...getObjectsObjectTypeAssociatedRecordsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseObjectsObjectTypeAssociatedRecords<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.objects)[':object_type']['associated-records']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.objects)[':object_type']['associated-records']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.objects)[':object_type']['associated-records']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getObjectsObjectTypeAssociatedRecordsQueryKey>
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
      ...getObjectsObjectTypeAssociatedRecordsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContactsQueryKey(args: InferRequestType<typeof client.contacts.$get>) {
  return ['contacts', '/contacts', args] as const
}

export function getContactsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.contacts.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getContactsQueryKey>
  >({
    queryKey: getContactsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useContacts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.contacts.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContacts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.contacts.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactsMutationKey() {
  return ['contacts', '/contacts', 'POST'] as const
}

export function getPostContactsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.$post>>>>>
    | undefined,
    TError,
    InferRequestType<typeof client.contacts.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostContactsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.contacts.$post>) {
      return parseResponse(client.contacts.$post(args, options))
    },
  })
}

export function usePostContacts<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.$post>>>>
          >
        | undefined,
        TError,
        InferRequestType<typeof client.contacts.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostContactsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsAttributesQueryKey() {
  return ['contacts', '/contacts/attributes'] as const
}

export function getContactsAttributesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.attributes.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.attributes.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getContactsAttributesQueryKey>
  >({
    queryKey: getContactsAttributesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts.attributes.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useContactsAttributes<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.attributes.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.contacts.attributes.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsAttributes<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.attributes.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.contacts.attributes.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutContactsAttributesAttributeCategoryAttributeNameMutationKey() {
  return ['contacts', '/contacts/attributes/:attributeCategory/:attributeName', 'PUT'] as const
}

export function getPutContactsAttributesAttributeCategoryAttributeNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$put']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutContactsAttributesAttributeCategoryAttributeNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$put']
      >,
    ) {
      return parseResponse(
        client.contacts.attributes[':attributeCategory'][':attributeName'].$put(args, options),
      )
    },
  })
}

export function usePutContactsAttributesAttributeCategoryAttributeName<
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
                    (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$put']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<
          (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$put']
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
  const mutationDefaults = getPutContactsAttributesAttributeCategoryAttributeNameMutationOptions<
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

export function getPostContactsAttributesAttributeCategoryAttributeNameMutationKey() {
  return ['contacts', '/contacts/attributes/:attributeCategory/:attributeName', 'POST'] as const
}

export function getPostContactsAttributesAttributeCategoryAttributeNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostContactsAttributesAttributeCategoryAttributeNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$post']
      >,
    ) {
      return parseResponse(
        client.contacts.attributes[':attributeCategory'][':attributeName'].$post(args, options),
      )
    },
  })
}

export function usePostContactsAttributesAttributeCategoryAttributeName<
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
                  (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$post']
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
  const mutationDefaults = getPostContactsAttributesAttributeCategoryAttributeNameMutationOptions<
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

export function getDeleteContactsAttributesAttributeCategoryAttributeNameMutationKey() {
  return ['contacts', '/contacts/attributes/:attributeCategory/:attributeName', 'DELETE'] as const
}

export function getDeleteContactsAttributesAttributeCategoryAttributeNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsAttributesAttributeCategoryAttributeNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$delete']
      >,
    ) {
      return parseResponse(
        client.contacts.attributes[':attributeCategory'][':attributeName'].$delete(args, options),
      )
    },
  })
}

export function useDeleteContactsAttributesAttributeCategoryAttributeName<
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
                    (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$delete']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<
          (typeof client.contacts.attributes)[':attributeCategory'][':attributeName']['$delete']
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
  const mutationDefaults = getDeleteContactsAttributesAttributeCategoryAttributeNameMutationOptions<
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

export function getDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionMutationKey() {
  return [
    'contacts',
    '/contacts/attributes/:attributeType/:multipleChoiceAttribute/:multipleChoiceAttributeOption',
    'DELETE',
  ] as const
}

export function getDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.contacts.attributes)[':attributeType'][':multipleChoiceAttribute'][':multipleChoiceAttributeOption']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.contacts.attributes)[':attributeType'][':multipleChoiceAttribute'][':multipleChoiceAttributeOption']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey:
      getDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.contacts.attributes)[':attributeType'][':multipleChoiceAttribute'][':multipleChoiceAttributeOption']['$delete']
      >,
    ) {
      return parseResponse(
        client.contacts.attributes[':attributeType'][':multipleChoiceAttribute'][
          ':multipleChoiceAttributeOption'
        ].$delete(args, options),
      )
    },
  })
}

export function useDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOption<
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
                    (typeof client.contacts.attributes)[':attributeType'][':multipleChoiceAttribute'][':multipleChoiceAttributeOption']['$delete']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<
          (typeof client.contacts.attributes)[':attributeType'][':multipleChoiceAttribute'][':multipleChoiceAttributeOption']['$delete']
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
    getDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionMutationOptions<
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

export function getPostContactsBatchMutationKey() {
  return ['contacts', '/contacts/batch', 'POST'] as const
}

export function getPostContactsBatchMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.batch.$post>>>>
      >
    | undefined,
    TError,
    InferRequestType<typeof client.contacts.batch.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostContactsBatchMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.contacts.batch.$post>) {
      return parseResponse(client.contacts.batch.$post(args, options))
    },
  })
}

export function usePostContactsBatch<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.contacts.batch.$post>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<typeof client.contacts.batch.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostContactsBatchMutationOptions<TError, TOnMutateResult>(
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

export function getPostContactsDoubleOptinConfirmationMutationKey() {
  return ['contacts', '/contacts/doubleOptinConfirmation', 'POST'] as const
}

export function getPostContactsDoubleOptinConfirmationMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.contacts.doubleOptinConfirmation.$post>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<typeof client.contacts.doubleOptinConfirmation.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostContactsDoubleOptinConfirmationMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.contacts.doubleOptinConfirmation.$post>) {
      return parseResponse(client.contacts.doubleOptinConfirmation.$post(args, options))
    },
  })
}

export function usePostContactsDoubleOptinConfirmation<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.contacts.doubleOptinConfirmation.$post>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<typeof client.contacts.doubleOptinConfirmation.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostContactsDoubleOptinConfirmationMutationOptions<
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

export function getPostContactsExportMutationKey() {
  return ['contacts', '/contacts/export', 'POST'] as const
}

export function getPostContactsExportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.export.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.contacts.export.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostContactsExportMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.contacts.export.$post>) {
      return parseResponse(client.contacts.export.$post(args, options))
    },
  })
}

export function usePostContactsExport<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.export.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.contacts.export.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostContactsExportMutationOptions<TError, TOnMutateResult>(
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

export function getContactsFoldersQueryKey(
  args: InferRequestType<typeof client.contacts.folders.$get>,
) {
  return ['contacts', '/contacts/folders', args] as const
}

export function getContactsFoldersQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.folders.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.contacts.folders.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.folders.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getContactsFoldersQueryKey>
  >({
    queryKey: getContactsFoldersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts.folders.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useContactsFolders<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.folders.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.contacts.folders.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.folders.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getContactsFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsFoldersQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsFolders<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.folders.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.contacts.folders.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.folders.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getContactsFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsFoldersQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactsFoldersMutationKey() {
  return ['contacts', '/contacts/folders', 'POST'] as const
}

export function getPostContactsFoldersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.folders.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.contacts.folders.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostContactsFoldersMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.contacts.folders.$post>) {
      return parseResponse(client.contacts.folders.$post(args, options))
    },
  })
}

export function usePostContactsFolders<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.contacts.folders.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.contacts.folders.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostContactsFoldersMutationOptions<TError, TOnMutateResult>(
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

export function getContactsFoldersFolderIdQueryKey(
  args: InferRequestType<(typeof client.contacts.folders)[':folderId']['$get']>,
) {
  return ['contacts', '/contacts/folders/:folderId', args] as const
}

export function getContactsFoldersFolderIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.folders)[':folderId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getContactsFoldersFolderIdQueryKey>
  >({
    queryKey: getContactsFoldersFolderIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts.folders[':folderId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useContactsFoldersFolderId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.folders)[':folderId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsFoldersFolderIdQueryKey>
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
      ...getContactsFoldersFolderIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsFoldersFolderId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.folders)[':folderId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsFoldersFolderIdQueryKey>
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
      ...getContactsFoldersFolderIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutContactsFoldersFolderIdMutationKey() {
  return ['contacts', '/contacts/folders/:folderId', 'PUT'] as const
}

export function getPutContactsFoldersFolderIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.contacts.folders)[':folderId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutContactsFoldersFolderIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.contacts.folders)[':folderId']['$put']>,
    ) {
      return parseResponse(client.contacts.folders[':folderId'].$put(args, options))
    },
  })
}

export function usePutContactsFoldersFolderId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.contacts.folders)[':folderId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutContactsFoldersFolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteContactsFoldersFolderIdMutationKey() {
  return ['contacts', '/contacts/folders/:folderId', 'DELETE'] as const
}

export function getDeleteContactsFoldersFolderIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.contacts.folders)[':folderId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsFoldersFolderIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.contacts.folders)[':folderId']['$delete']>,
    ) {
      return parseResponse(client.contacts.folders[':folderId'].$delete(args, options))
    },
  })
}

export function useDeleteContactsFoldersFolderId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.contacts.folders)[':folderId']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteContactsFoldersFolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getContactsFoldersFolderIdListsQueryKey(
  args: InferRequestType<(typeof client.contacts.folders)[':folderId']['lists']['$get']>,
) {
  return ['contacts', '/contacts/folders/:folderId/lists', args] as const
}

export function getContactsFoldersFolderIdListsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['lists']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.folders)[':folderId']['lists']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['lists']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getContactsFoldersFolderIdListsQueryKey>
  >({
    queryKey: getContactsFoldersFolderIdListsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts.folders[':folderId'].lists.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useContactsFoldersFolderIdLists<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['lists']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.folders)[':folderId']['lists']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['lists']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsFoldersFolderIdListsQueryKey>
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
      ...getContactsFoldersFolderIdListsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsFoldersFolderIdLists<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['lists']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.folders)[':folderId']['lists']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts.folders)[':folderId']['lists']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsFoldersFolderIdListsQueryKey>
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
      ...getContactsFoldersFolderIdListsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactsImportMutationKey() {
  return ['contacts', '/contacts/import', 'POST'] as const
}

export function getPostContactsImportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.import.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.contacts.import.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostContactsImportMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.contacts.import.$post>) {
      return parseResponse(client.contacts.import.$post(args, options))
    },
  })
}

export function usePostContactsImport<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.import.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.contacts.import.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostContactsImportMutationOptions<TError, TOnMutateResult>(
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

export function getContactsListsQueryKey(
  args: InferRequestType<typeof client.contacts.lists.$get>,
) {
  return ['contacts', '/contacts/lists', args] as const
}

export function getContactsListsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.lists.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.contacts.lists.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.lists.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getContactsListsQueryKey>
  >({
    queryKey: getContactsListsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts.lists.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useContactsLists<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.lists.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.contacts.lists.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.lists.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getContactsListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsListsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsLists<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.lists.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.contacts.lists.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.lists.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getContactsListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsListsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactsListsMutationKey() {
  return ['contacts', '/contacts/lists', 'POST'] as const
}

export function getPostContactsListsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.lists.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.contacts.lists.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostContactsListsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.contacts.lists.$post>) {
      return parseResponse(client.contacts.lists.$post(args, options))
    },
  })
}

export function usePostContactsLists<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.lists.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.contacts.lists.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostContactsListsMutationOptions<TError, TOnMutateResult>(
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

export function getContactsListsListIdQueryKey(
  args: InferRequestType<(typeof client.contacts.lists)[':listId']['$get']>,
) {
  return ['contacts', '/contacts/lists/:listId', args] as const
}

export function getContactsListsListIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.lists)[':listId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getContactsListsListIdQueryKey>
  >({
    queryKey: getContactsListsListIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts.lists[':listId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useContactsListsListId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.lists)[':listId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsListsListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsListsListIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsListsListId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.lists)[':listId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsListsListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsListsListIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutContactsListsListIdMutationKey() {
  return ['contacts', '/contacts/lists/:listId', 'PUT'] as const
}

export function getPutContactsListsListIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.contacts.lists)[':listId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutContactsListsListIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.contacts.lists)[':listId']['$put']>) {
      return parseResponse(client.contacts.lists[':listId'].$put(args, options))
    },
  })
}

export function usePutContactsListsListId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.contacts.lists)[':listId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutContactsListsListIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteContactsListsListIdMutationKey() {
  return ['contacts', '/contacts/lists/:listId', 'DELETE'] as const
}

export function getDeleteContactsListsListIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.contacts.lists)[':listId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsListsListIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.contacts.lists)[':listId']['$delete']>) {
      return parseResponse(client.contacts.lists[':listId'].$delete(args, options))
    },
  })
}

export function useDeleteContactsListsListId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.contacts.lists)[':listId']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteContactsListsListIdMutationOptions<TError, TOnMutateResult>(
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

export function getContactsListsListIdContactsQueryKey(
  args: InferRequestType<(typeof client.contacts.lists)[':listId']['contacts']['$get']>,
) {
  return ['contacts', '/contacts/lists/:listId/contacts', args] as const
}

export function getContactsListsListIdContactsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['contacts']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.lists)[':listId']['contacts']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['contacts']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getContactsListsListIdContactsQueryKey>
  >({
    queryKey: getContactsListsListIdContactsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts.lists[':listId'].contacts.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useContactsListsListIdContacts<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['contacts']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.lists)[':listId']['contacts']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['contacts']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsListsListIdContactsQueryKey>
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
      ...getContactsListsListIdContactsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsListsListIdContacts<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['contacts']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts.lists)[':listId']['contacts']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['contacts']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsListsListIdContactsQueryKey>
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
      ...getContactsListsListIdContactsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactsListsListIdContactsAddMutationKey() {
  return ['contacts', '/contacts/lists/:listId/contacts/add', 'POST'] as const
}

export function getPostContactsListsListIdContactsAddMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.contacts.lists)[':listId']['contacts']['add']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.contacts.lists)[':listId']['contacts']['add']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostContactsListsListIdContactsAddMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.contacts.lists)[':listId']['contacts']['add']['$post']>,
    ) {
      return parseResponse(client.contacts.lists[':listId'].contacts.add.$post(args, options))
    },
  })
}

export function usePostContactsListsListIdContactsAdd<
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
                ReturnType<(typeof client.contacts.lists)[':listId']['contacts']['add']['$post']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.contacts.lists)[':listId']['contacts']['add']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostContactsListsListIdContactsAddMutationOptions<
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

export function getPostContactsListsListIdContactsRemoveMutationKey() {
  return ['contacts', '/contacts/lists/:listId/contacts/remove', 'POST'] as const
}

export function getPostContactsListsListIdContactsRemoveMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.contacts.lists)[':listId']['contacts']['remove']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.contacts.lists)[':listId']['contacts']['remove']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostContactsListsListIdContactsRemoveMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.contacts.lists)[':listId']['contacts']['remove']['$post']
      >,
    ) {
      return parseResponse(client.contacts.lists[':listId'].contacts.remove.$post(args, options))
    },
  })
}

export function usePostContactsListsListIdContactsRemove<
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
                ReturnType<(typeof client.contacts.lists)[':listId']['contacts']['remove']['$post']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.contacts.lists)[':listId']['contacts']['remove']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostContactsListsListIdContactsRemoveMutationOptions<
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

export function getContactsSegmentsQueryKey(
  args: InferRequestType<typeof client.contacts.segments.$get>,
) {
  return ['contacts', '/contacts/segments', args] as const
}

export function getContactsSegmentsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.segments.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.contacts.segments.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.segments.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getContactsSegmentsQueryKey>
  >({
    queryKey: getContactsSegmentsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts.segments.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useContactsSegments<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.segments.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.contacts.segments.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.contacts.segments.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsSegmentsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsSegments<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.contacts.segments.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.contacts.segments.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.contacts.segments.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsSegmentsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactsConsentGroupsQueryKey(
  args: InferRequestType<(typeof client.contacts)['consent-groups']['$get']>,
) {
  return ['contacts', '/contacts/consent-groups', args] as const
}

export function getContactsConsentGroupsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.contacts)['consent-groups']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)['consent-groups']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.contacts)['consent-groups']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getContactsConsentGroupsQueryKey>
  >({
    queryKey: getContactsConsentGroupsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts['consent-groups'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useContactsConsentGroups<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.contacts)['consent-groups']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)['consent-groups']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts)['consent-groups']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsConsentGroupsQueryKey>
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
      ...getContactsConsentGroupsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsConsentGroups<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.contacts)['consent-groups']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)['consent-groups']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts)['consent-groups']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsConsentGroupsQueryKey>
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
      ...getContactsConsentGroupsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactsConsentGroupsMutationKey() {
  return ['contacts', '/contacts/consent-groups', 'POST'] as const
}

export function getPostContactsConsentGroupsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.contacts)['consent-groups']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.contacts)['consent-groups']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostContactsConsentGroupsMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.contacts)['consent-groups']['$post']>) {
      return parseResponse(client.contacts['consent-groups'].$post(args, options))
    },
  })
}

export function usePostContactsConsentGroups<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts)['consent-groups']['$post']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.contacts)['consent-groups']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostContactsConsentGroupsMutationOptions<TError, TOnMutateResult>(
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

export function getContactsConsentGroupsIdQueryKey(
  args: InferRequestType<(typeof client.contacts)['consent-groups'][':id']['$get']>,
) {
  return ['contacts', '/contacts/consent-groups/:id', args] as const
}

export function getContactsConsentGroupsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts)['consent-groups'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)['consent-groups'][':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.contacts)['consent-groups'][':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getContactsConsentGroupsIdQueryKey>
  >({
    queryKey: getContactsConsentGroupsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts['consent-groups'][':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useContactsConsentGroupsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts)['consent-groups'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)['consent-groups'][':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts)['consent-groups'][':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsConsentGroupsIdQueryKey>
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
      ...getContactsConsentGroupsIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsConsentGroupsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts)['consent-groups'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)['consent-groups'][':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts)['consent-groups'][':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsConsentGroupsIdQueryKey>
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
      ...getContactsConsentGroupsIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutContactsConsentGroupsIdMutationKey() {
  return ['contacts', '/contacts/consent-groups/:id', 'PUT'] as const
}

export function getPutContactsConsentGroupsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.contacts)['consent-groups'][':id']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.contacts)['consent-groups'][':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutContactsConsentGroupsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.contacts)['consent-groups'][':id']['$put']>,
    ) {
      return parseResponse(client.contacts['consent-groups'][':id'].$put(args, options))
    },
  })
}

export function usePutContactsConsentGroupsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts)['consent-groups'][':id']['$put']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.contacts)['consent-groups'][':id']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutContactsConsentGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteContactsConsentGroupsIdMutationKey() {
  return ['contacts', '/contacts/consent-groups/:id', 'DELETE'] as const
}

export function getDeleteContactsConsentGroupsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.contacts)['consent-groups'][':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.contacts)['consent-groups'][':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsConsentGroupsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.contacts)['consent-groups'][':id']['$delete']>,
    ) {
      return parseResponse(client.contacts['consent-groups'][':id'].$delete(args, options))
    },
  })
}

export function useDeleteContactsConsentGroupsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.contacts)['consent-groups'][':id']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.contacts)['consent-groups'][':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteContactsConsentGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getContactsIdentifierQueryKey(
  args: InferRequestType<(typeof client.contacts)[':identifier']['$get']>,
) {
  return ['contacts', '/contacts/:identifier', args] as const
}

export function getContactsIdentifierQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.contacts)[':identifier']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)[':identifier']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.contacts)[':identifier']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getContactsIdentifierQueryKey>
  >({
    queryKey: getContactsIdentifierQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts[':identifier'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useContactsIdentifier<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.contacts)[':identifier']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)[':identifier']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts)[':identifier']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsIdentifierQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsIdentifier<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.contacts)[':identifier']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)[':identifier']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts)[':identifier']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsIdentifierQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutContactsIdentifierMutationKey() {
  return ['contacts', '/contacts/:identifier', 'PUT'] as const
}

export function getPutContactsIdentifierMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.contacts)[':identifier']['$put']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.contacts)[':identifier']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutContactsIdentifierMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.contacts)[':identifier']['$put']>) {
      return parseResponse(client.contacts[':identifier'].$put(args, options))
    },
  })
}

export function usePutContactsIdentifier<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.contacts)[':identifier']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.contacts)[':identifier']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutContactsIdentifierMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteContactsIdentifierMutationKey() {
  return ['contacts', '/contacts/:identifier', 'DELETE'] as const
}

export function getDeleteContactsIdentifierMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.contacts)[':identifier']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.contacts)[':identifier']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsIdentifierMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.contacts)[':identifier']['$delete']>) {
      return parseResponse(client.contacts[':identifier'].$delete(args, options))
    },
  })
}

export function useDeleteContactsIdentifier<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.contacts)[':identifier']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.contacts)[':identifier']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteContactsIdentifierMutationOptions<TError, TOnMutateResult>(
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

export function getContactsIdentifierCampaignStatsQueryKey(
  args: InferRequestType<(typeof client.contacts)[':identifier']['campaignStats']['$get']>,
) {
  return ['contacts', '/contacts/:identifier/campaignStats', args] as const
}

export function getContactsIdentifierCampaignStatsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts)[':identifier']['campaignStats']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)[':identifier']['campaignStats']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.contacts)[':identifier']['campaignStats']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getContactsIdentifierCampaignStatsQueryKey>
  >({
    queryKey: getContactsIdentifierCampaignStatsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.contacts[':identifier'].campaignStats.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useContactsIdentifierCampaignStats<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts)[':identifier']['campaignStats']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)[':identifier']['campaignStats']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts)[':identifier']['campaignStats']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsIdentifierCampaignStatsQueryKey>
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
      ...getContactsIdentifierCampaignStatsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsIdentifierCampaignStats<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.contacts)[':identifier']['campaignStats']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.contacts)[':identifier']['campaignStats']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.contacts)[':identifier']['campaignStats']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getContactsIdentifierCampaignStatsQueryKey>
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
      ...getContactsIdentifierCampaignStatsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConversationsAgentOnlinePingMutationKey() {
  return ['conversations', '/conversations/agentOnlinePing', 'POST'] as const
}

export function getPostConversationsAgentOnlinePingMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.conversations.agentOnlinePing.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.conversations.agentOnlinePing.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostConversationsAgentOnlinePingMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.conversations.agentOnlinePing.$post>) {
      return parseResponse(client.conversations.agentOnlinePing.$post(args, options))
    },
  })
}

export function usePostConversationsAgentOnlinePing<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.conversations.agentOnlinePing.$post>>
            >
          >
        >,
        TError,
        InferRequestType<typeof client.conversations.agentOnlinePing.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostConversationsAgentOnlinePingMutationOptions<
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

export function getPostConversationsMessagesMutationKey() {
  return ['conversations', '/conversations/messages', 'POST'] as const
}

export function getPostConversationsMessagesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.conversations.messages.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.conversations.messages.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostConversationsMessagesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.conversations.messages.$post>) {
      return parseResponse(client.conversations.messages.$post(args, options))
    },
  })
}

export function usePostConversationsMessages<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.conversations.messages.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.conversations.messages.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostConversationsMessagesMutationOptions<TError, TOnMutateResult>(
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

export function getConversationsMessagesIdQueryKey(
  args: InferRequestType<(typeof client.conversations.messages)[':id']['$get']>,
) {
  return ['conversations', '/conversations/messages/:id', args] as const
}

export function getConversationsMessagesIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.conversations.messages)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.conversations.messages)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.conversations.messages)[':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getConversationsMessagesIdQueryKey>
  >({
    queryKey: getConversationsMessagesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.conversations.messages[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useConversationsMessagesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.conversations.messages)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.conversations.messages)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.conversations.messages)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getConversationsMessagesIdQueryKey>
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
      ...getConversationsMessagesIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsMessagesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.conversations.messages)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.conversations.messages)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.conversations.messages)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getConversationsMessagesIdQueryKey>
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
      ...getConversationsMessagesIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConversationsMessagesIdMutationKey() {
  return ['conversations', '/conversations/messages/:id', 'PUT'] as const
}

export function getPutConversationsMessagesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.conversations.messages)[':id']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.conversations.messages)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutConversationsMessagesIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.conversations.messages)[':id']['$put']>,
    ) {
      return parseResponse(client.conversations.messages[':id'].$put(args, options))
    },
  })
}

export function usePutConversationsMessagesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.conversations.messages)[':id']['$put']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.conversations.messages)[':id']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutConversationsMessagesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteConversationsMessagesIdMutationKey() {
  return ['conversations', '/conversations/messages/:id', 'DELETE'] as const
}

export function getDeleteConversationsMessagesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.conversations.messages)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.conversations.messages)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsMessagesIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.conversations.messages)[':id']['$delete']>,
    ) {
      return parseResponse(client.conversations.messages[':id'].$delete(args, options))
    },
  })
}

export function useDeleteConversationsMessagesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.conversations.messages)[':id']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.conversations.messages)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteConversationsMessagesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostConversationsPushedMessagesMutationKey() {
  return ['conversations', '/conversations/pushedMessages', 'POST'] as const
}

export function getPostConversationsPushedMessagesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.conversations.pushedMessages.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.conversations.pushedMessages.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostConversationsPushedMessagesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.conversations.pushedMessages.$post>) {
      return parseResponse(client.conversations.pushedMessages.$post(args, options))
    },
  })
}

export function usePostConversationsPushedMessages<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.conversations.pushedMessages.$post>>
            >
          >
        >,
        TError,
        InferRequestType<typeof client.conversations.pushedMessages.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostConversationsPushedMessagesMutationOptions<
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

export function getConversationsPushedMessagesIdQueryKey(
  args: InferRequestType<(typeof client.conversations.pushedMessages)[':id']['$get']>,
) {
  return ['conversations', '/conversations/pushedMessages/:id', args] as const
}

export function getConversationsPushedMessagesIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.conversations.pushedMessages)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.conversations.pushedMessages)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.conversations.pushedMessages)[':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getConversationsPushedMessagesIdQueryKey>
  >({
    queryKey: getConversationsPushedMessagesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.conversations.pushedMessages[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useConversationsPushedMessagesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.conversations.pushedMessages)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.conversations.pushedMessages)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.conversations.pushedMessages)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getConversationsPushedMessagesIdQueryKey>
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
      ...getConversationsPushedMessagesIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsPushedMessagesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.conversations.pushedMessages)[':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.conversations.pushedMessages)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.conversations.pushedMessages)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getConversationsPushedMessagesIdQueryKey>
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
      ...getConversationsPushedMessagesIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConversationsPushedMessagesIdMutationKey() {
  return ['conversations', '/conversations/pushedMessages/:id', 'PUT'] as const
}

export function getPutConversationsPushedMessagesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.conversations.pushedMessages)[':id']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.conversations.pushedMessages)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutConversationsPushedMessagesIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.conversations.pushedMessages)[':id']['$put']>,
    ) {
      return parseResponse(client.conversations.pushedMessages[':id'].$put(args, options))
    },
  })
}

export function usePutConversationsPushedMessagesId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.conversations.pushedMessages)[':id']['$put']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.conversations.pushedMessages)[':id']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutConversationsPushedMessagesIdMutationOptions<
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

export function getDeleteConversationsPushedMessagesIdMutationKey() {
  return ['conversations', '/conversations/pushedMessages/:id', 'DELETE'] as const
}

export function getDeleteConversationsPushedMessagesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.conversations.pushedMessages)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.conversations.pushedMessages)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsPushedMessagesIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.conversations.pushedMessages)[':id']['$delete']>,
    ) {
      return parseResponse(client.conversations.pushedMessages[':id'].$delete(args, options))
    },
  })
}

export function useDeleteConversationsPushedMessagesId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.conversations.pushedMessages)[':id']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.conversations.pushedMessages)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteConversationsPushedMessagesIdMutationOptions<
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

export function getPutConversationsVisitorGroupMutationKey() {
  return ['conversations', '/conversations/visitorGroup', 'PUT'] as const
}

export function getPutConversationsVisitorGroupMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.conversations.visitorGroup.$put>>>
      >
    >,
    TError,
    InferRequestType<typeof client.conversations.visitorGroup.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutConversationsVisitorGroupMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.conversations.visitorGroup.$put>) {
      return parseResponse(client.conversations.visitorGroup.$put(args, options))
    },
  })
}

export function usePutConversationsVisitorGroup<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.conversations.visitorGroup.$put>>>
          >
        >,
        TError,
        InferRequestType<typeof client.conversations.visitorGroup.$put>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutConversationsVisitorGroupMutationOptions<TError, TOnMutateResult>(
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

export function getCategoriesQueryKey(args: InferRequestType<typeof client.categories.$get>) {
  return ['categories', '/categories', args] as const
}

export function getCategoriesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.categories.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.categories.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.categories.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getCategoriesQueryKey>
  >({
    queryKey: getCategoriesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.categories.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCategories<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.categories.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.categories.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.categories.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategories<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.categories.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.categories.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.categories.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCategoriesMutationKey() {
  return ['categories', '/categories', 'POST'] as const
}

export function getPostCategoriesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.categories.$post>>>>>
    | undefined,
    TError,
    InferRequestType<typeof client.categories.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCategoriesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.categories.$post>) {
      return parseResponse(client.categories.$post(args, options))
    },
  })
}

export function usePostCategories<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.categories.$post>>>>
          >
        | undefined,
        TError,
        InferRequestType<typeof client.categories.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCategoriesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCategoriesBatchMutationKey() {
  return ['categories', '/categories/batch', 'POST'] as const
}

export function getPostCategoriesBatchMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.categories.batch.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.categories.batch.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCategoriesBatchMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.categories.batch.$post>) {
      return parseResponse(client.categories.batch.$post(args, options))
    },
  })
}

export function usePostCategoriesBatch<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.categories.batch.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.categories.batch.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCategoriesBatchMutationOptions<TError, TOnMutateResult>(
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

export function getCategoriesIdQueryKey(
  args: InferRequestType<(typeof client.categories)[':id']['$get']>,
) {
  return ['categories', '/categories/:id', args] as const
}

export function getCategoriesIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.categories)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.categories)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.categories)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCategoriesIdQueryKey>
  >({
    queryKey: getCategoriesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.categories[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCategoriesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.categories)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.categories)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.categories)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.categories)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.categories)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.categories)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCouponCollectionsQueryKey(
  args: InferRequestType<typeof client.couponCollections.$get>,
) {
  return ['couponCollections', '/couponCollections', args] as const
}

export function getCouponCollectionsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.couponCollections.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.couponCollections.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.couponCollections.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getCouponCollectionsQueryKey>
  >({
    queryKey: getCouponCollectionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.couponCollections.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCouponCollections<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.couponCollections.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.couponCollections.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.couponCollections.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCouponCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCouponCollectionsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCouponCollections<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.couponCollections.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.couponCollections.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.couponCollections.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCouponCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCouponCollectionsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCouponCollectionsMutationKey() {
  return ['couponCollections', '/couponCollections', 'POST'] as const
}

export function getPostCouponCollectionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.couponCollections.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.couponCollections.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCouponCollectionsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.couponCollections.$post>) {
      return parseResponse(client.couponCollections.$post(args, options))
    },
  })
}

export function usePostCouponCollections<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.couponCollections.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.couponCollections.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCouponCollectionsMutationOptions<TError, TOnMutateResult>(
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

export function getCouponCollectionsIdQueryKey(
  args: InferRequestType<(typeof client.couponCollections)[':id']['$get']>,
) {
  return ['couponCollections', '/couponCollections/:id', args] as const
}

export function getCouponCollectionsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.couponCollections)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.couponCollections)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.couponCollections)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCouponCollectionsIdQueryKey>
  >({
    queryKey: getCouponCollectionsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.couponCollections[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useCouponCollectionsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.couponCollections)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.couponCollections)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.couponCollections)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCouponCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCouponCollectionsIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCouponCollectionsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.couponCollections)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.couponCollections)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.couponCollections)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCouponCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCouponCollectionsIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchCouponCollectionsIdMutationKey() {
  return ['couponCollections', '/couponCollections/:id', 'PATCH'] as const
}

export function getPatchCouponCollectionsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.couponCollections)[':id']['$patch']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.couponCollections)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchCouponCollectionsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.couponCollections)[':id']['$patch']>) {
      return parseResponse(client.couponCollections[':id'].$patch(args, options))
    },
  })
}

export function usePatchCouponCollectionsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.couponCollections)[':id']['$patch']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.couponCollections)[':id']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchCouponCollectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostCouponsMutationKey() {
  return ['coupons', '/coupons', 'POST'] as const
}

export function getPostCouponsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.coupons.$post>>>>>
    | undefined,
    TError,
    InferRequestType<typeof client.coupons.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCouponsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.coupons.$post>) {
      return parseResponse(client.coupons.$post(args, options))
    },
  })
}

export function usePostCoupons<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.coupons.$post>>>>
          >
        | undefined,
        TError,
        InferRequestType<typeof client.coupons.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCouponsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEcommerceActivateMutationKey() {
  return ['ecommerce', '/ecommerce/activate', 'POST'] as const
}

export function getPostEcommerceActivateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.ecommerce.activate.$post>>>>
    >,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPostEcommerceActivateMutationKey(),
    async mutationFn() {
      return parseResponse(client.ecommerce.activate.$post(undefined, options))
    },
  })
}

export function usePostEcommerceActivate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.ecommerce.activate.$post>>>
          >
        >,
        TError,
        void,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEcommerceActivateMutationOptions<TError, TOnMutateResult>(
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

export function getEcommerceAttributionMetricsQueryKey(
  args: InferRequestType<typeof client.ecommerce.attribution.metrics.$get>,
) {
  return ['ecommerce', '/ecommerce/attribution/metrics', args] as const
}

export function getEcommerceAttributionMetricsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.ecommerce.attribution.metrics.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEcommerceAttributionMetricsQueryKey>
  >({
    queryKey: getEcommerceAttributionMetricsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.ecommerce.attribution.metrics.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useEcommerceAttributionMetrics<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.ecommerce.attribution.metrics.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionMetricsQueryKey>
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
      ...getEcommerceAttributionMetricsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcommerceAttributionMetrics<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.ecommerce.attribution.metrics.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionMetricsQueryKey>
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
      ...getEcommerceAttributionMetricsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey(
  args: InferRequestType<
    (typeof client.ecommerce.attribution.metrics)[':conversionSource'][':conversionSourceId']['$get']
  >,
) {
  return [
    'ecommerce',
    '/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId',
    args,
  ] as const
}

export function getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.ecommerce.attribution.metrics)[':conversionSource'][':conversionSourceId']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.ecommerce.attribution.metrics)[':conversionSource'][':conversionSourceId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.ecommerce.attribution.metrics)[':conversionSource'][':conversionSourceId']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey>
  >({
    queryKey: getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.ecommerce.attribution.metrics[':conversionSource'][':conversionSourceId'].$get(
          args,
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  })
}

export function useEcommerceAttributionMetricsConversionSourceConversionSourceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.ecommerce.attribution.metrics)[':conversionSource'][':conversionSourceId']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.ecommerce.attribution.metrics)[':conversionSource'][':conversionSourceId']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.ecommerce.attribution.metrics)[':conversionSource'][':conversionSourceId']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey>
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
      ...getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryOptions<
        TData,
        TError
      >(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcommerceAttributionMetricsConversionSourceConversionSourceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.ecommerce.attribution.metrics)[':conversionSource'][':conversionSourceId']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.ecommerce.attribution.metrics)[':conversionSource'][':conversionSourceId']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.ecommerce.attribution.metrics)[':conversionSource'][':conversionSourceId']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey>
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
      ...getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryOptions<
        TData,
        TError
      >(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey(
  args: InferRequestType<
    (typeof client.ecommerce.attribution.products)[':conversionSource'][':conversionSourceId']['$get']
  >,
) {
  return [
    'ecommerce',
    '/ecommerce/attribution/products/:conversionSource/:conversionSourceId',
    args,
  ] as const
}

export function getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.ecommerce.attribution.products)[':conversionSource'][':conversionSourceId']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.ecommerce.attribution.products)[':conversionSource'][':conversionSourceId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.ecommerce.attribution.products)[':conversionSource'][':conversionSourceId']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey>
  >({
    queryKey: getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.ecommerce.attribution.products[':conversionSource'][':conversionSourceId'].$get(
          args,
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  })
}

export function useEcommerceAttributionProductsConversionSourceConversionSourceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.ecommerce.attribution.products)[':conversionSource'][':conversionSourceId']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.ecommerce.attribution.products)[':conversionSource'][':conversionSourceId']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.ecommerce.attribution.products)[':conversionSource'][':conversionSourceId']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey>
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
      ...getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryOptions<
        TData,
        TError
      >(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcommerceAttributionProductsConversionSourceConversionSourceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.ecommerce.attribution.products)[':conversionSource'][':conversionSourceId']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.ecommerce.attribution.products)[':conversionSource'][':conversionSourceId']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.ecommerce.attribution.products)[':conversionSource'][':conversionSourceId']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey>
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
      ...getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryOptions<
        TData,
        TError
      >(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcommerceConfigDisplayCurrencyQueryKey() {
  return ['ecommerce', '/ecommerce/config/displayCurrency'] as const
}

export function getEcommerceConfigDisplayCurrencyQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEcommerceConfigDisplayCurrencyQueryKey>
  >({
    queryKey: getEcommerceConfigDisplayCurrencyQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.ecommerce.config.displayCurrency.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useEcommerceConfigDisplayCurrency<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.$get>>>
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
              Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEcommerceConfigDisplayCurrencyQueryKey>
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
      ...getEcommerceConfigDisplayCurrencyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcommerceConfigDisplayCurrency<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.$get>>>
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
              Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEcommerceConfigDisplayCurrencyQueryKey>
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
      ...getEcommerceConfigDisplayCurrencyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEcommerceConfigDisplayCurrencyMutationKey() {
  return ['ecommerce', '/ecommerce/config/displayCurrency', 'POST'] as const
}

export function getPostEcommerceConfigDisplayCurrencyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.$post>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.ecommerce.config.displayCurrency.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostEcommerceConfigDisplayCurrencyMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.ecommerce.config.displayCurrency.$post>) {
      return parseResponse(client.ecommerce.config.displayCurrency.$post(args, options))
    },
  })
}

export function usePostEcommerceConfigDisplayCurrency<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.$post>>
            >
          >
        >,
        TError,
        InferRequestType<typeof client.ecommerce.config.displayCurrency.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEcommerceConfigDisplayCurrencyMutationOptions<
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

export function getOrdersQueryKey(args: InferRequestType<typeof client.orders.$get>) {
  return ['orders', '/orders', args] as const
}

export function getOrdersQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.orders.$get>>>>>,
  TError = DefaultError,
>(args: InferRequestType<typeof client.orders.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.orders.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getOrdersQueryKey>
  >({
    queryKey: getOrdersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.orders.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useOrders<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.orders.$get>>>>>,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.orders.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.orders.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrdersQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrders<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.orders.$get>>>>>,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.orders.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.orders.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrdersQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrdersStatusMutationKey() {
  return ['orders', '/orders/status', 'POST'] as const
}

export function getPostOrdersStatusMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.orders.status.$post>>>>
      >
    | undefined,
    TError,
    InferRequestType<typeof client.orders.status.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostOrdersStatusMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.orders.status.$post>) {
      return parseResponse(client.orders.status.$post(args, options))
    },
  })
}

export function usePostOrdersStatus<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.orders.status.$post>>>>
          >
        | undefined,
        TError,
        InferRequestType<typeof client.orders.status.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostOrdersStatusMutationOptions<TError, TOnMutateResult>(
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

export function getPostOrdersStatusBatchMutationKey() {
  return ['orders', '/orders/status/batch', 'POST'] as const
}

export function getPostOrdersStatusBatchMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.orders.status.batch.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.orders.status.batch.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostOrdersStatusBatchMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.orders.status.batch.$post>) {
      return parseResponse(client.orders.status.batch.$post(args, options))
    },
  })
}

export function usePostOrdersStatusBatch<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.orders.status.batch.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.orders.status.batch.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostOrdersStatusBatchMutationOptions<TError, TOnMutateResult>(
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

export function getPostPaymentsRequestsMutationKey() {
  return ['payments', '/payments/requests', 'POST'] as const
}

export function getPostPaymentsRequestsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.payments.requests.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.payments.requests.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsRequestsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.payments.requests.$post>) {
      return parseResponse(client.payments.requests.$post(args, options))
    },
  })
}

export function usePostPaymentsRequests<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.payments.requests.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.payments.requests.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostPaymentsRequestsMutationOptions<TError, TOnMutateResult>(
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

export function getPaymentsRequestsIdQueryKey(
  args: InferRequestType<(typeof client.payments.requests)[':id']['$get']>,
) {
  return ['payments', '/payments/requests/:id', args] as const
}

export function getPaymentsRequestsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.payments.requests)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.payments.requests)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.payments.requests)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getPaymentsRequestsIdQueryKey>
  >({
    queryKey: getPaymentsRequestsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.payments.requests[':id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function usePaymentsRequestsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.payments.requests)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.payments.requests)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.payments.requests)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getPaymentsRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentsRequestsIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentsRequestsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.payments.requests)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.payments.requests)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.payments.requests)[':id']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getPaymentsRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentsRequestsIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePaymentsRequestsIdMutationKey() {
  return ['payments', '/payments/requests/:id', 'DELETE'] as const
}

export function getDeletePaymentsRequestsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.payments.requests)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.payments.requests)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeletePaymentsRequestsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.payments.requests)[':id']['$delete']>) {
      return parseResponse(client.payments.requests[':id'].$delete(args, options))
    },
  })
}

export function useDeletePaymentsRequestsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.payments.requests)[':id']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.payments.requests)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeletePaymentsRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getProductsQueryKey(args: InferRequestType<typeof client.products.$get>) {
  return ['products', '/products', args] as const
}

export function getProductsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.products.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.products.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.products.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getProductsQueryKey>
  >({
    queryKey: getProductsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.products.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useProducts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.products.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.products.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.products.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProducts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.products.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.products.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.products.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProductsMutationKey() {
  return ['products', '/products', 'POST'] as const
}

export function getPostProductsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.products.$post>>>>>
    | undefined,
    TError,
    InferRequestType<typeof client.products.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostProductsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.products.$post>) {
      return parseResponse(client.products.$post(args, options))
    },
  })
}

export function usePostProducts<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.products.$post>>>>
          >
        | undefined,
        TError,
        InferRequestType<typeof client.products.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostProductsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProductsBatchMutationKey() {
  return ['products', '/products/batch', 'POST'] as const
}

export function getPostProductsBatchMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.products.batch.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.products.batch.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostProductsBatchMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.products.batch.$post>) {
      return parseResponse(client.products.batch.$post(args, options))
    },
  })
}

export function usePostProductsBatch<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.products.batch.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.products.batch.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostProductsBatchMutationOptions<TError, TOnMutateResult>(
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

export function getProductsIdQueryKey(
  args: InferRequestType<(typeof client.products)[':id']['$get']>,
) {
  return ['products', '/products/:id', args] as const
}

export function getProductsIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.products)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<(typeof client.products)[':id']['$get']>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.products)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getProductsIdQueryKey>
  >({
    queryKey: getProductsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.products[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useProductsId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.products)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.products)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.products)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductsIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProductsId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.products)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.products)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.products)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductsIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProductsIdAlertsTypeMutationKey() {
  return ['products', '/products/:id/alerts/:type', 'POST'] as const
}

export function getPostProductsIdAlertsTypeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.products)[':id']['alerts'][':type']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.products)[':id']['alerts'][':type']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostProductsIdAlertsTypeMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.products)[':id']['alerts'][':type']['$post']>,
    ) {
      return parseResponse(client.products[':id'].alerts[':type'].$post(args, options))
    },
  })
}

export function usePostProductsIdAlertsType<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.products)[':id']['alerts'][':type']['$post']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.products)[':id']['alerts'][':type']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostProductsIdAlertsTypeMutationOptions<TError, TOnMutateResult>(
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

export function getEventsQueryKey(args: InferRequestType<typeof client.events.$get>) {
  return ['events', '/events', args] as const
}

export function getEventsQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.$get>>>>>,
  TError = DefaultError,
>(args: InferRequestType<typeof client.events.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.events.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useEvents<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.$get>>>>>,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.events.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.$get>>>>>,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.events.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEventsMutationKey() {
  return ['events', '/events', 'POST'] as const
}

export function getPostEventsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.$post>>>>>
    | undefined,
    TError,
    InferRequestType<typeof client.events.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostEventsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.events.$post>) {
      return parseResponse(client.events.$post(args, options))
    },
  })
}

export function usePostEvents<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.$post>>>>>
        | undefined,
        TError,
        InferRequestType<typeof client.events.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEventsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEventsBatchMutationKey() {
  return ['events', '/events/batch', 'POST'] as const
}

export function getPostEventsBatchMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.batch.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.events.batch.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostEventsBatchMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.events.batch.$post>) {
      return parseResponse(client.events.batch.$post(args, options))
    },
  })
}

export function usePostEventsBatch<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.batch.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.events.batch.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEventsBatchMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInboundEventsQueryKey(
  args: InferRequestType<typeof client.inbound.events.$get>,
) {
  return ['inbound', '/inbound/events', args] as const
}

export function getInboundEventsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.inbound.events.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.inbound.events.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.inbound.events.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getInboundEventsQueryKey>
  >({
    queryKey: getInboundEventsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.inbound.events.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useInboundEvents<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.inbound.events.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.inbound.events.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.inbound.events.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getInboundEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboundEventsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInboundEvents<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.inbound.events.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.inbound.events.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.inbound.events.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getInboundEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboundEventsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInboundEventsUuidQueryKey(
  args: InferRequestType<(typeof client.inbound.events)[':uuid']['$get']>,
) {
  return ['inbound', '/inbound/events/:uuid', args] as const
}

export function getInboundEventsUuidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.inbound.events)[':uuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.inbound.events)[':uuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.inbound.events)[':uuid']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getInboundEventsUuidQueryKey>
  >({
    queryKey: getInboundEventsUuidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.inbound.events[':uuid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useInboundEventsUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.inbound.events)[':uuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.inbound.events)[':uuid']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.inbound.events)[':uuid']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getInboundEventsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboundEventsUuidQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInboundEventsUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.inbound.events)[':uuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.inbound.events)[':uuid']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.inbound.events)[':uuid']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getInboundEventsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboundEventsUuidQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInboundAttachmentsDownloadTokenQueryKey(
  args: InferRequestType<(typeof client.inbound.attachments)[':downloadToken']['$get']>,
) {
  return ['inbound', '/inbound/attachments/:downloadToken', args] as const
}

export function getInboundAttachmentsDownloadTokenQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.inbound.attachments)[':downloadToken']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.inbound.attachments)[':downloadToken']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.inbound.attachments)[':downloadToken']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getInboundAttachmentsDownloadTokenQueryKey>
  >({
    queryKey: getInboundAttachmentsDownloadTokenQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.inbound.attachments[':downloadToken'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useInboundAttachmentsDownloadToken<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.inbound.attachments)[':downloadToken']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.inbound.attachments)[':downloadToken']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.inbound.attachments)[':downloadToken']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getInboundAttachmentsDownloadTokenQueryKey>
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
      ...getInboundAttachmentsDownloadTokenQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboundAttachmentsDownloadToken<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.inbound.attachments)[':downloadToken']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.inbound.attachments)[':downloadToken']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.inbound.attachments)[':downloadToken']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getInboundAttachmentsDownloadTokenQueryKey>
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
      ...getInboundAttachmentsDownloadTokenQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLoyaltyBalanceProgramsPidActiveBalanceQueryKey(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['active-balance']['$get']
  >,
) {
  return ['loyalty', '/loyalty/balance/programs/:pid/active-balance', args] as const
}

export function getLoyaltyBalanceProgramsPidActiveBalanceQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.balance.programs)[':pid']['active-balance']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['active-balance']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.loyalty.balance.programs)[':pid']['active-balance']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyBalanceProgramsPidActiveBalanceQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidActiveBalanceQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['active-balance'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyBalanceProgramsPidActiveBalance<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.balance.programs)[':pid']['active-balance']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['active-balance']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['active-balance']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidActiveBalanceQueryKey>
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
      ...getLoyaltyBalanceProgramsPidActiveBalanceQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidActiveBalance<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.balance.programs)[':pid']['active-balance']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['active-balance']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['active-balance']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidActiveBalanceQueryKey>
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
      ...getLoyaltyBalanceProgramsPidActiveBalanceQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$get']
  >,
) {
  return ['loyalty', '/loyalty/balance/programs/:pid/balance-definitions', args] as const
}

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['balance-definitions'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyBalanceProgramsPidBalanceDefinitions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey>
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
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidBalanceDefinitions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey>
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
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLoyaltyBalanceProgramsPidBalanceDefinitionsMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/:pid/balance-definitions', 'POST'] as const
}

export function getPostLoyaltyBalanceProgramsPidBalanceDefinitionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidBalanceDefinitionsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['balance-definitions'].$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyBalanceProgramsPidBalanceDefinitions<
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
                  (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.balance.programs)[':pid']['balance-definitions']['$post']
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
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidBalanceDefinitionsMutationOptions<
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

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$get']
  >,
) {
  return ['loyalty', '/loyalty/balance/programs/:pid/balance-definitions/:bdid', args] as const
}

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['balance-definitions'][':bdid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyBalanceProgramsPidBalanceDefinitionsBdid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey>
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
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidBalanceDefinitionsBdid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey>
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
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/:pid/balance-definitions/:bdid', 'PUT'] as const
}

export function getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$put']
      >,
    ) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['balance-definitions'][':bdid'].$put(args, options),
      )
    },
  })
}

export function usePutLoyaltyBalanceProgramsPidBalanceDefinitionsBdid<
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
                  (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$put']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$put']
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
  const mutationDefaults = getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationOptions<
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

export function getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/:pid/balance-definitions/:bdid', 'DELETE'] as const
}

export function getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$delete']
      >,
    ) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['balance-definitions'][':bdid'].$delete(
          args,
          options,
        ),
      )
    },
  })
}

export function useDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdid<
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
                    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$delete']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<
          (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['$delete']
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
  const mutationDefaults = getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationOptions<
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

export function getPostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsMutationKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits',
    'POST',
  ] as const
}

export function getPostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['balance-definitions'][':bdid'].limits.$post(
          args,
          options,
        ),
      )
    },
  })
}

export function usePostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimits<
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
                  (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits']['$post']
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
    getPostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsMutationOptions<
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

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$get']
  >,
) {
  return [
    'loyalty',
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    args,
  ] as const
}

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['balance-definitions'][':bdid'].limits[
          ':blid'
        ].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey>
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
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey>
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
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    'PUT',
  ] as const
}

export function getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$put']
      >,
    ) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['balance-definitions'][':bdid'].limits[
          ':blid'
        ].$put(args, options),
      )
    },
  })
}

export function usePutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid<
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
                  (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$put']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$put']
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
    getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationOptions<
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

export function getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    'DELETE',
  ] as const
}

export function getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$delete']
      >,
    ) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['balance-definitions'][':bdid'].limits[
          ':blid'
        ].$delete(args, options),
      )
    },
  })
}

export function useDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid<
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
                    (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$delete']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<
          (typeof client.loyalty.balance.programs)[':pid']['balance-definitions'][':bdid']['limits'][':blid']['$delete']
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
    getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationOptions<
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

export function getLoyaltyBalanceProgramsPidContactBalancesQueryKey(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['contact-balances']['$get']
  >,
) {
  return ['loyalty', '/loyalty/balance/programs/:pid/contact-balances', args] as const
}

export function getLoyaltyBalanceProgramsPidContactBalancesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.balance.programs)[':pid']['contact-balances']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['contact-balances']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.loyalty.balance.programs)[':pid']['contact-balances']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyBalanceProgramsPidContactBalancesQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidContactBalancesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['contact-balances'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyBalanceProgramsPidContactBalances<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.balance.programs)[':pid']['contact-balances']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['contact-balances']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['contact-balances']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidContactBalancesQueryKey>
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
      ...getLoyaltyBalanceProgramsPidContactBalancesQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidContactBalances<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.balance.programs)[':pid']['contact-balances']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['contact-balances']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['contact-balances']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidContactBalancesQueryKey>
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
      ...getLoyaltyBalanceProgramsPidContactBalancesQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLoyaltyBalanceProgramsPidCreateOrderMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/:pid/create-order', 'POST'] as const
}

export function getPostLoyaltyBalanceProgramsPidCreateOrderMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.loyalty.balance.programs)[':pid']['create-order']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.loyalty.balance.programs)[':pid']['create-order']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidCreateOrderMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.balance.programs)[':pid']['create-order']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['create-order'].$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyBalanceProgramsPidCreateOrder<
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
                  (typeof client.loyalty.balance.programs)[':pid']['create-order']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.loyalty.balance.programs)[':pid']['create-order']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidCreateOrderMutationOptions<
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

export function getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$get']
  >,
) {
  return ['loyalty', '/loyalty/balance/programs/:pid/subscriptions/:cid/balances', args] as const
}

export function getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.balance.programs[':pid'].subscriptions[':cid'].balances.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyBalanceProgramsPidSubscriptionsCidBalances<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey>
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
      ...getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidSubscriptionsCidBalances<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey>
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
      ...getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLoyaltyBalanceProgramsPidSubscriptionsCidBalancesMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/:pid/subscriptions/:cid/balances', 'POST'] as const
}

export function getPostLoyaltyBalanceProgramsPidSubscriptionsCidBalancesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidSubscriptionsCidBalancesMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.balance.programs[':pid'].subscriptions[':cid'].balances.$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyBalanceProgramsPidSubscriptionsCidBalances<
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
                  (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.balance.programs)[':pid']['subscriptions'][':cid']['balances']['$post']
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
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidSubscriptionsCidBalancesMutationOptions<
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

export function getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['transaction-history']['$get']
  >,
) {
  return ['loyalty', '/loyalty/balance/programs/:pid/transaction-history', args] as const
}

export function getLoyaltyBalanceProgramsPidTransactionHistoryQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['transaction-history']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['transaction-history']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['transaction-history']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.balance.programs[':pid']['transaction-history'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyBalanceProgramsPidTransactionHistory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['transaction-history']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['transaction-history']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['transaction-history']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey>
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
      ...getLoyaltyBalanceProgramsPidTransactionHistoryQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidTransactionHistory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.balance.programs)[':pid']['transaction-history']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.balance.programs)[':pid']['transaction-history']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.balance.programs)[':pid']['transaction-history']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey>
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
      ...getLoyaltyBalanceProgramsPidTransactionHistoryQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLoyaltyBalanceProgramsPidTransactionsMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/:pid/transactions', 'POST'] as const
}

export function getPostLoyaltyBalanceProgramsPidTransactionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.loyalty.balance.programs)[':pid']['transactions']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.loyalty.balance.programs)[':pid']['transactions']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidTransactionsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.balance.programs)[':pid']['transactions']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.balance.programs[':pid'].transactions.$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyBalanceProgramsPidTransactions<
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
                  (typeof client.loyalty.balance.programs)[':pid']['transactions']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.loyalty.balance.programs)[':pid']['transactions']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidTransactionsMutationOptions<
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

export function getPostLoyaltyBalanceProgramsPidTransactionsTidCancelMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/:pid/transactions/:tid/cancel', 'POST'] as const
}

export function getPostLoyaltyBalanceProgramsPidTransactionsTidCancelMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['transactions'][':tid']['cancel']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.balance.programs)[':pid']['transactions'][':tid']['cancel']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidTransactionsTidCancelMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.balance.programs)[':pid']['transactions'][':tid']['cancel']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.balance.programs[':pid'].transactions[':tid'].cancel.$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyBalanceProgramsPidTransactionsTidCancel<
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
                  (typeof client.loyalty.balance.programs)[':pid']['transactions'][':tid']['cancel']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.balance.programs)[':pid']['transactions'][':tid']['cancel']['$post']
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
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidTransactionsTidCancelMutationOptions<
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

export function getPostLoyaltyBalanceProgramsPidTransactionsTidCompleteMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/:pid/transactions/:tid/complete', 'POST'] as const
}

export function getPostLoyaltyBalanceProgramsPidTransactionsTidCompleteMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.balance.programs)[':pid']['transactions'][':tid']['complete']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.balance.programs)[':pid']['transactions'][':tid']['complete']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidTransactionsTidCompleteMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.balance.programs)[':pid']['transactions'][':tid']['complete']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.balance.programs[':pid'].transactions[':tid'].complete.$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyBalanceProgramsPidTransactionsTidComplete<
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
                  (typeof client.loyalty.balance.programs)[':pid']['transactions'][':tid']['complete']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.balance.programs)[':pid']['transactions'][':tid']['complete']['$post']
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
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidTransactionsTidCompleteMutationOptions<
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

export function getLoyaltyConfigProgramsQueryKey(
  args: InferRequestType<typeof client.loyalty.config.programs.$get>,
) {
  return ['loyalty', '/loyalty/config/programs', args] as const
}

export function getLoyaltyConfigProgramsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.loyalty.config.programs.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.loyalty.config.programs.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.loyalty.config.programs.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyConfigProgramsQueryKey>
  >({
    queryKey: getLoyaltyConfigProgramsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.config.programs.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyConfigPrograms<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.loyalty.config.programs.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.loyalty.config.programs.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.loyalty.config.programs.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsQueryKey>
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
      ...getLoyaltyConfigProgramsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyConfigPrograms<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.loyalty.config.programs.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.loyalty.config.programs.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.loyalty.config.programs.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsQueryKey>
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
      ...getLoyaltyConfigProgramsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLoyaltyConfigProgramsMutationKey() {
  return ['loyalty', '/loyalty/config/programs', 'POST'] as const
}

export function getPostLoyaltyConfigProgramsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.loyalty.config.programs.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.loyalty.config.programs.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyConfigProgramsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.loyalty.config.programs.$post>) {
      return parseResponse(client.loyalty.config.programs.$post(args, options))
    },
  })
}

export function usePostLoyaltyConfigPrograms<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.loyalty.config.programs.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.loyalty.config.programs.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostLoyaltyConfigProgramsMutationOptions<TError, TOnMutateResult>(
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

export function getLoyaltyConfigProgramsPidQueryKey(
  args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$get']>,
) {
  return ['loyalty', '/loyalty/config/programs/:pid', args] as const
}

export function getLoyaltyConfigProgramsPidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyConfigProgramsPidQueryKey>
  >({
    queryKey: getLoyaltyConfigProgramsPidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.config.programs[':pid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyConfigProgramsPid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsPidQueryKey>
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
      ...getLoyaltyConfigProgramsPidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyConfigProgramsPid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsPidQueryKey>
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
      ...getLoyaltyConfigProgramsPidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutLoyaltyConfigProgramsPidMutationKey() {
  return ['loyalty', '/loyalty/config/programs/:pid', 'PUT'] as const
}

export function getPutLoyaltyConfigProgramsPidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutLoyaltyConfigProgramsPidMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$put']>,
    ) {
      return parseResponse(client.loyalty.config.programs[':pid'].$put(args, options))
    },
  })
}

export function usePutLoyaltyConfigProgramsPid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$put']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutLoyaltyConfigProgramsPidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteLoyaltyConfigProgramsPidMutationKey() {
  return ['loyalty', '/loyalty/config/programs/:pid', 'DELETE'] as const
}

export function getDeleteLoyaltyConfigProgramsPidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyConfigProgramsPidMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$delete']>,
    ) {
      return parseResponse(client.loyalty.config.programs[':pid'].$delete(args, options))
    },
  })
}

export function useDeleteLoyaltyConfigProgramsPid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteLoyaltyConfigProgramsPidMutationOptions<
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

export function getPatchLoyaltyConfigProgramsPidMutationKey() {
  return ['loyalty', '/loyalty/config/programs/:pid', 'PATCH'] as const
}

export function getPatchLoyaltyConfigProgramsPidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$patch']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchLoyaltyConfigProgramsPidMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$patch']>,
    ) {
      return parseResponse(client.loyalty.config.programs[':pid'].$patch(args, options))
    },
  })
}

export function usePatchLoyaltyConfigProgramsPid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['$patch']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.loyalty.config.programs)[':pid']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchLoyaltyConfigProgramsPidMutationOptions<TError, TOnMutateResult>(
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

export function getLoyaltyConfigProgramsPidAccountInfoQueryKey(
  args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['account-info']['$get']>,
) {
  return ['loyalty', '/loyalty/config/programs/:pid/account-info', args] as const
}

export function getLoyaltyConfigProgramsPidAccountInfoQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['account-info']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['account-info']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.loyalty.config.programs)[':pid']['account-info']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyConfigProgramsPidAccountInfoQueryKey>
  >({
    queryKey: getLoyaltyConfigProgramsPidAccountInfoQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.config.programs[':pid']['account-info'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyConfigProgramsPidAccountInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['account-info']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['account-info']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.loyalty.config.programs)[':pid']['account-info']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsPidAccountInfoQueryKey>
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
      ...getLoyaltyConfigProgramsPidAccountInfoQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyConfigProgramsPidAccountInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['account-info']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['account-info']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.loyalty.config.programs)[':pid']['account-info']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsPidAccountInfoQueryKey>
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
      ...getLoyaltyConfigProgramsPidAccountInfoQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteLoyaltyConfigProgramsPidContactCidMutationKey() {
  return ['loyalty', '/loyalty/config/programs/:pid/contact/:cid', 'DELETE'] as const
}

export function getDeleteLoyaltyConfigProgramsPidContactCidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.loyalty.config.programs)[':pid']['contact'][':cid']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.loyalty.config.programs)[':pid']['contact'][':cid']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyConfigProgramsPidContactCidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.config.programs)[':pid']['contact'][':cid']['$delete']
      >,
    ) {
      return parseResponse(
        client.loyalty.config.programs[':pid'].contact[':cid'].$delete(args, options),
      )
    },
  })
}

export function useDeleteLoyaltyConfigProgramsPidContactCid<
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
                    (typeof client.loyalty.config.programs)[':pid']['contact'][':cid']['$delete']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<
          (typeof client.loyalty.config.programs)[':pid']['contact'][':cid']['$delete']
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
  const mutationDefaults = getDeleteLoyaltyConfigProgramsPidContactCidMutationOptions<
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

export function getPostLoyaltyConfigProgramsPidPublishMutationKey() {
  return ['loyalty', '/loyalty/config/programs/:pid/publish', 'POST'] as const
}

export function getPostLoyaltyConfigProgramsPidPublishMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.loyalty.config.programs)[':pid']['publish']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.loyalty.config.programs)[':pid']['publish']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyConfigProgramsPidPublishMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.loyalty.config.programs)[':pid']['publish']['$post']>,
    ) {
      return parseResponse(client.loyalty.config.programs[':pid'].publish.$post(args, options))
    },
  })
}

export function usePostLoyaltyConfigProgramsPidPublish<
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
                ReturnType<(typeof client.loyalty.config.programs)[':pid']['publish']['$post']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.loyalty.config.programs)[':pid']['publish']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostLoyaltyConfigProgramsPidPublishMutationOptions<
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

export function getPostLoyaltyConfigProgramsPidSubscriptionMembersMutationKey() {
  return ['loyalty', '/loyalty/config/programs/:pid/subscription-members', 'POST'] as const
}

export function getPostLoyaltyConfigProgramsPidSubscriptionMembersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.config.programs)[':pid']['subscription-members']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.config.programs)[':pid']['subscription-members']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyConfigProgramsPidSubscriptionMembersMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.config.programs)[':pid']['subscription-members']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.config.programs[':pid']['subscription-members'].$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyConfigProgramsPidSubscriptionMembers<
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
                  (typeof client.loyalty.config.programs)[':pid']['subscription-members']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.config.programs)[':pid']['subscription-members']['$post']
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
  const mutationDefaults = getPostLoyaltyConfigProgramsPidSubscriptionMembersMutationOptions<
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

export function getDeleteLoyaltyConfigProgramsPidSubscriptionMembersMutationKey() {
  return ['loyalty', '/loyalty/config/programs/:pid/subscription-members', 'DELETE'] as const
}

export function getDeleteLoyaltyConfigProgramsPidSubscriptionMembersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.loyalty.config.programs)[':pid']['subscription-members']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.loyalty.config.programs)[':pid']['subscription-members']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyConfigProgramsPidSubscriptionMembersMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.config.programs)[':pid']['subscription-members']['$delete']
      >,
    ) {
      return parseResponse(
        client.loyalty.config.programs[':pid']['subscription-members'].$delete(args, options),
      )
    },
  })
}

export function useDeleteLoyaltyConfigProgramsPidSubscriptionMembers<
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
                    (typeof client.loyalty.config.programs)[':pid']['subscription-members']['$delete']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<
          (typeof client.loyalty.config.programs)[':pid']['subscription-members']['$delete']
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
  const mutationDefaults = getDeleteLoyaltyConfigProgramsPidSubscriptionMembersMutationOptions<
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

export function getPostLoyaltyConfigProgramsPidSubscriptionsMutationKey() {
  return ['loyalty', '/loyalty/config/programs/:pid/subscriptions', 'POST'] as const
}

export function getPostLoyaltyConfigProgramsPidSubscriptionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.loyalty.config.programs)[':pid']['subscriptions']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.loyalty.config.programs)[':pid']['subscriptions']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyConfigProgramsPidSubscriptionsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.config.programs)[':pid']['subscriptions']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.config.programs[':pid'].subscriptions.$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyConfigProgramsPidSubscriptions<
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
                  (typeof client.loyalty.config.programs)[':pid']['subscriptions']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.loyalty.config.programs)[':pid']['subscriptions']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostLoyaltyConfigProgramsPidSubscriptionsMutationOptions<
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

export function getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey(
  args: InferRequestType<
    (typeof client.loyalty.offer.programs)[':pid']['code-pools'][':cpid']['codes-count']['$get']
  >,
) {
  return ['loyalty', '/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count', args] as const
}

export function getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.offer.programs)[':pid']['code-pools'][':cpid']['codes-count']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.offer.programs)[':pid']['code-pools'][':cpid']['codes-count']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.offer.programs)[':pid']['code-pools'][':cpid']['codes-count']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey>
  >({
    queryKey: getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.offer.programs[':pid']['code-pools'][':cpid']['codes-count'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyOfferProgramsPidCodePoolsCpidCodesCount<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.offer.programs)[':pid']['code-pools'][':cpid']['codes-count']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.offer.programs)[':pid']['code-pools'][':cpid']['codes-count']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.offer.programs)[':pid']['code-pools'][':cpid']['codes-count']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey>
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
      ...getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyOfferProgramsPidCodePoolsCpidCodesCount<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.loyalty.offer.programs)[':pid']['code-pools'][':cpid']['codes-count']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.offer.programs)[':pid']['code-pools'][':cpid']['codes-count']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.offer.programs)[':pid']['code-pools'][':cpid']['codes-count']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey>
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
      ...getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLoyaltyOfferProgramsPidOffersQueryKey(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$get']>,
) {
  return ['loyalty', '/loyalty/offer/programs/:pid/offers', args] as const
}

export function getLoyaltyOfferProgramsPidOffersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyOfferProgramsPidOffersQueryKey>
  >({
    queryKey: getLoyaltyOfferProgramsPidOffersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.offer.programs[':pid'].offers.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyOfferProgramsPidOffers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidOffersQueryKey>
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
      ...getLoyaltyOfferProgramsPidOffersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyOfferProgramsPidOffers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidOffersQueryKey>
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
      ...getLoyaltyOfferProgramsPidOffersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLoyaltyOfferProgramsPidOffersMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/:pid/offers', 'POST'] as const
}

export function getPostLoyaltyOfferProgramsPidOffersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyOfferProgramsPidOffersMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$post']>,
    ) {
      return parseResponse(client.loyalty.offer.programs[':pid'].offers.$post(args, options))
    },
  })
}

export function usePostLoyaltyOfferProgramsPidOffers<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$post']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['offers']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostLoyaltyOfferProgramsPidOffersMutationOptions<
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

export function getPostLoyaltyOfferProgramsPidRewardsAttributeMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/:pid/rewards/attribute', 'POST'] as const
}

export function getPostLoyaltyOfferProgramsPidRewardsAttributeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.offer.programs)[':pid']['rewards']['attribute']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.offer.programs)[':pid']['rewards']['attribute']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyOfferProgramsPidRewardsAttributeMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.offer.programs)[':pid']['rewards']['attribute']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.offer.programs[':pid'].rewards.attribute.$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyOfferProgramsPidRewardsAttribute<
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
                  (typeof client.loyalty.offer.programs)[':pid']['rewards']['attribute']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.offer.programs)[':pid']['rewards']['attribute']['$post']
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
  const mutationDefaults = getPostLoyaltyOfferProgramsPidRewardsAttributeMutationOptions<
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

export function getPostLoyaltyOfferProgramsPidRewardsRedeemMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/:pid/rewards/redeem', 'POST'] as const
}

export function getPostLoyaltyOfferProgramsPidRewardsRedeemMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.loyalty.offer.programs)[':pid']['rewards']['redeem']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['rewards']['redeem']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyOfferProgramsPidRewardsRedeemMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.offer.programs)[':pid']['rewards']['redeem']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.offer.programs[':pid'].rewards.redeem.$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyOfferProgramsPidRewardsRedeem<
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
                  (typeof client.loyalty.offer.programs)[':pid']['rewards']['redeem']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.offer.programs)[':pid']['rewards']['redeem']['$post']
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
  const mutationDefaults = getPostLoyaltyOfferProgramsPidRewardsRedeemMutationOptions<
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

export function getPostLoyaltyOfferProgramsPidRewardsRedeemTidCompleteMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete', 'POST'] as const
}

export function getPostLoyaltyOfferProgramsPidRewardsRedeemTidCompleteMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.offer.programs)[':pid']['rewards']['redeem'][':tid']['complete']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.offer.programs)[':pid']['rewards']['redeem'][':tid']['complete']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyOfferProgramsPidRewardsRedeemTidCompleteMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.offer.programs)[':pid']['rewards']['redeem'][':tid']['complete']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.offer.programs[':pid'].rewards.redeem[':tid'].complete.$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyOfferProgramsPidRewardsRedeemTidComplete<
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
                  (typeof client.loyalty.offer.programs)[':pid']['rewards']['redeem'][':tid']['complete']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.offer.programs)[':pid']['rewards']['redeem'][':tid']['complete']['$post']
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
  const mutationDefaults = getPostLoyaltyOfferProgramsPidRewardsRedeemTidCompleteMutationOptions<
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

export function getDeleteLoyaltyOfferProgramsPidRewardsRevokeMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/:pid/rewards/revoke', 'DELETE'] as const
}

export function getDeleteLoyaltyOfferProgramsPidRewardsRevokeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.loyalty.offer.programs)[':pid']['rewards']['revoke']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.loyalty.offer.programs)[':pid']['rewards']['revoke']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyOfferProgramsPidRewardsRevokeMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.offer.programs)[':pid']['rewards']['revoke']['$delete']
      >,
    ) {
      return parseResponse(
        client.loyalty.offer.programs[':pid'].rewards.revoke.$delete(args, options),
      )
    },
  })
}

export function useDeleteLoyaltyOfferProgramsPidRewardsRevoke<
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
                    (typeof client.loyalty.offer.programs)[':pid']['rewards']['revoke']['$delete']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<
          (typeof client.loyalty.offer.programs)[':pid']['rewards']['revoke']['$delete']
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
  const mutationDefaults = getDeleteLoyaltyOfferProgramsPidRewardsRevokeMutationOptions<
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

export function getPostLoyaltyOfferProgramsPidRewardsValidateMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/:pid/rewards/validate', 'POST'] as const
}

export function getPostLoyaltyOfferProgramsPidRewardsValidateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.offer.programs)[':pid']['rewards']['validate']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.offer.programs)[':pid']['rewards']['validate']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyOfferProgramsPidRewardsValidateMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.offer.programs)[':pid']['rewards']['validate']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.offer.programs[':pid'].rewards.validate.$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyOfferProgramsPidRewardsValidate<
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
                  (typeof client.loyalty.offer.programs)[':pid']['rewards']['validate']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.offer.programs)[':pid']['rewards']['validate']['$post']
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
  const mutationDefaults = getPostLoyaltyOfferProgramsPidRewardsValidateMutationOptions<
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

export function getLoyaltyOfferProgramsPidRewardsRidQueryKey(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['rewards'][':rid']['$get']>,
) {
  return ['loyalty', '/loyalty/offer/programs/:pid/rewards/:rid', args] as const
}

export function getLoyaltyOfferProgramsPidRewardsRidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.offer.programs)[':pid']['rewards'][':rid']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['rewards'][':rid']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.loyalty.offer.programs)[':pid']['rewards'][':rid']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyOfferProgramsPidRewardsRidQueryKey>
  >({
    queryKey: getLoyaltyOfferProgramsPidRewardsRidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.offer.programs[':pid'].rewards[':rid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyOfferProgramsPidRewardsRid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.offer.programs)[':pid']['rewards'][':rid']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['rewards'][':rid']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.offer.programs)[':pid']['rewards'][':rid']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidRewardsRidQueryKey>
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
      ...getLoyaltyOfferProgramsPidRewardsRidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyOfferProgramsPidRewardsRid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.offer.programs)[':pid']['rewards'][':rid']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['rewards'][':rid']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.offer.programs)[':pid']['rewards'][':rid']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidRewardsRidQueryKey>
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
      ...getLoyaltyOfferProgramsPidRewardsRidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLoyaltyOfferProgramsPidVouchersQueryKey(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['vouchers']['$get']>,
) {
  return ['loyalty', '/loyalty/offer/programs/:pid/vouchers', args] as const
}

export function getLoyaltyOfferProgramsPidVouchersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['vouchers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['vouchers']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['vouchers']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyOfferProgramsPidVouchersQueryKey>
  >({
    queryKey: getLoyaltyOfferProgramsPidVouchersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.offer.programs[':pid'].vouchers.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyOfferProgramsPidVouchers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['vouchers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['vouchers']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.loyalty.offer.programs)[':pid']['vouchers']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidVouchersQueryKey>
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
      ...getLoyaltyOfferProgramsPidVouchersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyOfferProgramsPidVouchers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.offer.programs)[':pid']['vouchers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.offer.programs)[':pid']['vouchers']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.loyalty.offer.programs)[':pid']['vouchers']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidVouchersQueryKey>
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
      ...getLoyaltyOfferProgramsPidVouchersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLoyaltyTierProgramsPidContactsCidTiersTidMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid', 'POST'] as const
}

export function getPostLoyaltyTierProgramsPidContactsCidTiersTidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.tier.programs)[':pid']['contacts'][':cid']['tiers'][':tid']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.tier.programs)[':pid']['contacts'][':cid']['tiers'][':tid']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyTierProgramsPidContactsCidTiersTidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.tier.programs)[':pid']['contacts'][':cid']['tiers'][':tid']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.tier.programs[':pid'].contacts[':cid'].tiers[':tid'].$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyTierProgramsPidContactsCidTiersTid<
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
                  (typeof client.loyalty.tier.programs)[':pid']['contacts'][':cid']['tiers'][':tid']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.tier.programs)[':pid']['contacts'][':cid']['tiers'][':tid']['$post']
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
  const mutationDefaults = getPostLoyaltyTierProgramsPidContactsCidTiersTidMutationOptions<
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

export function getLoyaltyTierProgramsPidTierGroupsQueryKey(
  args: InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$get']>,
) {
  return ['loyalty', '/loyalty/tier/programs/:pid/tier-groups', args] as const
}

export function getLoyaltyTierProgramsPidTierGroupsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsQueryKey>
  >({
    queryKey: getLoyaltyTierProgramsPidTierGroupsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.tier.programs[':pid']['tier-groups'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyTierProgramsPidTierGroups<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsQueryKey>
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
      ...getLoyaltyTierProgramsPidTierGroupsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyTierProgramsPidTierGroups<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsQueryKey>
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
      ...getLoyaltyTierProgramsPidTierGroupsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLoyaltyTierProgramsPidTierGroupsMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/:pid/tier-groups', 'POST'] as const
}

export function getPostLoyaltyTierProgramsPidTierGroupsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyTierProgramsPidTierGroupsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$post']>,
    ) {
      return parseResponse(client.loyalty.tier.programs[':pid']['tier-groups'].$post(args, options))
    },
  })
}

export function usePostLoyaltyTierProgramsPidTierGroups<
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
                ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$post']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostLoyaltyTierProgramsPidTierGroupsMutationOptions<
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

export function getLoyaltyTierProgramsPidTierGroupsGidQueryKey(
  args: InferRequestType<
    (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$get']
  >,
) {
  return ['loyalty', '/loyalty/tier/programs/:pid/tier-groups/:gid', args] as const
}

export function getLoyaltyTierProgramsPidTierGroupsGidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsGidQueryKey>
  >({
    queryKey: getLoyaltyTierProgramsPidTierGroupsGidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.tier.programs[':pid']['tier-groups'][':gid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyTierProgramsPidTierGroupsGid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsGidQueryKey>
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
      ...getLoyaltyTierProgramsPidTierGroupsGidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyTierProgramsPidTierGroupsGid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsGidQueryKey>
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
      ...getLoyaltyTierProgramsPidTierGroupsGidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutLoyaltyTierProgramsPidTierGroupsGidMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/:pid/tier-groups/:gid', 'PUT'] as const
}

export function getPutLoyaltyTierProgramsPidTierGroupsGidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutLoyaltyTierProgramsPidTierGroupsGidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$put']
      >,
    ) {
      return parseResponse(
        client.loyalty.tier.programs[':pid']['tier-groups'][':gid'].$put(args, options),
      )
    },
  })
}

export function usePutLoyaltyTierProgramsPidTierGroupsGid<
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
                  (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$put']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$put']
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
  const mutationDefaults = getPutLoyaltyTierProgramsPidTierGroupsGidMutationOptions<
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

export function getDeleteLoyaltyTierProgramsPidTierGroupsGidMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/:pid/tier-groups/:gid', 'DELETE'] as const
}

export function getDeleteLoyaltyTierProgramsPidTierGroupsGidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyTierProgramsPidTierGroupsGidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$delete']
      >,
    ) {
      return parseResponse(
        client.loyalty.tier.programs[':pid']['tier-groups'][':gid'].$delete(args, options),
      )
    },
  })
}

export function useDeleteLoyaltyTierProgramsPidTierGroupsGid<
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
                    (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$delete']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<
          (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['$delete']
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
  const mutationDefaults = getDeleteLoyaltyTierProgramsPidTierGroupsGidMutationOptions<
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

export function getPostLoyaltyTierProgramsPidTierGroupsGidTiersMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/:pid/tier-groups/:gid/tiers', 'POST'] as const
}

export function getPostLoyaltyTierProgramsPidTierGroupsGidTiersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['tiers']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['tiers']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyTierProgramsPidTierGroupsGidTiersMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['tiers']['$post']
      >,
    ) {
      return parseResponse(
        client.loyalty.tier.programs[':pid']['tier-groups'][':gid'].tiers.$post(args, options),
      )
    },
  })
}

export function usePostLoyaltyTierProgramsPidTierGroupsGidTiers<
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
                  (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['tiers']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.loyalty.tier.programs)[':pid']['tier-groups'][':gid']['tiers']['$post']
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
  const mutationDefaults = getPostLoyaltyTierProgramsPidTierGroupsGidTiersMutationOptions<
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

export function getLoyaltyTierProgramsPidTiersQueryKey(
  args: InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tiers']['$get']>,
) {
  return ['loyalty', '/loyalty/tier/programs/:pid/tiers', args] as const
}

export function getLoyaltyTierProgramsPidTiersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tiers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tiers']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tiers']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getLoyaltyTierProgramsPidTiersQueryKey>
  >({
    queryKey: getLoyaltyTierProgramsPidTiersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loyalty.tier.programs[':pid'].tiers.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useLoyaltyTierProgramsPidTiers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tiers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tiers']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tiers']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyTierProgramsPidTiersQueryKey>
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
      ...getLoyaltyTierProgramsPidTiersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyTierProgramsPidTiers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tiers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tiers']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tiers']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getLoyaltyTierProgramsPidTiersQueryKey>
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
      ...getLoyaltyTierProgramsPidTiersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutLoyaltyTierProgramsPidTiersTidMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/:pid/tiers/:tid', 'PUT'] as const
}

export function getPutLoyaltyTierProgramsPidTiersTidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tiers'][':tid']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tiers'][':tid']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutLoyaltyTierProgramsPidTiersTidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.tier.programs)[':pid']['tiers'][':tid']['$put']
      >,
    ) {
      return parseResponse(client.loyalty.tier.programs[':pid'].tiers[':tid'].$put(args, options))
    },
  })
}

export function usePutLoyaltyTierProgramsPidTiersTid<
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
                ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tiers'][':tid']['$put']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tiers'][':tid']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutLoyaltyTierProgramsPidTiersTidMutationOptions<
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

export function getDeleteLoyaltyTierProgramsPidTiersTidMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/:pid/tiers/:tid', 'DELETE'] as const
}

export function getDeleteLoyaltyTierProgramsPidTiersTidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.loyalty.tier.programs)[':pid']['tiers'][':tid']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tiers'][':tid']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyTierProgramsPidTiersTidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.loyalty.tier.programs)[':pid']['tiers'][':tid']['$delete']
      >,
    ) {
      return parseResponse(
        client.loyalty.tier.programs[':pid'].tiers[':tid'].$delete(args, options),
      )
    },
  })
}

export function useDeleteLoyaltyTierProgramsPidTiersTid<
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
                    (typeof client.loyalty.tier.programs)[':pid']['tiers'][':tid']['$delete']
                  >
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.loyalty.tier.programs)[':pid']['tiers'][':tid']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteLoyaltyTierProgramsPidTiersTidMutationOptions<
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

export function getWalletPassesPassIdInstallUrlContactIdQueryKey(
  args: InferRequestType<
    (typeof client.wallet.passes)[':passId']['installUrl'][':contactId']['$get']
  >,
) {
  return ['wallet', '/wallet/passes/:passId/installUrl/:contactId', args] as const
}

export function getWalletPassesPassIdInstallUrlContactIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.wallet.passes)[':passId']['installUrl'][':contactId']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.wallet.passes)[':passId']['installUrl'][':contactId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.wallet.passes)[':passId']['installUrl'][':contactId']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWalletPassesPassIdInstallUrlContactIdQueryKey>
  >({
    queryKey: getWalletPassesPassIdInstallUrlContactIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.wallet.passes[':passId'].installUrl[':contactId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useWalletPassesPassIdInstallUrlContactId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.wallet.passes)[':passId']['installUrl'][':contactId']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.wallet.passes)[':passId']['installUrl'][':contactId']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.wallet.passes)[':passId']['installUrl'][':contactId']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWalletPassesPassIdInstallUrlContactIdQueryKey>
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
      ...getWalletPassesPassIdInstallUrlContactIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletPassesPassIdInstallUrlContactId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.wallet.passes)[':passId']['installUrl'][':contactId']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.wallet.passes)[':passId']['installUrl'][':contactId']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.wallet.passes)[':passId']['installUrl'][':contactId']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWalletPassesPassIdInstallUrlContactIdQueryKey>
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
      ...getWalletPassesPassIdInstallUrlContactIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWalletPassesInstallationIdRedeemMutationKey() {
  return ['wallet', '/wallet/passes/:installationId/redeem', 'POST'] as const
}

export function getPostWalletPassesInstallationIdRedeemMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.wallet.passes)[':installationId']['redeem']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.wallet.passes)[':installationId']['redeem']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostWalletPassesInstallationIdRedeemMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.wallet.passes)[':installationId']['redeem']['$post']>,
    ) {
      return parseResponse(client.wallet.passes[':installationId'].redeem.$post(args, options))
    },
  })
}

export function usePostWalletPassesInstallationIdRedeem<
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
                ReturnType<(typeof client.wallet.passes)[':installationId']['redeem']['$post']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.wallet.passes)[':installationId']['redeem']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostWalletPassesInstallationIdRedeemMutationOptions<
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

export function getAutomationCatalogQueryKey(
  args: InferRequestType<typeof client.automation.catalog.$get>,
) {
  return ['automation', '/automation/catalog', args] as const
}

export function getAutomationCatalogQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.automation.catalog.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.automation.catalog.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.automation.catalog.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getAutomationCatalogQueryKey>
  >({
    queryKey: getAutomationCatalogQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.automation.catalog.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useAutomationCatalog<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.automation.catalog.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.automation.catalog.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.automation.catalog.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAutomationCatalogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAutomationCatalogQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAutomationCatalog<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.automation.catalog.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.automation.catalog.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.automation.catalog.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAutomationCatalogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAutomationCatalogQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAutomationCatalogTypeSchemaQueryKey(
  args: InferRequestType<(typeof client.automation.catalog)[':type']['schema']['$get']>,
) {
  return ['automation', '/automation/catalog/:type/schema', args] as const
}

export function getAutomationCatalogTypeSchemaQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.automation.catalog)[':type']['schema']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.automation.catalog)[':type']['schema']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.automation.catalog)[':type']['schema']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAutomationCatalogTypeSchemaQueryKey>
  >({
    queryKey: getAutomationCatalogTypeSchemaQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.automation.catalog[':type'].schema.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useAutomationCatalogTypeSchema<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.automation.catalog)[':type']['schema']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.automation.catalog)[':type']['schema']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.automation.catalog)[':type']['schema']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAutomationCatalogTypeSchemaQueryKey>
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
      ...getAutomationCatalogTypeSchemaQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationCatalogTypeSchema<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.automation.catalog)[':type']['schema']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.automation.catalog)[':type']['schema']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.automation.catalog)[':type']['schema']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAutomationCatalogTypeSchemaQueryKey>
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
      ...getAutomationCatalogTypeSchemaQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAutomationWorkflowsQueryKey(
  args: InferRequestType<typeof client.automation.workflows.$get>,
) {
  return ['automation', '/automation/workflows', args] as const
}

export function getAutomationWorkflowsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.automation.workflows.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.automation.workflows.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.automation.workflows.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getAutomationWorkflowsQueryKey>
  >({
    queryKey: getAutomationWorkflowsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.automation.workflows.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useAutomationWorkflows<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.automation.workflows.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.automation.workflows.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.automation.workflows.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAutomationWorkflowsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAutomationWorkflows<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.automation.workflows.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.automation.workflows.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.automation.workflows.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAutomationWorkflowsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAutomationWorkflowsMutationKey() {
  return ['automation', '/automation/workflows', 'POST'] as const
}

export function getPostAutomationWorkflowsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.automation.workflows.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.automation.workflows.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostAutomationWorkflowsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.automation.workflows.$post>) {
      return parseResponse(client.automation.workflows.$post(args, options))
    },
  })
}

export function usePostAutomationWorkflows<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.automation.workflows.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.automation.workflows.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAutomationWorkflowsMutationOptions<TError, TOnMutateResult>(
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

export function getPostAutomationWorkflowsValidateMutationKey() {
  return ['automation', '/automation/workflows/validate', 'POST'] as const
}

export function getPostAutomationWorkflowsValidateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.automation.workflows.validate.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.automation.workflows.validate.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostAutomationWorkflowsValidateMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.automation.workflows.validate.$post>) {
      return parseResponse(client.automation.workflows.validate.$post(args, options))
    },
  })
}

export function usePostAutomationWorkflowsValidate<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.automation.workflows.validate.$post>>
            >
          >
        >,
        TError,
        InferRequestType<typeof client.automation.workflows.validate.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAutomationWorkflowsValidateMutationOptions<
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

export function getAutomationWorkflowsWorkflowIdQueryKey(
  args: InferRequestType<(typeof client.automation.workflows)[':workflowId']['$get']>,
) {
  return ['automation', '/automation/workflows/:workflowId', args] as const
}

export function getAutomationWorkflowsWorkflowIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.automation.workflows)[':workflowId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAutomationWorkflowsWorkflowIdQueryKey>
  >({
    queryKey: getAutomationWorkflowsWorkflowIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.automation.workflows[':workflowId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useAutomationWorkflowsWorkflowId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.automation.workflows)[':workflowId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsWorkflowIdQueryKey>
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
      ...getAutomationWorkflowsWorkflowIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationWorkflowsWorkflowId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.automation.workflows)[':workflowId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsWorkflowIdQueryKey>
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
      ...getAutomationWorkflowsWorkflowIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAutomationWorkflowsWorkflowIdMutationKey() {
  return ['automation', '/automation/workflows/:workflowId', 'PUT'] as const
}

export function getPutAutomationWorkflowsWorkflowIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.automation.workflows)[':workflowId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutAutomationWorkflowsWorkflowIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.automation.workflows)[':workflowId']['$put']>,
    ) {
      return parseResponse(client.automation.workflows[':workflowId'].$put(args, options))
    },
  })
}

export function usePutAutomationWorkflowsWorkflowId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['$put']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.automation.workflows)[':workflowId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutAutomationWorkflowsWorkflowIdMutationOptions<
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

export function getAutomationWorkflowsWorkflowIdMetricsQueryKey(
  args: InferRequestType<(typeof client.automation.workflows)[':workflowId']['metrics']['$get']>,
) {
  return ['automation', '/automation/workflows/:workflowId/metrics', args] as const
}

export function getAutomationWorkflowsWorkflowIdMetricsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['metrics']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.automation.workflows)[':workflowId']['metrics']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.automation.workflows)[':workflowId']['metrics']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAutomationWorkflowsWorkflowIdMetricsQueryKey>
  >({
    queryKey: getAutomationWorkflowsWorkflowIdMetricsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.automation.workflows[':workflowId'].metrics.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useAutomationWorkflowsWorkflowIdMetrics<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['metrics']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.automation.workflows)[':workflowId']['metrics']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.automation.workflows)[':workflowId']['metrics']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsWorkflowIdMetricsQueryKey>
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
      ...getAutomationWorkflowsWorkflowIdMetricsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationWorkflowsWorkflowIdMetrics<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['metrics']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.automation.workflows)[':workflowId']['metrics']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.automation.workflows)[':workflowId']['metrics']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsWorkflowIdMetricsQueryKey>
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
      ...getAutomationWorkflowsWorkflowIdMetricsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAutomationWorkflowsWorkflowIdStatusMutationKey() {
  return ['automation', '/automation/workflows/:workflowId/status', 'PUT'] as const
}

export function getPutAutomationWorkflowsWorkflowIdStatusMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.automation.workflows)[':workflowId']['status']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.automation.workflows)[':workflowId']['status']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutAutomationWorkflowsWorkflowIdStatusMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.automation.workflows)[':workflowId']['status']['$put']>,
    ) {
      return parseResponse(client.automation.workflows[':workflowId'].status.$put(args, options))
    },
  })
}

export function usePutAutomationWorkflowsWorkflowIdStatus<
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
                ReturnType<(typeof client.automation.workflows)[':workflowId']['status']['$put']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.automation.workflows)[':workflowId']['status']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutAutomationWorkflowsWorkflowIdStatusMutationOptions<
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

export function getEmailCampaignsQueryKey(
  args: InferRequestType<typeof client.emailCampaigns.$get>,
) {
  return ['emailCampaigns', '/emailCampaigns', args] as const
}

export function getEmailCampaignsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.emailCampaigns.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.emailCampaigns.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.emailCampaigns.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getEmailCampaignsQueryKey>
  >({
    queryKey: getEmailCampaignsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.emailCampaigns.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useEmailCampaigns<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.emailCampaigns.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.emailCampaigns.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.emailCampaigns.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailCampaignsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailCampaigns<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.emailCampaigns.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.emailCampaigns.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.emailCampaigns.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailCampaignsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEmailCampaignsMutationKey() {
  return ['emailCampaigns', '/emailCampaigns', 'POST'] as const
}

export function getPostEmailCampaignsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.emailCampaigns.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.emailCampaigns.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.emailCampaigns.$post>) {
      return parseResponse(client.emailCampaigns.$post(args, options))
    },
  })
}

export function usePostEmailCampaigns<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.emailCampaigns.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.emailCampaigns.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEmailCampaignsMutationOptions<TError, TOnMutateResult>(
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

export function getPostEmailCampaignsImagesMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/images', 'POST'] as const
}

export function getPostEmailCampaignsImagesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.emailCampaigns.images.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.emailCampaigns.images.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsImagesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.emailCampaigns.images.$post>) {
      return parseResponse(client.emailCampaigns.images.$post(args, options))
    },
  })
}

export function usePostEmailCampaignsImages<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.emailCampaigns.images.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.emailCampaigns.images.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEmailCampaignsImagesMutationOptions<TError, TOnMutateResult>(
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

export function getEmailCampaignsCampaignIdQueryKey(
  args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['$get']>,
) {
  return ['emailCampaigns', '/emailCampaigns/:campaignId', args] as const
}

export function getEmailCampaignsCampaignIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEmailCampaignsCampaignIdQueryKey>
  >({
    queryKey: getEmailCampaignsCampaignIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.emailCampaigns[':campaignId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useEmailCampaignsCampaignId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdQueryKey>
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
      ...getEmailCampaignsCampaignIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailCampaignsCampaignId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdQueryKey>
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
      ...getEmailCampaignsCampaignIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutEmailCampaignsCampaignIdMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/:campaignId', 'PUT'] as const
}

export function getPutEmailCampaignsCampaignIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.emailCampaigns)[':campaignId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutEmailCampaignsCampaignIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['$put']>,
    ) {
      return parseResponse(client.emailCampaigns[':campaignId'].$put(args, options))
    },
  })
}

export function usePutEmailCampaignsCampaignId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.emailCampaigns)[':campaignId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutEmailCampaignsCampaignIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteEmailCampaignsCampaignIdMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/:campaignId', 'DELETE'] as const
}

export function getDeleteEmailCampaignsCampaignIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.emailCampaigns)[':campaignId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteEmailCampaignsCampaignIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['$delete']>,
    ) {
      return parseResponse(client.emailCampaigns[':campaignId'].$delete(args, options))
    },
  })
}

export function useDeleteEmailCampaignsCampaignId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.emailCampaigns)[':campaignId']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteEmailCampaignsCampaignIdMutationOptions<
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

export function getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey(
  args: InferRequestType<
    (typeof client.emailCampaigns)[':campaignId']['abTestCampaignResult']['$get']
  >,
) {
  return ['emailCampaigns', '/emailCampaigns/:campaignId/abTestCampaignResult', args] as const
}

export function getEmailCampaignsCampaignIdAbTestCampaignResultQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.emailCampaigns)[':campaignId']['abTestCampaignResult']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.emailCampaigns)[':campaignId']['abTestCampaignResult']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.emailCampaigns)[':campaignId']['abTestCampaignResult']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey>
  >({
    queryKey: getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.emailCampaigns[':campaignId'].abTestCampaignResult.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useEmailCampaignsCampaignIdAbTestCampaignResult<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.emailCampaigns)[':campaignId']['abTestCampaignResult']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.emailCampaigns)[':campaignId']['abTestCampaignResult']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.emailCampaigns)[':campaignId']['abTestCampaignResult']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey>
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
      ...getEmailCampaignsCampaignIdAbTestCampaignResultQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailCampaignsCampaignIdAbTestCampaignResult<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.emailCampaigns)[':campaignId']['abTestCampaignResult']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.emailCampaigns)[':campaignId']['abTestCampaignResult']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client.emailCampaigns)[':campaignId']['abTestCampaignResult']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey>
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
      ...getEmailCampaignsCampaignIdAbTestCampaignResultQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmailCampaignsCampaignIdExportRecipientsMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/:campaignId/exportRecipients', 'POST'] as const
}

export function getPostEmailCampaignsCampaignIdExportRecipientsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.emailCampaigns)[':campaignId']['exportRecipients']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.emailCampaigns)[':campaignId']['exportRecipients']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsCampaignIdExportRecipientsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.emailCampaigns)[':campaignId']['exportRecipients']['$post']
      >,
    ) {
      return parseResponse(
        client.emailCampaigns[':campaignId'].exportRecipients.$post(args, options),
      )
    },
  })
}

export function usePostEmailCampaignsCampaignIdExportRecipients<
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
                  (typeof client.emailCampaigns)[':campaignId']['exportRecipients']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.emailCampaigns)[':campaignId']['exportRecipients']['$post']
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
  const mutationDefaults = getPostEmailCampaignsCampaignIdExportRecipientsMutationOptions<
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

export function getPostEmailCampaignsCampaignIdSendNowMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/:campaignId/sendNow', 'POST'] as const
}

export function getPostEmailCampaignsCampaignIdSendNowMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['sendNow']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sendNow']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsCampaignIdSendNowMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sendNow']['$post']>,
    ) {
      return parseResponse(client.emailCampaigns[':campaignId'].sendNow.$post(args, options))
    },
  })
}

export function usePostEmailCampaignsCampaignIdSendNow<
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
                  ReturnType<(typeof client.emailCampaigns)[':campaignId']['sendNow']['$post']>
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sendNow']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEmailCampaignsCampaignIdSendNowMutationOptions<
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

export function getPostEmailCampaignsCampaignIdSendReportMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/:campaignId/sendReport', 'POST'] as const
}

export function getPostEmailCampaignsCampaignIdSendReportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.emailCampaigns)[':campaignId']['sendReport']['$post']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sendReport']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsCampaignIdSendReportMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sendReport']['$post']>,
    ) {
      return parseResponse(client.emailCampaigns[':campaignId'].sendReport.$post(args, options))
    },
  })
}

export function usePostEmailCampaignsCampaignIdSendReport<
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
                  ReturnType<(typeof client.emailCampaigns)[':campaignId']['sendReport']['$post']>
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sendReport']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEmailCampaignsCampaignIdSendReportMutationOptions<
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

export function getPostEmailCampaignsCampaignIdSendTestMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/:campaignId/sendTest', 'POST'] as const
}

export function getPostEmailCampaignsCampaignIdSendTestMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['sendTest']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sendTest']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsCampaignIdSendTestMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sendTest']['$post']>,
    ) {
      return parseResponse(client.emailCampaigns[':campaignId'].sendTest.$post(args, options))
    },
  })
}

export function usePostEmailCampaignsCampaignIdSendTest<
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
                  ReturnType<(typeof client.emailCampaigns)[':campaignId']['sendTest']['$post']>
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sendTest']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEmailCampaignsCampaignIdSendTestMutationOptions<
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

export function getEmailCampaignsCampaignIdSharedUrlQueryKey(
  args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sharedUrl']['$get']>,
) {
  return ['emailCampaigns', '/emailCampaigns/:campaignId/sharedUrl', args] as const
}

export function getEmailCampaignsCampaignIdSharedUrlQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['sharedUrl']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sharedUrl']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['sharedUrl']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEmailCampaignsCampaignIdSharedUrlQueryKey>
  >({
    queryKey: getEmailCampaignsCampaignIdSharedUrlQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.emailCampaigns[':campaignId'].sharedUrl.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useEmailCampaignsCampaignIdSharedUrl<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['sharedUrl']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sharedUrl']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.emailCampaigns)[':campaignId']['sharedUrl']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdSharedUrlQueryKey>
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
      ...getEmailCampaignsCampaignIdSharedUrlQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailCampaignsCampaignIdSharedUrl<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['sharedUrl']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['sharedUrl']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client.emailCampaigns)[':campaignId']['sharedUrl']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdSharedUrlQueryKey>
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
      ...getEmailCampaignsCampaignIdSharedUrlQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutEmailCampaignsCampaignIdStatusMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/:campaignId/status', 'PUT'] as const
}

export function getPutEmailCampaignsCampaignIdStatusMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['status']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.emailCampaigns)[':campaignId']['status']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutEmailCampaignsCampaignIdStatusMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.emailCampaigns)[':campaignId']['status']['$put']>,
    ) {
      return parseResponse(client.emailCampaigns[':campaignId'].status.$put(args, options))
    },
  })
}

export function usePutEmailCampaignsCampaignIdStatus<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.emailCampaigns)[':campaignId']['status']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.emailCampaigns)[':campaignId']['status']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutEmailCampaignsCampaignIdStatusMutationOptions<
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

export function getSmsCampaignsQueryKey(args: InferRequestType<typeof client.smsCampaigns.$get>) {
  return ['smsCampaigns', '/smsCampaigns', args] as const
}

export function getSmsCampaignsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smsCampaigns.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.smsCampaigns.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smsCampaigns.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getSmsCampaignsQueryKey>
  >({
    queryKey: getSmsCampaignsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.smsCampaigns.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useSmsCampaigns<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smsCampaigns.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smsCampaigns.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smsCampaigns.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSmsCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmsCampaignsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmsCampaigns<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smsCampaigns.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smsCampaigns.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smsCampaigns.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSmsCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmsCampaignsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSmsCampaignsMutationKey() {
  return ['smsCampaigns', '/smsCampaigns', 'POST'] as const
}

export function getPostSmsCampaignsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smsCampaigns.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.smsCampaigns.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.smsCampaigns.$post>) {
      return parseResponse(client.smsCampaigns.$post(args, options))
    },
  })
}

export function usePostSmsCampaigns<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smsCampaigns.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.smsCampaigns.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmsCampaignsMutationOptions<TError, TOnMutateResult>(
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

export function getSmsCampaignsCampaignIdQueryKey(
  args: InferRequestType<(typeof client.smsCampaigns)[':campaignId']['$get']>,
) {
  return ['smsCampaigns', '/smsCampaigns/:campaignId', args] as const
}

export function getSmsCampaignsCampaignIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smsCampaigns)[':campaignId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSmsCampaignsCampaignIdQueryKey>
  >({
    queryKey: getSmsCampaignsCampaignIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.smsCampaigns[':campaignId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useSmsCampaignsCampaignId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smsCampaigns)[':campaignId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmsCampaignsCampaignIdQueryKey>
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
      ...getSmsCampaignsCampaignIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSmsCampaignsCampaignId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smsCampaigns)[':campaignId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmsCampaignsCampaignIdQueryKey>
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
      ...getSmsCampaignsCampaignIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSmsCampaignsCampaignIdMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/:campaignId', 'PUT'] as const
}

export function getPutSmsCampaignsCampaignIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smsCampaigns)[':campaignId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutSmsCampaignsCampaignIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.smsCampaigns)[':campaignId']['$put']>) {
      return parseResponse(client.smsCampaigns[':campaignId'].$put(args, options))
    },
  })
}

export function usePutSmsCampaignsCampaignId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smsCampaigns)[':campaignId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutSmsCampaignsCampaignIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSmsCampaignsCampaignIdMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/:campaignId', 'DELETE'] as const
}

export function getDeleteSmsCampaignsCampaignIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smsCampaigns)[':campaignId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteSmsCampaignsCampaignIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smsCampaigns)[':campaignId']['$delete']>,
    ) {
      return parseResponse(client.smsCampaigns[':campaignId'].$delete(args, options))
    },
  })
}

export function useDeleteSmsCampaignsCampaignId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smsCampaigns)[':campaignId']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteSmsCampaignsCampaignIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostSmsCampaignsCampaignIdExportRecipientsMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/:campaignId/exportRecipients', 'POST'] as const
}

export function getPostSmsCampaignsCampaignIdExportRecipientsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.smsCampaigns)[':campaignId']['exportRecipients']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.smsCampaigns)[':campaignId']['exportRecipients']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsCampaignIdExportRecipientsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.smsCampaigns)[':campaignId']['exportRecipients']['$post']
      >,
    ) {
      return parseResponse(client.smsCampaigns[':campaignId'].exportRecipients.$post(args, options))
    },
  })
}

export function usePostSmsCampaignsCampaignIdExportRecipients<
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
                ReturnType<(typeof client.smsCampaigns)[':campaignId']['exportRecipients']['$post']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.smsCampaigns)[':campaignId']['exportRecipients']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmsCampaignsCampaignIdExportRecipientsMutationOptions<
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

export function getPostSmsCampaignsCampaignIdSendNowMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/:campaignId/sendNow', 'POST'] as const
}

export function getPostSmsCampaignsCampaignIdSendNowMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['sendNow']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smsCampaigns)[':campaignId']['sendNow']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsCampaignIdSendNowMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smsCampaigns)[':campaignId']['sendNow']['$post']>,
    ) {
      return parseResponse(client.smsCampaigns[':campaignId'].sendNow.$post(args, options))
    },
  })
}

export function usePostSmsCampaignsCampaignIdSendNow<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['sendNow']['$post']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smsCampaigns)[':campaignId']['sendNow']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmsCampaignsCampaignIdSendNowMutationOptions<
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

export function getPostSmsCampaignsCampaignIdSendReportMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/:campaignId/sendReport', 'POST'] as const
}

export function getPostSmsCampaignsCampaignIdSendReportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['sendReport']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smsCampaigns)[':campaignId']['sendReport']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsCampaignIdSendReportMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smsCampaigns)[':campaignId']['sendReport']['$post']>,
    ) {
      return parseResponse(client.smsCampaigns[':campaignId'].sendReport.$post(args, options))
    },
  })
}

export function usePostSmsCampaignsCampaignIdSendReport<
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
                  ReturnType<(typeof client.smsCampaigns)[':campaignId']['sendReport']['$post']>
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smsCampaigns)[':campaignId']['sendReport']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmsCampaignsCampaignIdSendReportMutationOptions<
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

export function getPostSmsCampaignsCampaignIdSendTestMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/:campaignId/sendTest', 'POST'] as const
}

export function getPostSmsCampaignsCampaignIdSendTestMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['sendTest']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smsCampaigns)[':campaignId']['sendTest']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsCampaignIdSendTestMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smsCampaigns)[':campaignId']['sendTest']['$post']>,
    ) {
      return parseResponse(client.smsCampaigns[':campaignId'].sendTest.$post(args, options))
    },
  })
}

export function usePostSmsCampaignsCampaignIdSendTest<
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
                  ReturnType<(typeof client.smsCampaigns)[':campaignId']['sendTest']['$post']>
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smsCampaigns)[':campaignId']['sendTest']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmsCampaignsCampaignIdSendTestMutationOptions<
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

export function getPutSmsCampaignsCampaignIdStatusMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/:campaignId/status', 'PUT'] as const
}

export function getPutSmsCampaignsCampaignIdStatusMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['status']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smsCampaigns)[':campaignId']['status']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutSmsCampaignsCampaignIdStatusMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smsCampaigns)[':campaignId']['status']['$put']>,
    ) {
      return parseResponse(client.smsCampaigns[':campaignId'].status.$put(args, options))
    },
  })
}

export function usePutSmsCampaignsCampaignIdStatus<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.smsCampaigns)[':campaignId']['status']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smsCampaigns)[':campaignId']['status']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutSmsCampaignsCampaignIdStatusMutationOptions<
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

export function getWhatsappCampaignsQueryKey(
  args: InferRequestType<typeof client.whatsappCampaigns.$get>,
) {
  return ['whatsappCampaigns', '/whatsappCampaigns', args] as const
}

export function getWhatsappCampaignsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.whatsappCampaigns.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getWhatsappCampaignsQueryKey>
  >({
    queryKey: getWhatsappCampaignsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.whatsappCampaigns.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useWhatsappCampaigns<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.whatsappCampaigns.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhatsappCampaignsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhatsappCampaigns<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.whatsappCampaigns.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhatsappCampaignsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWhatsappCampaignsMutationKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns', 'POST'] as const
}

export function getPostWhatsappCampaignsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.whatsappCampaigns.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappCampaignsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.whatsappCampaigns.$post>) {
      return parseResponse(client.whatsappCampaigns.$post(args, options))
    },
  })
}

export function usePostWhatsappCampaigns<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.whatsappCampaigns.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostWhatsappCampaignsMutationOptions<TError, TOnMutateResult>(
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

export function getWhatsappCampaignsConfigQueryKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/config'] as const
}

export function getWhatsappCampaignsConfigQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.config.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.config.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWhatsappCampaignsConfigQueryKey>
  >({
    queryKey: getWhatsappCampaignsConfigQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.whatsappCampaigns.config.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useWhatsappCampaignsConfig<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.config.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.config.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhatsappCampaignsConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhatsappCampaignsConfig<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.config.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.config.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhatsappCampaignsConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWhatsappCampaignsTemplateMutationKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/template', 'POST'] as const
}

export function getPostWhatsappCampaignsTemplateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.whatsappCampaigns.template.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.whatsappCampaigns.template.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappCampaignsTemplateMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.whatsappCampaigns.template.$post>) {
      return parseResponse(client.whatsappCampaigns.template.$post(args, options))
    },
  })
}

export function usePostWhatsappCampaignsTemplate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.whatsappCampaigns.template.$post>>
            >
          >
        >,
        TError,
        InferRequestType<typeof client.whatsappCampaigns.template.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostWhatsappCampaignsTemplateMutationOptions<TError, TOnMutateResult>(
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

export function getWhatsappCampaignsTemplateListQueryKey(
  args: InferRequestType<(typeof client.whatsappCampaigns)['template-list']['$get']>,
) {
  return ['whatsappCampaigns', '/whatsappCampaigns/template-list', args] as const
}

export function getWhatsappCampaignsTemplateListQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.whatsappCampaigns)['template-list']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWhatsappCampaignsTemplateListQueryKey>
  >({
    queryKey: getWhatsappCampaignsTemplateListQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.whatsappCampaigns['template-list'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useWhatsappCampaignsTemplateList<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.whatsappCampaigns)['template-list']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsTemplateListQueryKey>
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
      ...getWhatsappCampaignsTemplateListQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWhatsappCampaignsTemplateList<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.whatsappCampaigns)['template-list']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsTemplateListQueryKey>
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
      ...getWhatsappCampaignsTemplateListQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWhatsappCampaignsTemplateApprovalTemplateIdMutationKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/template/approval/:templateId', 'POST'] as const
}

export function getPostWhatsappCampaignsTemplateApprovalTemplateIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.whatsappCampaigns.template.approval)[':templateId']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.whatsappCampaigns.template.approval)[':templateId']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappCampaignsTemplateApprovalTemplateIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.whatsappCampaigns.template.approval)[':templateId']['$post']
      >,
    ) {
      return parseResponse(
        client.whatsappCampaigns.template.approval[':templateId'].$post(args, options),
      )
    },
  })
}

export function usePostWhatsappCampaignsTemplateApprovalTemplateId<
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
                  (typeof client.whatsappCampaigns.template.approval)[':templateId']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client.whatsappCampaigns.template.approval)[':templateId']['$post']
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
  const mutationDefaults = getPostWhatsappCampaignsTemplateApprovalTemplateIdMutationOptions<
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

export function getWhatsappCampaignsCampaignIdQueryKey(
  args: InferRequestType<(typeof client.whatsappCampaigns)[':campaignId']['$get']>,
) {
  return ['whatsappCampaigns', '/whatsappCampaigns/:campaignId', args] as const
}

export function getWhatsappCampaignsCampaignIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.whatsappCampaigns)[':campaignId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.whatsappCampaigns)[':campaignId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.whatsappCampaigns)[':campaignId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWhatsappCampaignsCampaignIdQueryKey>
  >({
    queryKey: getWhatsappCampaignsCampaignIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.whatsappCampaigns[':campaignId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useWhatsappCampaignsCampaignId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.whatsappCampaigns)[':campaignId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.whatsappCampaigns)[':campaignId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.whatsappCampaigns)[':campaignId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsCampaignIdQueryKey>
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
      ...getWhatsappCampaignsCampaignIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWhatsappCampaignsCampaignId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.whatsappCampaigns)[':campaignId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.whatsappCampaigns)[':campaignId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.whatsappCampaigns)[':campaignId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsCampaignIdQueryKey>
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
      ...getWhatsappCampaignsCampaignIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWhatsappCampaignsCampaignIdMutationKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/:campaignId', 'PUT'] as const
}

export function getPutWhatsappCampaignsCampaignIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.whatsappCampaigns)[':campaignId']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.whatsappCampaigns)[':campaignId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutWhatsappCampaignsCampaignIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.whatsappCampaigns)[':campaignId']['$put']>,
    ) {
      return parseResponse(client.whatsappCampaigns[':campaignId'].$put(args, options))
    },
  })
}

export function usePutWhatsappCampaignsCampaignId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.whatsappCampaigns)[':campaignId']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.whatsappCampaigns)[':campaignId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutWhatsappCampaignsCampaignIdMutationOptions<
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

export function getDeleteWhatsappCampaignsCampaignIdMutationKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/:campaignId', 'DELETE'] as const
}

export function getDeleteWhatsappCampaignsCampaignIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.whatsappCampaigns)[':campaignId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.whatsappCampaigns)[':campaignId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteWhatsappCampaignsCampaignIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.whatsappCampaigns)[':campaignId']['$delete']>,
    ) {
      return parseResponse(client.whatsappCampaigns[':campaignId'].$delete(args, options))
    },
  })
}

export function useDeleteWhatsappCampaignsCampaignId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.whatsappCampaigns)[':campaignId']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.whatsappCampaigns)[':campaignId']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteWhatsappCampaignsCampaignIdMutationOptions<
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

export function getCompaniesQueryKey(args: InferRequestType<typeof client.companies.$get>) {
  return ['companies', '/companies', args] as const
}

export function getCompaniesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.companies.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.companies.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.companies.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getCompaniesQueryKey>
  >({
    queryKey: getCompaniesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.companies.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCompanies<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.companies.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.companies.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.companies.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompaniesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanies<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.companies.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.companies.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.companies.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompaniesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCompaniesMutationKey() {
  return ['companies', '/companies', 'POST'] as const
}

export function getPostCompaniesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.companies.$post>>>>>,
    TError,
    InferRequestType<typeof client.companies.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.companies.$post>) {
      return parseResponse(client.companies.$post(args, options))
    },
  })
}

export function usePostCompanies<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.companies.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.companies.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCompaniesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCompaniesImportMutationKey() {
  return ['companies', '/companies/import', 'POST'] as const
}

export function getPostCompaniesImportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.companies.import.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.companies.import.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesImportMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.companies.import.$post>) {
      return parseResponse(client.companies.import.$post(args, options))
    },
  })
}

export function usePostCompaniesImport<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.companies.import.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.companies.import.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCompaniesImportMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCompaniesLinkUnlinkIdMutationKey() {
  return ['companies', '/companies/link-unlink/:id', 'PATCH'] as const
}

export function getPatchCompaniesLinkUnlinkIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.companies)['link-unlink'][':id']['$patch']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.companies)['link-unlink'][':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesLinkUnlinkIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.companies)['link-unlink'][':id']['$patch']>,
    ) {
      return parseResponse(client.companies['link-unlink'][':id'].$patch(args, options))
    },
  })
}

export function usePatchCompaniesLinkUnlinkId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.companies)['link-unlink'][':id']['$patch']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.companies)['link-unlink'][':id']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchCompaniesLinkUnlinkIdMutationOptions<TError, TOnMutateResult>(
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

export function getCompaniesIdQueryKey(
  args: InferRequestType<(typeof client.companies)[':id']['$get']>,
) {
  return ['companies', '/companies/:id', args] as const
}

export function getCompaniesIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.companies)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.companies)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.companies)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCompaniesIdQueryKey>
  >({
    queryKey: getCompaniesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.companies[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCompaniesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.companies)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.companies)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.companies)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCompaniesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompaniesIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompaniesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.companies)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.companies)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.companies)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCompaniesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompaniesIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCompaniesIdMutationKey() {
  return ['companies', '/companies/:id', 'DELETE'] as const
}

export function getDeleteCompaniesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.companies)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.companies)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteCompaniesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.companies)[':id']['$delete']>) {
      return parseResponse(client.companies[':id'].$delete(args, options))
    },
  })
}

export function useDeleteCompaniesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.companies)[':id']['$delete']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.companies)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteCompaniesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCompaniesIdMutationKey() {
  return ['companies', '/companies/:id', 'PATCH'] as const
}

export function getPatchCompaniesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.companies)[':id']['$patch']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.companies)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.companies)[':id']['$patch']>) {
      return parseResponse(client.companies[':id'].$patch(args, options))
    },
  })
}

export function usePatchCompaniesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.companies)[':id']['$patch']>>>
          >
        >,
        TError,
        InferRequestType<(typeof client.companies)[':id']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchCompaniesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostCrmAttributesMutationKey() {
  return ['crm', '/crm/attributes', 'POST'] as const
}

export function getPostCrmAttributesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.crm.attributes.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCrmAttributesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.crm.attributes.$post>) {
      return parseResponse(client.crm.attributes.$post(args, options))
    },
  })
}

export function usePostCrmAttributes<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.crm.attributes.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCrmAttributesMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCrmAttributesIdMutationKey() {
  return ['crm', '/crm/attributes/:id', 'DELETE'] as const
}

export function getDeleteCrmAttributesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.crm.attributes)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.crm.attributes)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmAttributesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.crm.attributes)[':id']['$delete']>) {
      return parseResponse(client.crm.attributes[':id'].$delete(args, options))
    },
  })
}

export function useDeleteCrmAttributesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.crm.attributes)[':id']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.crm.attributes)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteCrmAttributesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCrmAttributesIdMutationKey() {
  return ['crm', '/crm/attributes/:id', 'PATCH'] as const
}

export function getPatchCrmAttributesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.crm.attributes)[':id']['$patch']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.crm.attributes)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchCrmAttributesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.crm.attributes)[':id']['$patch']>) {
      return parseResponse(client.crm.attributes[':id'].$patch(args, options))
    },
  })
}

export function usePatchCrmAttributesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.crm.attributes)[':id']['$patch']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.crm.attributes)[':id']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchCrmAttributesIdMutationOptions<TError, TOnMutateResult>(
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

export function getCrmAttributesCompaniesQueryKey() {
  return ['crm', '/crm/attributes/companies'] as const
}

export function getCrmAttributesCompaniesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.companies.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.companies.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCrmAttributesCompaniesQueryKey>
  >({
    queryKey: getCrmAttributesCompaniesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.attributes.companies.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useCrmAttributesCompanies<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.companies.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.companies.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmAttributesCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmAttributesCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmAttributesCompanies<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.companies.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.companies.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmAttributesCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmAttributesCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrmAttributesDealsQueryKey() {
  return ['crm', '/crm/attributes/deals'] as const
}

export function getCrmAttributesDealsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.deals.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.deals.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getCrmAttributesDealsQueryKey>
  >({
    queryKey: getCrmAttributesDealsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.attributes.deals.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useCrmAttributesDeals<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.deals.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.deals.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmAttributesDealsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmAttributesDealsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmAttributesDeals<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.deals.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.crm.attributes.deals.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmAttributesDealsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmAttributesDealsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrmDealsQueryKey(args: InferRequestType<typeof client.crm.deals.$get>) {
  return ['crm', '/crm/deals', args] as const
}

export function getCrmDealsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.deals.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.crm.deals.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.deals.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getCrmDealsQueryKey>
  >({
    queryKey: getCrmDealsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.deals.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCrmDeals<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.deals.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.crm.deals.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.deals.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCrmDealsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmDealsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmDeals<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.deals.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.crm.deals.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.deals.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCrmDealsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmDealsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmDealsMutationKey() {
  return ['crm', '/crm/deals', 'POST'] as const
}

export function getPostCrmDealsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.deals.$post>>>>>,
    TError,
    InferRequestType<typeof client.crm.deals.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCrmDealsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.crm.deals.$post>) {
      return parseResponse(client.crm.deals.$post(args, options))
    },
  })
}

export function usePostCrmDeals<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.deals.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.crm.deals.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCrmDealsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCrmDealsImportMutationKey() {
  return ['crm', '/crm/deals/import', 'POST'] as const
}

export function getPostCrmDealsImportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.deals.import.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.crm.deals.import.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCrmDealsImportMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.crm.deals.import.$post>) {
      return parseResponse(client.crm.deals.import.$post(args, options))
    },
  })
}

export function usePostCrmDealsImport<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.crm.deals.import.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.crm.deals.import.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCrmDealsImportMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCrmDealsLinkUnlinkIdMutationKey() {
  return ['crm', '/crm/deals/link-unlink/:id', 'PATCH'] as const
}

export function getPatchCrmDealsLinkUnlinkIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.crm.deals)['link-unlink'][':id']['$patch']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.crm.deals)['link-unlink'][':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchCrmDealsLinkUnlinkIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.crm.deals)['link-unlink'][':id']['$patch']>,
    ) {
      return parseResponse(client.crm.deals['link-unlink'][':id'].$patch(args, options))
    },
  })
}

export function usePatchCrmDealsLinkUnlinkId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.crm.deals)['link-unlink'][':id']['$patch']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.crm.deals)['link-unlink'][':id']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchCrmDealsLinkUnlinkIdMutationOptions<TError, TOnMutateResult>(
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

export function getCrmDealsIdQueryKey(
  args: InferRequestType<(typeof client.crm.deals)[':id']['$get']>,
) {
  return ['crm', '/crm/deals/:id', args] as const
}

export function getCrmDealsIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.deals)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.deals)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.crm.deals)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCrmDealsIdQueryKey>
  >({
    queryKey: getCrmDealsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.deals[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCrmDealsId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.deals)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.deals)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.crm.deals)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmDealsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmDealsIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmDealsId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.deals)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.deals)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.crm.deals)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmDealsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmDealsIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmDealsIdMutationKey() {
  return ['crm', '/crm/deals/:id', 'DELETE'] as const
}

export function getDeleteCrmDealsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.crm.deals)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.crm.deals)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmDealsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.crm.deals)[':id']['$delete']>) {
      return parseResponse(client.crm.deals[':id'].$delete(args, options))
    },
  })
}

export function useDeleteCrmDealsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.crm.deals)[':id']['$delete']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.crm.deals)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteCrmDealsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCrmDealsIdMutationKey() {
  return ['crm', '/crm/deals/:id', 'PATCH'] as const
}

export function getPatchCrmDealsIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.crm.deals)[':id']['$patch']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.crm.deals)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchCrmDealsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.crm.deals)[':id']['$patch']>) {
      return parseResponse(client.crm.deals[':id'].$patch(args, options))
    },
  })
}

export function usePatchCrmDealsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.crm.deals)[':id']['$patch']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.crm.deals)[':id']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchCrmDealsIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmFilesQueryKey(args: InferRequestType<typeof client.crm.files.$get>) {
  return ['crm', '/crm/files', args] as const
}

export function getCrmFilesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.files.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.crm.files.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.files.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getCrmFilesQueryKey>
  >({
    queryKey: getCrmFilesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.files.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCrmFiles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.files.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.crm.files.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.files.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCrmFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmFilesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmFiles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.files.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.crm.files.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.files.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCrmFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmFilesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmFilesMutationKey() {
  return ['crm', '/crm/files', 'POST'] as const
}

export function getPostCrmFilesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.files.$post>>>>>,
    TError,
    InferRequestType<typeof client.crm.files.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCrmFilesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.crm.files.$post>) {
      return parseResponse(client.crm.files.$post(args, options))
    },
  })
}

export function usePostCrmFiles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.files.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.crm.files.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCrmFilesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmFilesIdQueryKey(
  args: InferRequestType<(typeof client.crm.files)[':id']['$get']>,
) {
  return ['crm', '/crm/files/:id', args] as const
}

export function getCrmFilesIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.files)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCrmFilesIdQueryKey>
  >({
    queryKey: getCrmFilesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.files[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCrmFilesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.files)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmFilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmFilesIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmFilesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.files)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmFilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmFilesIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmFilesIdMutationKey() {
  return ['crm', '/crm/files/:id', 'DELETE'] as const
}

export function getDeleteCrmFilesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.crm.files)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmFilesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.crm.files)[':id']['$delete']>) {
      return parseResponse(client.crm.files[':id'].$delete(args, options))
    },
  })
}

export function useDeleteCrmFilesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['$delete']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.crm.files)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteCrmFilesIdMutationOptions<TError, TOnMutateResult>(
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

export function getCrmFilesIdDataQueryKey(
  args: InferRequestType<(typeof client.crm.files)[':id']['data']['$get']>,
) {
  return ['crm', '/crm/files/:id/data', args] as const
}

export function getCrmFilesIdDataQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['data']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.files)[':id']['data']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['data']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCrmFilesIdDataQueryKey>
  >({
    queryKey: getCrmFilesIdDataQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.files[':id'].data.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCrmFilesIdData<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['data']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.files)[':id']['data']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.crm.files)[':id']['data']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmFilesIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmFilesIdDataQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmFilesIdData<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.crm.files)[':id']['data']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.files)[':id']['data']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.crm.files)[':id']['data']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmFilesIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmFilesIdDataQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrmNotesQueryKey(args: InferRequestType<typeof client.crm.notes.$get>) {
  return ['crm', '/crm/notes', args] as const
}

export function getCrmNotesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.notes.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.crm.notes.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.notes.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getCrmNotesQueryKey>
  >({
    queryKey: getCrmNotesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.notes.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCrmNotes<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.notes.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.crm.notes.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.notes.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCrmNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmNotesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmNotes<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.notes.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.crm.notes.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.notes.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCrmNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmNotesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmNotesMutationKey() {
  return ['crm', '/crm/notes', 'POST'] as const
}

export function getPostCrmNotesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.notes.$post>>>>>,
    TError,
    InferRequestType<typeof client.crm.notes.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCrmNotesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.crm.notes.$post>) {
      return parseResponse(client.crm.notes.$post(args, options))
    },
  })
}

export function usePostCrmNotes<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.notes.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.crm.notes.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCrmNotesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmNotesIdQueryKey(
  args: InferRequestType<(typeof client.crm.notes)[':id']['$get']>,
) {
  return ['crm', '/crm/notes/:id', args] as const
}

export function getCrmNotesIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.notes)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.notes)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.crm.notes)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCrmNotesIdQueryKey>
  >({
    queryKey: getCrmNotesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.notes[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCrmNotesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.notes)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.notes)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.crm.notes)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmNotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmNotesIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmNotesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.notes)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.notes)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.crm.notes)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmNotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmNotesIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmNotesIdMutationKey() {
  return ['crm', '/crm/notes/:id', 'DELETE'] as const
}

export function getDeleteCrmNotesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.crm.notes)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.crm.notes)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmNotesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.crm.notes)[':id']['$delete']>) {
      return parseResponse(client.crm.notes[':id'].$delete(args, options))
    },
  })
}

export function useDeleteCrmNotesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.crm.notes)[':id']['$delete']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.crm.notes)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteCrmNotesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCrmNotesIdMutationKey() {
  return ['crm', '/crm/notes/:id', 'PATCH'] as const
}

export function getPatchCrmNotesIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.crm.notes)[':id']['$patch']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.crm.notes)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchCrmNotesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.crm.notes)[':id']['$patch']>) {
      return parseResponse(client.crm.notes[':id'].$patch(args, options))
    },
  })
}

export function usePatchCrmNotesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.crm.notes)[':id']['$patch']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.crm.notes)[':id']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchCrmNotesIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmPipelineDetailsQueryKey() {
  return ['crm', '/crm/pipeline/details'] as const
}

export function getCrmPipelineDetailsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getCrmPipelineDetailsQueryKey>
  >({
    queryKey: getCrmPipelineDetailsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.pipeline.details.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useCrmPipelineDetails<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmPipelineDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmPipelineDetails<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmPipelineDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrmPipelineDetailsAllQueryKey() {
  return ['crm', '/crm/pipeline/details/all'] as const
}

export function getCrmPipelineDetailsAllQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.all.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.all.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCrmPipelineDetailsAllQueryKey>
  >({
    queryKey: getCrmPipelineDetailsAllQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.pipeline.details.all.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useCrmPipelineDetailsAll<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.all.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.all.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmPipelineDetailsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmPipelineDetailsAll<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.all.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.crm.pipeline.details.all.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmPipelineDetailsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrmPipelineDetailsPipelineIDQueryKey(
  args: InferRequestType<(typeof client.crm.pipeline.details)[':pipelineID']['$get']>,
) {
  return ['crm', '/crm/pipeline/details/:pipelineID', args] as const
}

export function getCrmPipelineDetailsPipelineIDQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.crm.pipeline.details)[':pipelineID']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.pipeline.details)[':pipelineID']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.crm.pipeline.details)[':pipelineID']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCrmPipelineDetailsPipelineIDQueryKey>
  >({
    queryKey: getCrmPipelineDetailsPipelineIDQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.pipeline.details[':pipelineID'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useCrmPipelineDetailsPipelineID<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.crm.pipeline.details)[':pipelineID']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.pipeline.details)[':pipelineID']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.crm.pipeline.details)[':pipelineID']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsPipelineIDQueryKey>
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
      ...getCrmPipelineDetailsPipelineIDQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmPipelineDetailsPipelineID<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.crm.pipeline.details)[':pipelineID']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.pipeline.details)[':pipelineID']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.crm.pipeline.details)[':pipelineID']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsPipelineIDQueryKey>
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
      ...getCrmPipelineDetailsPipelineIDQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmTasksQueryKey(args: InferRequestType<typeof client.crm.tasks.$get>) {
  return ['crm', '/crm/tasks', args] as const
}

export function getCrmTasksQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasks.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.crm.tasks.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasks.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getCrmTasksQueryKey>
  >({
    queryKey: getCrmTasksQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.tasks.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCrmTasks<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasks.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.crm.tasks.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasks.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCrmTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmTasksQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmTasks<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasks.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.crm.tasks.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasks.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCrmTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmTasksQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmTasksMutationKey() {
  return ['crm', '/crm/tasks', 'POST'] as const
}

export function getPostCrmTasksMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasks.$post>>>>>,
    TError,
    InferRequestType<typeof client.crm.tasks.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostCrmTasksMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.crm.tasks.$post>) {
      return parseResponse(client.crm.tasks.$post(args, options))
    },
  })
}

export function usePostCrmTasks<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasks.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.crm.tasks.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostCrmTasksMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmTasksIdQueryKey(
  args: InferRequestType<(typeof client.crm.tasks)[':id']['$get']>,
) {
  return ['crm', '/crm/tasks/:id', args] as const
}

export function getCrmTasksIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.tasks)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.tasks)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.crm.tasks)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCrmTasksIdQueryKey>
  >({
    queryKey: getCrmTasksIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.tasks[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCrmTasksId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.tasks)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.tasks)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.crm.tasks)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmTasksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmTasksIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmTasksId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.crm.tasks)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.crm.tasks)[':id']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.crm.tasks)[':id']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getCrmTasksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmTasksIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmTasksIdMutationKey() {
  return ['crm', '/crm/tasks/:id', 'DELETE'] as const
}

export function getDeleteCrmTasksIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.crm.tasks)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.crm.tasks)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmTasksIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.crm.tasks)[':id']['$delete']>) {
      return parseResponse(client.crm.tasks[':id'].$delete(args, options))
    },
  })
}

export function useDeleteCrmTasksId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.crm.tasks)[':id']['$delete']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.crm.tasks)[':id']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteCrmTasksIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCrmTasksIdMutationKey() {
  return ['crm', '/crm/tasks/:id', 'PATCH'] as const
}

export function getPatchCrmTasksIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.crm.tasks)[':id']['$patch']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.crm.tasks)[':id']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchCrmTasksIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.crm.tasks)[':id']['$patch']>) {
      return parseResponse(client.crm.tasks[':id'].$patch(args, options))
    },
  })
}

export function usePatchCrmTasksId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.crm.tasks)[':id']['$patch']>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.crm.tasks)[':id']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchCrmTasksIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmTasktypesQueryKey() {
  return ['crm', '/crm/tasktypes'] as const
}

export function getCrmTasktypesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasktypes.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasktypes.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getCrmTasktypesQueryKey>
  >({
    queryKey: getCrmTasktypesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.crm.tasktypes.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useCrmTasktypes<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasktypes.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasktypes.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCrmTasktypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmTasktypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmTasktypes<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasktypes.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.crm.tasktypes.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCrmTasktypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmTasktypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWhatsappSendMessageMutationKey() {
  return ['whatsapp', '/whatsapp/sendMessage', 'POST'] as const
}

export function getPostWhatsappSendMessageMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.whatsapp.sendMessage.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.whatsapp.sendMessage.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappSendMessageMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.whatsapp.sendMessage.$post>) {
      return parseResponse(client.whatsapp.sendMessage.$post(args, options))
    },
  })
}

export function usePostWhatsappSendMessage<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.whatsapp.sendMessage.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.whatsapp.sendMessage.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostWhatsappSendMessageMutationOptions<TError, TOnMutateResult>(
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

export function getWhatsappStatisticsEventsQueryKey(
  args: InferRequestType<typeof client.whatsapp.statistics.events.$get>,
) {
  return ['whatsapp', '/whatsapp/statistics/events', args] as const
}

export function getWhatsappStatisticsEventsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.whatsapp.statistics.events.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.whatsapp.statistics.events.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.whatsapp.statistics.events.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWhatsappStatisticsEventsQueryKey>
  >({
    queryKey: getWhatsappStatisticsEventsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.whatsapp.statistics.events.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useWhatsappStatisticsEvents<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.whatsapp.statistics.events.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.whatsapp.statistics.events.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.whatsapp.statistics.events.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWhatsappStatisticsEventsQueryKey>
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
      ...getWhatsappStatisticsEventsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWhatsappStatisticsEvents<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.whatsapp.statistics.events.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.whatsapp.statistics.events.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.whatsapp.statistics.events.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWhatsappStatisticsEventsQueryKey>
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
      ...getWhatsappStatisticsEventsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSmtpBlockedContactsQueryKey(
  args: InferRequestType<typeof client.smtp.blockedContacts.$get>,
) {
  return ['smtp', '/smtp/blockedContacts', args] as const
}

export function getSmtpBlockedContactsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedContacts.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.smtp.blockedContacts.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedContacts.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getSmtpBlockedContactsQueryKey>
  >({
    queryKey: getSmtpBlockedContactsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.smtp.blockedContacts.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useSmtpBlockedContacts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedContacts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.blockedContacts.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedContacts.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpBlockedContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpBlockedContactsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpBlockedContacts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedContacts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.blockedContacts.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedContacts.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpBlockedContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpBlockedContactsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSmtpBlockedContactsEmailMutationKey() {
  return ['smtp', '/smtp/blockedContacts/:email', 'DELETE'] as const
}

export function getDeleteSmtpBlockedContactsEmailMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smtp.blockedContacts)[':email']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smtp.blockedContacts)[':email']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteSmtpBlockedContactsEmailMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smtp.blockedContacts)[':email']['$delete']>,
    ) {
      return parseResponse(client.smtp.blockedContacts[':email'].$delete(args, options))
    },
  })
}

export function useDeleteSmtpBlockedContactsEmail<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.smtp.blockedContacts)[':email']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smtp.blockedContacts)[':email']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteSmtpBlockedContactsEmailMutationOptions<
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

export function getSmtpBlockedDomainsQueryKey() {
  return ['smtp', '/smtp/blockedDomains'] as const
}

export function getSmtpBlockedDomainsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedDomains.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedDomains.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getSmtpBlockedDomainsQueryKey>
  >({
    queryKey: getSmtpBlockedDomainsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.smtp.blockedDomains.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useSmtpBlockedDomains<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedDomains.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedDomains.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpBlockedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpBlockedDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpBlockedDomains<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedDomains.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedDomains.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpBlockedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpBlockedDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSmtpBlockedDomainsMutationKey() {
  return ['smtp', '/smtp/blockedDomains', 'POST'] as const
}

export function getPostSmtpBlockedDomainsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedDomains.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.smtp.blockedDomains.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostSmtpBlockedDomainsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.smtp.blockedDomains.$post>) {
      return parseResponse(client.smtp.blockedDomains.$post(args, options))
    },
  })
}

export function usePostSmtpBlockedDomains<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.smtp.blockedDomains.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.smtp.blockedDomains.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmtpBlockedDomainsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSmtpBlockedDomainsDomainMutationKey() {
  return ['smtp', '/smtp/blockedDomains/:domain', 'DELETE'] as const
}

export function getDeleteSmtpBlockedDomainsDomainMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smtp.blockedDomains)[':domain']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smtp.blockedDomains)[':domain']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteSmtpBlockedDomainsDomainMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smtp.blockedDomains)[':domain']['$delete']>,
    ) {
      return parseResponse(client.smtp.blockedDomains[':domain'].$delete(args, options))
    },
  })
}

export function useDeleteSmtpBlockedDomainsDomain<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.smtp.blockedDomains)[':domain']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smtp.blockedDomains)[':domain']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteSmtpBlockedDomainsDomainMutationOptions<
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

export function getPostSmtpDeleteHardbouncesMutationKey() {
  return ['smtp', '/smtp/deleteHardbounces', 'POST'] as const
}

export function getPostSmtpDeleteHardbouncesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.smtp.deleteHardbounces.$post>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<typeof client.smtp.deleteHardbounces.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostSmtpDeleteHardbouncesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.smtp.deleteHardbounces.$post>) {
      return parseResponse(client.smtp.deleteHardbounces.$post(args, options))
    },
  })
}

export function usePostSmtpDeleteHardbounces<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.smtp.deleteHardbounces.$post>>>
            >
          >
        | undefined,
        TError,
        InferRequestType<typeof client.smtp.deleteHardbounces.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmtpDeleteHardbouncesMutationOptions<TError, TOnMutateResult>(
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

export function getPostSmtpEmailMutationKey() {
  return ['smtp', '/smtp/email', 'POST'] as const
}

export function getPostSmtpEmailMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.email.$post>>>>>,
    TError,
    InferRequestType<typeof client.smtp.email.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostSmtpEmailMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.smtp.email.$post>) {
      return parseResponse(client.smtp.email.$post(args, options))
    },
  })
}

export function usePostSmtpEmail<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.email.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.smtp.email.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmtpEmailMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSmtpEmailIdentifierMutationKey() {
  return ['smtp', '/smtp/email/:identifier', 'DELETE'] as const
}

export function getDeleteSmtpEmailIdentifierMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smtp.email)[':identifier']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smtp.email)[':identifier']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteSmtpEmailIdentifierMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.smtp.email)[':identifier']['$delete']>) {
      return parseResponse(client.smtp.email[':identifier'].$delete(args, options))
    },
  })
}

export function useDeleteSmtpEmailIdentifier<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.smtp.email)[':identifier']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smtp.email)[':identifier']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteSmtpEmailIdentifierMutationOptions<TError, TOnMutateResult>(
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

export function getSmtpEmailStatusIdentifierQueryKey(
  args: InferRequestType<(typeof client.smtp.emailStatus)[':identifier']['$get']>,
) {
  return ['smtp', '/smtp/emailStatus/:identifier', args] as const
}

export function getSmtpEmailStatusIdentifierQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.smtp.emailStatus)[':identifier']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smtp.emailStatus)[':identifier']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.smtp.emailStatus)[':identifier']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSmtpEmailStatusIdentifierQueryKey>
  >({
    queryKey: getSmtpEmailStatusIdentifierQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.smtp.emailStatus[':identifier'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useSmtpEmailStatusIdentifier<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.smtp.emailStatus)[':identifier']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smtp.emailStatus)[':identifier']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.smtp.emailStatus)[':identifier']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpEmailStatusIdentifierQueryKey>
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
      ...getSmtpEmailStatusIdentifierQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSmtpEmailStatusIdentifier<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.smtp.emailStatus)[':identifier']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smtp.emailStatus)[':identifier']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.smtp.emailStatus)[':identifier']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpEmailStatusIdentifierQueryKey>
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
      ...getSmtpEmailStatusIdentifierQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSmtpEmailsQueryKey(args: InferRequestType<typeof client.smtp.emails.$get>) {
  return ['smtp', '/smtp/emails', args] as const
}

export function getSmtpEmailsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.emails.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.smtp.emails.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.emails.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getSmtpEmailsQueryKey>
  >({
    queryKey: getSmtpEmailsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.smtp.emails.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useSmtpEmails<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.emails.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.emails.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.emails.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpEmailsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpEmails<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.emails.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.emails.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.emails.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpEmailsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSmtpEmailsUuidQueryKey(
  args: InferRequestType<(typeof client.smtp.emails)[':uuid']['$get']>,
) {
  return ['smtp', '/smtp/emails/:uuid', args] as const
}

export function getSmtpEmailsUuidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.smtp.emails)[':uuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smtp.emails)[':uuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.smtp.emails)[':uuid']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSmtpEmailsUuidQueryKey>
  >({
    queryKey: getSmtpEmailsUuidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.smtp.emails[':uuid'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useSmtpEmailsUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.smtp.emails)[':uuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smtp.emails)[':uuid']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.smtp.emails)[':uuid']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpEmailsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpEmailsUuidQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpEmailsUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.smtp.emails)[':uuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smtp.emails)[':uuid']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.smtp.emails)[':uuid']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpEmailsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpEmailsUuidQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSmtpLogIdentifierMutationKey() {
  return ['smtp', '/smtp/log/:identifier', 'DELETE'] as const
}

export function getDeleteSmtpLogIdentifierMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smtp.log)[':identifier']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smtp.log)[':identifier']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteSmtpLogIdentifierMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.smtp.log)[':identifier']['$delete']>) {
      return parseResponse(client.smtp.log[':identifier'].$delete(args, options))
    },
  })
}

export function useDeleteSmtpLogIdentifier<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.smtp.log)[':identifier']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smtp.log)[':identifier']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteSmtpLogIdentifierMutationOptions<TError, TOnMutateResult>(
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

export function getSmtpStatisticsAggregatedReportQueryKey(
  args: InferRequestType<typeof client.smtp.statistics.aggregatedReport.$get>,
) {
  return ['smtp', '/smtp/statistics/aggregatedReport', args] as const
}

export function getSmtpStatisticsAggregatedReportQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.statistics.aggregatedReport.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSmtpStatisticsAggregatedReportQueryKey>
  >({
    queryKey: getSmtpStatisticsAggregatedReportQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.smtp.statistics.aggregatedReport.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useSmtpStatisticsAggregatedReport<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.statistics.aggregatedReport.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsAggregatedReportQueryKey>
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
      ...getSmtpStatisticsAggregatedReportQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSmtpStatisticsAggregatedReport<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.statistics.aggregatedReport.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsAggregatedReportQueryKey>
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
      ...getSmtpStatisticsAggregatedReportQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSmtpStatisticsEventsQueryKey(
  args: InferRequestType<typeof client.smtp.statistics.events.$get>,
) {
  return ['smtp', '/smtp/statistics/events', args] as const
}

export function getSmtpStatisticsEventsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.events.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.statistics.events.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.events.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSmtpStatisticsEventsQueryKey>
  >({
    queryKey: getSmtpStatisticsEventsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.smtp.statistics.events.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useSmtpStatisticsEvents<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.events.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.statistics.events.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.events.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpStatisticsEventsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpStatisticsEvents<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.events.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.statistics.events.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.events.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpStatisticsEventsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSmtpStatisticsReportsQueryKey(
  args: InferRequestType<typeof client.smtp.statistics.reports.$get>,
) {
  return ['smtp', '/smtp/statistics/reports', args] as const
}

export function getSmtpStatisticsReportsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.reports.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.statistics.reports.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.reports.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSmtpStatisticsReportsQueryKey>
  >({
    queryKey: getSmtpStatisticsReportsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.smtp.statistics.reports.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useSmtpStatisticsReports<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.reports.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.statistics.reports.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.reports.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsReportsQueryKey>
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
      ...getSmtpStatisticsReportsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSmtpStatisticsReports<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.reports.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.statistics.reports.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.smtp.statistics.reports.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsReportsQueryKey>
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
      ...getSmtpStatisticsReportsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSmtpTemplateConvertHtmlMutationKey() {
  return ['smtp', '/smtp/template/convert-html', 'POST'] as const
}

export function getPostSmtpTemplateConvertHtmlMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.smtp.template)['convert-html']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.smtp.template)['convert-html']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostSmtpTemplateConvertHtmlMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smtp.template)['convert-html']['$post']>,
    ) {
      return parseResponse(client.smtp.template['convert-html'].$post(args, options))
    },
  })
}

export function usePostSmtpTemplateConvertHtml<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.smtp.template)['convert-html']['$post']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.smtp.template)['convert-html']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmtpTemplateConvertHtmlMutationOptions<TError, TOnMutateResult>(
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

export function getPostSmtpTemplatePreviewMutationKey() {
  return ['smtp', '/smtp/template/preview', 'POST'] as const
}

export function getPostSmtpTemplatePreviewMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.smtp.template.preview.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.smtp.template.preview.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostSmtpTemplatePreviewMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.smtp.template.preview.$post>) {
      return parseResponse(client.smtp.template.preview.$post(args, options))
    },
  })
}

export function usePostSmtpTemplatePreview<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.smtp.template.preview.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.smtp.template.preview.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmtpTemplatePreviewMutationOptions<TError, TOnMutateResult>(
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

export function getPostSmtpTemplateUserTemplatesMutationKey() {
  return ['smtp', '/smtp/template/user-templates', 'POST'] as const
}

export function getPostSmtpTemplateUserTemplatesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.smtp.template)['user-templates']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.smtp.template)['user-templates']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostSmtpTemplateUserTemplatesMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smtp.template)['user-templates']['$post']>,
    ) {
      return parseResponse(client.smtp.template['user-templates'].$post(args, options))
    },
  })
}

export function usePostSmtpTemplateUserTemplates<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.smtp.template)['user-templates']['$post']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.smtp.template)['user-templates']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmtpTemplateUserTemplatesMutationOptions<TError, TOnMutateResult>(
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

export function getPutSmtpTemplateUserTemplatesTemplateIdMutationKey() {
  return ['smtp', '/smtp/template/user-templates/:templateId', 'PUT'] as const
}

export function getPutSmtpTemplateUserTemplatesTemplateIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.smtp.template)['user-templates'][':templateId']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.smtp.template)['user-templates'][':templateId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutSmtpTemplateUserTemplatesTemplateIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.smtp.template)['user-templates'][':templateId']['$put']
      >,
    ) {
      return parseResponse(
        client.smtp.template['user-templates'][':templateId'].$put(args, options),
      )
    },
  })
}

export function usePutSmtpTemplateUserTemplatesTemplateId<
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
                ReturnType<(typeof client.smtp.template)['user-templates'][':templateId']['$put']>
              >
            >
          >
        >,
        TError,
        InferRequestType<(typeof client.smtp.template)['user-templates'][':templateId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutSmtpTemplateUserTemplatesTemplateIdMutationOptions<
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

export function getSmtpTemplatesQueryKey(
  args: InferRequestType<typeof client.smtp.templates.$get>,
) {
  return ['smtp', '/smtp/templates', args] as const
}

export function getSmtpTemplatesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.templates.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.smtp.templates.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.templates.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getSmtpTemplatesQueryKey>
  >({
    queryKey: getSmtpTemplatesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.smtp.templates.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useSmtpTemplates<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.templates.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.templates.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.templates.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpTemplatesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpTemplates<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.templates.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.smtp.templates.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.templates.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpTemplatesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSmtpTemplatesMutationKey() {
  return ['smtp', '/smtp/templates', 'POST'] as const
}

export function getPostSmtpTemplatesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.templates.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.smtp.templates.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostSmtpTemplatesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.smtp.templates.$post>) {
      return parseResponse(client.smtp.templates.$post(args, options))
    },
  })
}

export function usePostSmtpTemplates<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.smtp.templates.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.smtp.templates.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmtpTemplatesMutationOptions<TError, TOnMutateResult>(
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

export function getSmtpTemplatesTemplateIdQueryKey(
  args: InferRequestType<(typeof client.smtp.templates)[':templateId']['$get']>,
) {
  return ['smtp', '/smtp/templates/:templateId', args] as const
}

export function getSmtpTemplatesTemplateIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.smtp.templates)[':templateId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smtp.templates)[':templateId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.smtp.templates)[':templateId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSmtpTemplatesTemplateIdQueryKey>
  >({
    queryKey: getSmtpTemplatesTemplateIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.smtp.templates[':templateId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useSmtpTemplatesTemplateId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.smtp.templates)[':templateId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smtp.templates)[':templateId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.smtp.templates)[':templateId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpTemplatesTemplateIdQueryKey>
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
      ...getSmtpTemplatesTemplateIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSmtpTemplatesTemplateId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.smtp.templates)[':templateId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.smtp.templates)[':templateId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.smtp.templates)[':templateId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getSmtpTemplatesTemplateIdQueryKey>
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
      ...getSmtpTemplatesTemplateIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSmtpTemplatesTemplateIdMutationKey() {
  return ['smtp', '/smtp/templates/:templateId', 'PUT'] as const
}

export function getPutSmtpTemplatesTemplateIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smtp.templates)[':templateId']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smtp.templates)[':templateId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutSmtpTemplatesTemplateIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smtp.templates)[':templateId']['$put']>,
    ) {
      return parseResponse(client.smtp.templates[':templateId'].$put(args, options))
    },
  })
}

export function usePutSmtpTemplatesTemplateId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.smtp.templates)[':templateId']['$put']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smtp.templates)[':templateId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutSmtpTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSmtpTemplatesTemplateIdMutationKey() {
  return ['smtp', '/smtp/templates/:templateId', 'DELETE'] as const
}

export function getDeleteSmtpTemplatesTemplateIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smtp.templates)[':templateId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smtp.templates)[':templateId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteSmtpTemplatesTemplateIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smtp.templates)[':templateId']['$delete']>,
    ) {
      return parseResponse(client.smtp.templates[':templateId'].$delete(args, options))
    },
  })
}

export function useDeleteSmtpTemplatesTemplateId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        | Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.smtp.templates)[':templateId']['$delete']>>
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smtp.templates)[':templateId']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteSmtpTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostSmtpTemplatesTemplateIdSendTestMutationKey() {
  return ['smtp', '/smtp/templates/:templateId/sendTest', 'POST'] as const
}

export function getPostSmtpTemplatesTemplateIdSendTestMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.smtp.templates)[':templateId']['sendTest']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.smtp.templates)[':templateId']['sendTest']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostSmtpTemplatesTemplateIdSendTestMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.smtp.templates)[':templateId']['sendTest']['$post']>,
    ) {
      return parseResponse(client.smtp.templates[':templateId'].sendTest.$post(args, options))
    },
  })
}

export function usePostSmtpTemplatesTemplateIdSendTest<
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
                  ReturnType<(typeof client.smtp.templates)[':templateId']['sendTest']['$post']>
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client.smtp.templates)[':templateId']['sendTest']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSmtpTemplatesTemplateIdSendTestMutationOptions<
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

export function getPostTransactionalSMSSendMutationKey() {
  return ['transactionalSMS', '/transactionalSMS/send', 'POST'] as const
}

export function getPostTransactionalSMSSendMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.transactionalSMS.send.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.transactionalSMS.send.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostTransactionalSMSSendMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.transactionalSMS.send.$post>) {
      return parseResponse(client.transactionalSMS.send.$post(args, options))
    },
  })
}

export function usePostTransactionalSMSSend<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.transactionalSMS.send.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.transactionalSMS.send.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostTransactionalSMSSendMutationOptions<TError, TOnMutateResult>(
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

export function getPostTransactionalSMSSmsMutationKey() {
  return ['transactionalSMS', '/transactionalSMS/sms', 'POST'] as const
}

export function getPostTransactionalSMSSmsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.transactionalSMS.sms.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.transactionalSMS.sms.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostTransactionalSMSSmsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.transactionalSMS.sms.$post>) {
      return parseResponse(client.transactionalSMS.sms.$post(args, options))
    },
  })
}

export function usePostTransactionalSMSSms<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.transactionalSMS.sms.$post>>>
          >
        >,
        TError,
        InferRequestType<typeof client.transactionalSMS.sms.$post>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostTransactionalSMSSmsMutationOptions<TError, TOnMutateResult>(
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

export function getTransactionalSMSStatisticsAggregatedReportQueryKey(
  args: InferRequestType<typeof client.transactionalSMS.statistics.aggregatedReport.$get>,
) {
  return ['transactionalSMS', '/transactionalSMS/statistics/aggregatedReport', args] as const
}

export function getTransactionalSMSStatisticsAggregatedReportQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.statistics.aggregatedReport.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getTransactionalSMSStatisticsAggregatedReportQueryKey>
  >({
    queryKey: getTransactionalSMSStatisticsAggregatedReportQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.transactionalSMS.statistics.aggregatedReport.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useTransactionalSMSStatisticsAggregatedReport<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.statistics.aggregatedReport.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsAggregatedReportQueryKey>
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
      ...getTransactionalSMSStatisticsAggregatedReportQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionalSMSStatisticsAggregatedReport<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.statistics.aggregatedReport.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsAggregatedReportQueryKey>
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
      ...getTransactionalSMSStatisticsAggregatedReportQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTransactionalSMSStatisticsEventsQueryKey(
  args: InferRequestType<typeof client.transactionalSMS.statistics.events.$get>,
) {
  return ['transactionalSMS', '/transactionalSMS/statistics/events', args] as const
}

export function getTransactionalSMSStatisticsEventsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.statistics.events.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getTransactionalSMSStatisticsEventsQueryKey>
  >({
    queryKey: getTransactionalSMSStatisticsEventsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.transactionalSMS.statistics.events.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useTransactionalSMSStatisticsEvents<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.statistics.events.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsEventsQueryKey>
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
      ...getTransactionalSMSStatisticsEventsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionalSMSStatisticsEvents<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.statistics.events.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsEventsQueryKey>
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
      ...getTransactionalSMSStatisticsEventsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTransactionalSMSStatisticsReportsQueryKey(
  args: InferRequestType<typeof client.transactionalSMS.statistics.reports.$get>,
) {
  return ['transactionalSMS', '/transactionalSMS/statistics/reports', args] as const
}

export function getTransactionalSMSStatisticsReportsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.statistics.reports.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getTransactionalSMSStatisticsReportsQueryKey>
  >({
    queryKey: getTransactionalSMSStatisticsReportsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.transactionalSMS.statistics.reports.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useTransactionalSMSStatisticsReports<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.statistics.reports.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsReportsQueryKey>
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
      ...getTransactionalSMSStatisticsReportsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionalSMSStatisticsReports<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.statistics.reports.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.$get>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsReportsQueryKey>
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
      ...getTransactionalSMSStatisticsReportsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTransactionalSMSTemplatesQueryKey(
  args: InferRequestType<typeof client.transactionalSMS.templates.$get>,
) {
  return ['transactionalSMS', '/transactionalSMS/templates', args] as const
}

export function getTransactionalSMSTemplatesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.transactionalSMS.templates.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.templates.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.transactionalSMS.templates.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getTransactionalSMSTemplatesQueryKey>
  >({
    queryKey: getTransactionalSMSTemplatesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.transactionalSMS.templates.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useTransactionalSMSTemplates<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.transactionalSMS.templates.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.templates.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.transactionalSMS.templates.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSTemplatesQueryKey>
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
      ...getTransactionalSMSTemplatesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionalSMSTemplates<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.transactionalSMS.templates.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.transactionalSMS.templates.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.transactionalSMS.templates.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSTemplatesQueryKey>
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
      ...getTransactionalSMSTemplatesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
