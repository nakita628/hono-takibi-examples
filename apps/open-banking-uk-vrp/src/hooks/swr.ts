import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getDomesticVrpConsentsKey() {
  return ['domestic-vrp-consents'] as const
}

export function getDomesticVrpsKey() {
  return ['domestic-vrps'] as const
}

export function getPostDomesticVrpConsentsKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents', 'POST'] as const
}

export function usePostDomesticVrpConsents<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['domestic-vrp-consents']['$post']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client)['domestic-vrp-consents']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticVrpConsentsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client)['domestic-vrp-consents']['$post']> },
      ) => parseResponse(client['domestic-vrp-consents'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetDomesticVrpConsentsConsentIdKey(
  args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>,
) {
  const { header: _, ...keyArgs } = args
  return ['domestic-vrp-consents', '/domestic-vrp-consents/:ConsentId', keyArgs] as const
}

export function useGetDomesticVrpConsentsConsentId<TError = unknown>(
  args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>>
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
        ? getGetDomesticVrpConsentsConsentIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client['domestic-vrp-consents'][':ConsentId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticVrpConsentsConsentId<TError = unknown>(
  args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>>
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
        ? getGetDomesticVrpConsentsConsentIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client['domestic-vrp-consents'][':ConsentId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutDomesticVrpConsentsConsentIdKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/:ConsentId', 'PUT'] as const
}

export function usePutDomesticVrpConsentsConsentId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDomesticVrpConsentsConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$put']>
        },
      ) => parseResponse(client['domestic-vrp-consents'][':ConsentId'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteDomesticVrpConsentsConsentIdKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/:ConsentId', 'DELETE'] as const
}

export function useDeleteDomesticVrpConsentsConsentId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDomesticVrpConsentsConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$delete']>
        },
      ) => parseResponse(client['domestic-vrp-consents'][':ConsentId'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPatchDomesticVrpConsentsConsentIdKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/:ConsentId', 'PATCH'] as const
}

export function usePatchDomesticVrpConsentsConsentId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$patch']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$patch']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDomesticVrpConsentsConsentIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$patch']>
        },
      ) => parseResponse(client['domestic-vrp-consents'][':ConsentId'].$patch(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostDomesticVrpConsentsConsentIdFundsConfirmationKey() {
  return [
    'domestic-vrp-consents',
    '/domestic-vrp-consents/:ConsentId/funds-confirmation',
    'POST',
  ] as const
}

export function usePostDomesticVrpConsentsConsentIdFundsConfirmation<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client)['domestic-vrp-consents'][':ConsentId']['funds-confirmation']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticVrpConsentsConsentIdFundsConfirmationKey()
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
            (typeof client)['domestic-vrp-consents'][':ConsentId']['funds-confirmation']['$post']
          >
        },
      ) =>
        parseResponse(
          client['domestic-vrp-consents'][':ConsentId']['funds-confirmation'].$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostDomesticVrpsKey() {
  return ['domestic-vrps', '/domestic-vrps', 'POST'] as const
}

export function usePostDomesticVrps<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['domestic-vrps']['$post']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client)['domestic-vrps']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticVrpsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client)['domestic-vrps']['$post']> },
      ) => parseResponse(client['domestic-vrps'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetDomesticVrpsDomesticVRPIdKey(
  args: InferRequestType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>,
) {
  const { header: _, ...keyArgs } = args
  return ['domestic-vrps', '/domestic-vrps/:DomesticVRPId', keyArgs] as const
}

export function useGetDomesticVrpsDomesticVRPId<TError = unknown>(
  args: InferRequestType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>>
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
        ? getGetDomesticVrpsDomesticVRPIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client['domestic-vrps'][':DomesticVRPId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticVrpsDomesticVRPId<TError = unknown>(
  args: InferRequestType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>>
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
        ? getGetDomesticVrpsDomesticVRPIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client['domestic-vrps'][':DomesticVRPId'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetDomesticVrpsDomesticVRPIdPaymentDetailsKey(
  args: InferRequestType<
    (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
  >,
) {
  const { header: _, ...keyArgs } = args
  return ['domestic-vrps', '/domestic-vrps/:DomesticVRPId/payment-details', keyArgs] as const
}

export function useGetDomesticVrpsDomesticVRPIdPaymentDetails<TError = unknown>(
  args: InferRequestType<
    (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetDomesticVrpsDomesticVRPIdPaymentDetailsKey(args)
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
                (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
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
          client['domestic-vrps'][':DomesticVRPId']['payment-details'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticVrpsDomesticVRPIdPaymentDetails<TError = unknown>(
  args: InferRequestType<
    (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetDomesticVrpsDomesticVRPIdPaymentDetailsKey(args)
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
                (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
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
          client['domestic-vrps'][':DomesticVRPId']['payment-details'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}
