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

export function getDomesticVrpConsentsKey() {
  return ['domestic-vrp-consents'] as const
}

export function getDomesticVrpsKey() {
  return ['domestic-vrps'] as const
}

export function getPostDomesticVrpConsentsMutationKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents', 'POST'] as const
}

export function getPostDomesticVrpConsentsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['domestic-vrp-consents']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client)['domestic-vrp-consents']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostDomesticVrpConsentsMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client)['domestic-vrp-consents']['$post']>) {
      return parseResponse(client['domestic-vrp-consents'].$post(args, options))
    },
  })
}

export function usePostDomesticVrpConsents<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client)['domestic-vrp-consents']['$post']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client)['domestic-vrp-consents']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostDomesticVrpConsentsMutationOptions<TError, TOnMutateResult>(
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

export function getDomesticVrpConsentsConsentIdQueryKey(
  args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>,
) {
  const { header: _, ...keyArgs } = args
  return ['domestic-vrp-consents', '/domestic-vrp-consents/:ConsentId', keyArgs] as const
}

export function getDomesticVrpConsentsConsentIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getDomesticVrpConsentsConsentIdQueryKey>
  >({
    queryKey: getDomesticVrpConsentsConsentIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['domestic-vrp-consents'][':ConsentId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useDomesticVrpConsentsConsentId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getDomesticVrpConsentsConsentIdQueryKey>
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
      ...getDomesticVrpConsentsConsentIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticVrpConsentsConsentId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getDomesticVrpConsentsConsentIdQueryKey>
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
      ...getDomesticVrpConsentsConsentIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDomesticVrpConsentsConsentIdMutationKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/:ConsentId', 'PUT'] as const
}

export function getPutDomesticVrpConsentsConsentIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutDomesticVrpConsentsConsentIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$put']>,
    ) {
      return parseResponse(client['domestic-vrp-consents'][':ConsentId'].$put(args, options))
    },
  })
}

export function usePutDomesticVrpConsentsConsentId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$put']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$put']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutDomesticVrpConsentsConsentIdMutationOptions<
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

export function getDeleteDomesticVrpConsentsConsentIdMutationKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/:ConsentId', 'DELETE'] as const
}

export function getDeleteDomesticVrpConsentsConsentIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteDomesticVrpConsentsConsentIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$delete']>,
    ) {
      return parseResponse(client['domestic-vrp-consents'][':ConsentId'].$delete(args, options))
    },
  })
}

export function useDeleteDomesticVrpConsentsConsentId<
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
                  ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$delete']>
                >
              >
            >
          >
        | undefined,
        TError,
        InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$delete']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteDomesticVrpConsentsConsentIdMutationOptions<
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

export function getPatchDomesticVrpConsentsConsentIdMutationKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/:ConsentId', 'PATCH'] as const
}

export function getPatchDomesticVrpConsentsConsentIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$patch']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchDomesticVrpConsentsConsentIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$patch']>,
    ) {
      return parseResponse(client['domestic-vrp-consents'][':ConsentId'].$patch(args, options))
    },
  })
}

export function usePatchDomesticVrpConsentsConsentId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$patch']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$patch']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchDomesticVrpConsentsConsentIdMutationOptions<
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

export function getPostDomesticVrpConsentsConsentIdFundsConfirmationMutationKey() {
  return [
    'domestic-vrp-consents',
    '/domestic-vrp-consents/:ConsentId/funds-confirmation',
    'POST',
  ] as const
}

export function getPostDomesticVrpConsentsConsentIdFundsConfirmationMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client)['domestic-vrp-consents'][':ConsentId']['funds-confirmation']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client)['domestic-vrp-consents'][':ConsentId']['funds-confirmation']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostDomesticVrpConsentsConsentIdFundsConfirmationMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client)['domestic-vrp-consents'][':ConsentId']['funds-confirmation']['$post']
      >,
    ) {
      return parseResponse(
        client['domestic-vrp-consents'][':ConsentId']['funds-confirmation'].$post(args, options),
      )
    },
  })
}

export function usePostDomesticVrpConsentsConsentIdFundsConfirmation<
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
                  (typeof client)['domestic-vrp-consents'][':ConsentId']['funds-confirmation']['$post']
                >
              >
            >
          >
        >,
        TError,
        InferRequestType<
          (typeof client)['domestic-vrp-consents'][':ConsentId']['funds-confirmation']['$post']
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
  const mutationDefaults = getPostDomesticVrpConsentsConsentIdFundsConfirmationMutationOptions<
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

export function getPostDomesticVrpsMutationKey() {
  return ['domestic-vrps', '/domestic-vrps', 'POST'] as const
}

export function getPostDomesticVrpsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['domestic-vrps']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client)['domestic-vrps']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostDomesticVrpsMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client)['domestic-vrps']['$post']>) {
      return parseResponse(client['domestic-vrps'].$post(args, options))
    },
  })
}

export function usePostDomesticVrps<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client)['domestic-vrps']['$post']>>>
          >
        >,
        TError,
        InferRequestType<(typeof client)['domestic-vrps']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostDomesticVrpsMutationOptions<TError, TOnMutateResult>(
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

export function getDomesticVrpsDomesticVRPIdQueryKey(
  args: InferRequestType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>,
) {
  const { header: _, ...keyArgs } = args
  return ['domestic-vrps', '/domestic-vrps/:DomesticVRPId', keyArgs] as const
}

export function getDomesticVrpsDomesticVRPIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getDomesticVrpsDomesticVRPIdQueryKey>
  >({
    queryKey: getDomesticVrpsDomesticVRPIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['domestic-vrps'][':DomesticVRPId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useDomesticVrpsDomesticVRPId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getDomesticVrpsDomesticVRPIdQueryKey>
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
      ...getDomesticVrpsDomesticVRPIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticVrpsDomesticVRPId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getDomesticVrpsDomesticVRPIdQueryKey>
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
      ...getDomesticVrpsDomesticVRPIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey(
  args: InferRequestType<
    (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
  >,
) {
  const { header: _, ...keyArgs } = args
  return ['domestic-vrps', '/domestic-vrps/:DomesticVRPId/payment-details', keyArgs] as const
}

export function getDomesticVrpsDomesticVRPIdPaymentDetailsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey>
  >({
    queryKey: getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['domestic-vrps'][':DomesticVRPId']['payment-details'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useDomesticVrpsDomesticVRPIdPaymentDetails<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
  >,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey>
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
      ...getDomesticVrpsDomesticVRPIdPaymentDetailsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticVrpsDomesticVRPIdPaymentDetails<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey>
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
      ...getDomesticVrpsDomesticVRPIdPaymentDetailsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
