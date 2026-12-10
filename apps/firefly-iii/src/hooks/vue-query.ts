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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AutocompleteAccountsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.accounts.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/accounts', keyArgs] as const
}

export function getV1AutocompleteAccountsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.accounts.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteAccountsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete.accounts.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteAccounts<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.accounts.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.accounts.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.accounts.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.accounts.$get>>>
            >
          >,
          ReturnType<typeof getV1AutocompleteAccountsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.accounts.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteAccountsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteAccountsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete.accounts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteBillsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.bills.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/bills', keyArgs] as const
}

export function getV1AutocompleteBillsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.bills.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteBillsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete.bills.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteBills<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.bills.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.bills.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.bills.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.bills.$get>>>
            >
          >,
          ReturnType<typeof getV1AutocompleteBillsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.bills.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteBillsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteBillsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete.bills.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteBudgetsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.budgets.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/budgets', keyArgs] as const
}

export function getV1AutocompleteBudgetsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.budgets.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteBudgetsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete.budgets.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteBudgets<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.budgets.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.budgets.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.budgets.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.budgets.$get>>>
            >
          >,
          ReturnType<typeof getV1AutocompleteBudgetsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.budgets.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteBudgetsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteBudgetsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete.budgets.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteCategoriesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.categories.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/categories', keyArgs] as const
}

export function getV1AutocompleteCategoriesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.categories.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteCategoriesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete.categories.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteCategories<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.categories.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.categories.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.autocomplete.categories.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.autocomplete.categories.$get>>
              >
            >
          >,
          ReturnType<typeof getV1AutocompleteCategoriesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.categories.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteCategoriesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteCategoriesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete.categories.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteCurrenciesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.currencies.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/currencies', keyArgs] as const
}

export function getV1AutocompleteCurrenciesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.currencies.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteCurrenciesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete.currencies.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteCurrencies<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.currencies.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.currencies.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.autocomplete.currencies.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.autocomplete.currencies.$get>>
              >
            >
          >,
          ReturnType<typeof getV1AutocompleteCurrenciesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.currencies.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteCurrenciesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteCurrenciesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete.currencies.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteObjectGroupsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.autocomplete)['object-groups']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/object-groups', keyArgs] as const
}

export function getV1AutocompleteObjectGroupsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.autocomplete)['object-groups']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteObjectGroupsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete['object-groups'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteObjectGroups<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.autocomplete)['object-groups']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.autocomplete)['object-groups']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.autocomplete)['object-groups']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.autocomplete)['object-groups']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AutocompleteObjectGroupsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.autocomplete)['object-groups']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteObjectGroupsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteObjectGroupsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete['object-groups'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompletePiggyBanksQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.autocomplete)['piggy-banks']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/piggy-banks', keyArgs] as const
}

export function getV1AutocompletePiggyBanksQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.autocomplete)['piggy-banks']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompletePiggyBanksQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete['piggy-banks'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompletePiggyBanks<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.autocomplete)['piggy-banks']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.autocomplete)['piggy-banks']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.autocomplete)['piggy-banks']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.autocomplete)['piggy-banks']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AutocompletePiggyBanksQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.autocomplete)['piggy-banks']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompletePiggyBanksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompletePiggyBanksQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete['piggy-banks'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteRecurringQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.recurring.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/recurring', keyArgs] as const
}

export function getV1AutocompleteRecurringQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.recurring.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteRecurringQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete.recurring.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteRecurring<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.recurring.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.recurring.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.autocomplete.recurring.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.autocomplete.recurring.$get>>
              >
            >
          >,
          ReturnType<typeof getV1AutocompleteRecurringQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.recurring.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteRecurringQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteRecurringQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete.recurring.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteRuleGroupsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.autocomplete)['rule-groups']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/rule-groups', keyArgs] as const
}

export function getV1AutocompleteRuleGroupsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.autocomplete)['rule-groups']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteRuleGroupsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete['rule-groups'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteRuleGroups<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.autocomplete)['rule-groups']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.autocomplete)['rule-groups']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.autocomplete)['rule-groups']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.autocomplete)['rule-groups']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AutocompleteRuleGroupsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.autocomplete)['rule-groups']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteRuleGroupsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteRuleGroupsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete['rule-groups'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteRulesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.rules.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/rules', keyArgs] as const
}

export function getV1AutocompleteRulesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.rules.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteRulesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete.rules.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteRules<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.rules.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.rules.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.rules.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.rules.$get>>>
            >
          >,
          ReturnType<typeof getV1AutocompleteRulesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.rules.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteRulesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteRulesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete.rules.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteSubscriptionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.subscriptions.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/subscriptions', keyArgs] as const
}

export function getV1AutocompleteSubscriptionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.subscriptions.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteSubscriptionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete.subscriptions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteSubscriptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.subscriptions.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.subscriptions.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.autocomplete.subscriptions.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.autocomplete.subscriptions.$get>>
              >
            >
          >,
          ReturnType<typeof getV1AutocompleteSubscriptionsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.subscriptions.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteSubscriptionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteSubscriptionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete.subscriptions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteTagsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.tags.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/tags', keyArgs] as const
}

export function getV1AutocompleteTagsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.tags.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteTagsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete.tags.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteTags<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.tags.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.tags.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.tags.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.tags.$get>>>
            >
          >,
          ReturnType<typeof getV1AutocompleteTagsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.tags.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteTagsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteTagsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete.tags.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteTransactionTypesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.autocomplete)['transaction-types']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/transaction-types', keyArgs] as const
}

export function getV1AutocompleteTransactionTypesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.autocomplete)['transaction-types']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteTransactionTypesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete['transaction-types'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteTransactionTypes<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.autocomplete)['transaction-types']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.autocomplete)['transaction-types']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.autocomplete)['transaction-types']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.autocomplete)['transaction-types']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AutocompleteTransactionTypesQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.autocomplete)['transaction-types']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteTransactionTypesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteTransactionTypesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete['transaction-types'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteTransactionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.transactions.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/transactions', keyArgs] as const
}

export function getV1AutocompleteTransactionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.transactions.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete.transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.transactions.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.autocomplete.transactions.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.autocomplete.transactions.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.autocomplete.transactions.$get>>
              >
            >
          >,
          ReturnType<typeof getV1AutocompleteTransactionsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.autocomplete.transactions.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete.transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AutocompleteTransactionsWithMetaQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.autocomplete)['transactions-with-meta']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/autocomplete/transactions-with-meta', keyArgs] as const
}

export function getV1AutocompleteTransactionsWithMetaQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.autocomplete)['transactions-with-meta']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AutocompleteTransactionsWithMetaQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.autocomplete['transactions-with-meta'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AutocompleteTransactionsWithMeta<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.autocomplete)['transactions-with-meta']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.autocomplete)['transactions-with-meta']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.autocomplete)['transactions-with-meta']['$get']>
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
                  ReturnType<(typeof client.v1.autocomplete)['transactions-with-meta']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1AutocompleteTransactionsWithMetaQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.autocomplete)['transactions-with-meta']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AutocompleteTransactionsWithMetaQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutocompleteTransactionsWithMetaQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.autocomplete['transactions-with-meta'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1ChartAccountOverviewQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.account.overview.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/chart/account/overview', keyArgs] as const
}

export function getV1ChartAccountOverviewQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.account.overview.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ChartAccountOverviewQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.chart.account.overview.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ChartAccountOverview<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.account.overview.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.account.overview.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.chart.account.overview.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.chart.account.overview.$get>>
              >
            >
          >,
          ReturnType<typeof getV1ChartAccountOverviewQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.account.overview.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ChartAccountOverviewQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ChartAccountOverviewQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.chart.account.overview.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1ChartBalanceBalanceQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.balance.balance.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/chart/balance/balance', keyArgs] as const
}

export function getV1ChartBalanceBalanceQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.balance.balance.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ChartBalanceBalanceQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.chart.balance.balance.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ChartBalanceBalance<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.balance.balance.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.balance.balance.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.balance.balance.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.balance.balance.$get>>>
            >
          >,
          ReturnType<typeof getV1ChartBalanceBalanceQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.balance.balance.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ChartBalanceBalanceQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ChartBalanceBalanceQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.chart.balance.balance.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1ChartBudgetOverviewQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.budget.overview.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/chart/budget/overview', keyArgs] as const
}

export function getV1ChartBudgetOverviewQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.budget.overview.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ChartBudgetOverviewQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.chart.budget.overview.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ChartBudgetOverview<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.budget.overview.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.budget.overview.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.budget.overview.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.budget.overview.$get>>>
            >
          >,
          ReturnType<typeof getV1ChartBudgetOverviewQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.budget.overview.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ChartBudgetOverviewQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ChartBudgetOverviewQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.chart.budget.overview.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1ChartBudgetOverviewWithLimitsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.chart.budget)['overview-with-limits']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/chart/budget/overview-with-limits', keyArgs] as const
}

export function getV1ChartBudgetOverviewWithLimitsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.chart.budget)['overview-with-limits']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ChartBudgetOverviewWithLimitsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.chart.budget['overview-with-limits'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ChartBudgetOverviewWithLimits<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.chart.budget)['overview-with-limits']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.chart.budget)['overview-with-limits']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.chart.budget)['overview-with-limits']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.chart.budget)['overview-with-limits']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1ChartBudgetOverviewWithLimitsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.chart.budget)['overview-with-limits']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ChartBudgetOverviewWithLimitsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ChartBudgetOverviewWithLimitsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.chart.budget['overview-with-limits'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1ChartCategoryOverviewQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.category.overview.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/chart/category/overview', keyArgs] as const
}

export function getV1ChartCategoryOverviewQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.category.overview.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ChartCategoryOverviewQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.chart.category.overview.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ChartCategoryOverview<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.category.overview.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.chart.category.overview.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.chart.category.overview.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.chart.category.overview.$get>>
              >
            >
          >,
          ReturnType<typeof getV1ChartCategoryOverviewQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.chart.category.overview.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ChartCategoryOverviewQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ChartCategoryOverviewQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.chart.category.overview.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1DataBulkTransactionsMutationKey() {
  return ['v1', '/v1/data/bulk/transactions', 'POST'] as const
}

export function getPostV1DataBulkTransactionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.bulk.transactions.$post>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<typeof client.v1.data.bulk.transactions.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1DataBulkTransactionsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.data.bulk.transactions.$post>) {
      return parseResponse(client.v1.data.bulk.transactions.$post(args, options))
    },
  })
}

export function usePostV1DataBulkTransactions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<typeof client.v1.data.bulk.transactions.$post>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<typeof client.v1.data.bulk.transactions.$post>,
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
  const mutationDefaults = getPostV1DataBulkTransactionsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1DataDestroyMutationKey() {
  return ['v1', '/v1/data/destroy', 'DELETE'] as const
}

export function getDeleteV1DataDestroyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.destroy.$delete>>>>
      >
    | undefined,
    TError,
    InferRequestType<typeof client.v1.data.destroy.$delete>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DataDestroyMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.data.destroy.$delete>) {
      return parseResponse(client.v1.data.destroy.$delete(args, options))
    },
  })
}

export function useDeleteV1DataDestroy<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.destroy.$delete>>>
              >
            >
          | undefined,
          TError,
          InferRequestType<typeof client.v1.data.destroy.$delete>,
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
  const mutationDefaults = getDeleteV1DataDestroyMutationOptions<TError, TOnMutateResult>(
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

export function getV1DataExportAccountsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.accounts.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/data/export/accounts', keyArgs] as const
}

export function getV1DataExportAccountsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.accounts.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DataExportAccountsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.data.export.accounts.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1DataExportAccounts<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.accounts.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.accounts.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.accounts.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.accounts.$get>>>
            >
          >,
          ReturnType<typeof getV1DataExportAccountsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.accounts.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1DataExportAccountsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataExportAccountsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.data.export.accounts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1DataExportBillsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.bills.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/data/export/bills', keyArgs] as const
}

export function getV1DataExportBillsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.bills.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DataExportBillsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.data.export.bills.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1DataExportBills<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.bills.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.bills.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.bills.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.bills.$get>>>
            >
          >,
          ReturnType<typeof getV1DataExportBillsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.bills.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1DataExportBillsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataExportBillsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.data.export.bills.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1DataExportSubscriptionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.subscriptions.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/data/export/subscriptions', keyArgs] as const
}

export function getV1DataExportSubscriptionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.subscriptions.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DataExportSubscriptionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.data.export.subscriptions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1DataExportSubscriptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.subscriptions.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.subscriptions.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.data.export.subscriptions.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.data.export.subscriptions.$get>>
              >
            >
          >,
          ReturnType<typeof getV1DataExportSubscriptionsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.subscriptions.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1DataExportSubscriptionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataExportSubscriptionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.data.export.subscriptions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1DataExportBudgetsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.budgets.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/data/export/budgets', keyArgs] as const
}

export function getV1DataExportBudgetsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.budgets.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DataExportBudgetsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.data.export.budgets.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1DataExportBudgets<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.budgets.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.budgets.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.budgets.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.budgets.$get>>>
            >
          >,
          ReturnType<typeof getV1DataExportBudgetsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.budgets.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1DataExportBudgetsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataExportBudgetsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.data.export.budgets.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1DataExportCategoriesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.categories.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/data/export/categories', keyArgs] as const
}

export function getV1DataExportCategoriesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.categories.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DataExportCategoriesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.data.export.categories.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1DataExportCategories<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.categories.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.categories.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.data.export.categories.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.data.export.categories.$get>>
              >
            >
          >,
          ReturnType<typeof getV1DataExportCategoriesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.categories.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1DataExportCategoriesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataExportCategoriesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.data.export.categories.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1DataExportPiggyBanksQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.data.export)['piggy-banks']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/data/export/piggy-banks', keyArgs] as const
}

export function getV1DataExportPiggyBanksQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.data.export)['piggy-banks']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DataExportPiggyBanksQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.data.export['piggy-banks'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1DataExportPiggyBanks<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.data.export)['piggy-banks']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.data.export)['piggy-banks']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.data.export)['piggy-banks']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.data.export)['piggy-banks']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1DataExportPiggyBanksQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.data.export)['piggy-banks']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1DataExportPiggyBanksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataExportPiggyBanksQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.data.export['piggy-banks'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1DataExportRecurringQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.recurring.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/data/export/recurring', keyArgs] as const
}

export function getV1DataExportRecurringQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.recurring.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DataExportRecurringQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.data.export.recurring.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1DataExportRecurring<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.recurring.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.recurring.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.recurring.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.recurring.$get>>>
            >
          >,
          ReturnType<typeof getV1DataExportRecurringQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.recurring.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1DataExportRecurringQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataExportRecurringQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.data.export.recurring.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1DataExportRulesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.rules.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/data/export/rules', keyArgs] as const
}

export function getV1DataExportRulesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.rules.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DataExportRulesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.data.export.rules.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1DataExportRules<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.rules.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.rules.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.rules.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.rules.$get>>>
            >
          >,
          ReturnType<typeof getV1DataExportRulesQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.rules.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1DataExportRulesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataExportRulesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.data.export.rules.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1DataExportTagsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.tags.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/data/export/tags', keyArgs] as const
}

export function getV1DataExportTagsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.tags.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DataExportTagsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.data.export.tags.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1DataExportTags<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.tags.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.tags.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.tags.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.tags.$get>>>
            >
          >,
          ReturnType<typeof getV1DataExportTagsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.tags.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1DataExportTagsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataExportTagsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.data.export.tags.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1DataExportTransactionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.transactions.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/data/export/transactions', keyArgs] as const
}

export function getV1DataExportTransactionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.transactions.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DataExportTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.data.export.transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1DataExportTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.transactions.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.data.export.transactions.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.data.export.transactions.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.data.export.transactions.$get>>
              >
            >
          >,
          ReturnType<typeof getV1DataExportTransactionsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.export.transactions.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1DataExportTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DataExportTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.data.export.transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteV1DataPurgeMutationKey() {
  return ['v1', '/v1/data/purge', 'DELETE'] as const
}

export function getDeleteV1DataPurgeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.purge.$delete>>>>
      >
    | undefined,
    TError,
    InferRequestType<typeof client.v1.data.purge.$delete>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DataPurgeMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.data.purge.$delete>) {
      return parseResponse(client.v1.data.purge.$delete(args, options))
    },
  })
}

export function useDeleteV1DataPurge<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<Awaited<ReturnType<typeof client.v1.data.purge.$delete>>>
              >
            >
          | undefined,
          TError,
          InferRequestType<typeof client.v1.data.purge.$delete>,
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
  const mutationDefaults = getDeleteV1DataPurgeMutationOptions<TError, TOnMutateResult>(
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

export function getV1InsightExpenseExpenseQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.expense.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/expense/expense', keyArgs] as const
}

export function getV1InsightExpenseExpenseQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.expense.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightExpenseExpenseQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.expense.expense.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightExpenseExpense<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.expense.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.expense.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.expense.expense.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.expense.expense.$get>>
              >
            >
          >,
          ReturnType<typeof getV1InsightExpenseExpenseQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.expense.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightExpenseExpenseQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightExpenseExpenseQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.expense.expense.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightExpenseAssetQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.asset.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/expense/asset', keyArgs] as const
}

export function getV1InsightExpenseAssetQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.asset.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightExpenseAssetQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.expense.asset.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightExpenseAsset<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.asset.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.asset.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.asset.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.asset.$get>>>
            >
          >,
          ReturnType<typeof getV1InsightExpenseAssetQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.asset.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightExpenseAssetQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightExpenseAssetQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.expense.asset.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightIncomeRevenueQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.revenue.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/income/revenue', keyArgs] as const
}

export function getV1InsightIncomeRevenueQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.revenue.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightIncomeRevenueQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.income.revenue.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightIncomeRevenue<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.revenue.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.revenue.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.income.revenue.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.income.revenue.$get>>
              >
            >
          >,
          ReturnType<typeof getV1InsightIncomeRevenueQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.revenue.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightIncomeRevenueQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightIncomeRevenueQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.income.revenue.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightIncomeAssetQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.asset.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/income/asset', keyArgs] as const
}

export function getV1InsightIncomeAssetQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.asset.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightIncomeAssetQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.income.asset.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightIncomeAsset<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.asset.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.asset.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.asset.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.asset.$get>>>
            >
          >,
          ReturnType<typeof getV1InsightIncomeAssetQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.asset.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightIncomeAssetQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightIncomeAssetQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.income.asset.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightTransferAssetQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.asset.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/transfer/asset', keyArgs] as const
}

export function getV1InsightTransferAssetQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.asset.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightTransferAssetQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.transfer.asset.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightTransferAsset<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.transfer.asset.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.asset.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.transfer.asset.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.transfer.asset.$get>>
              >
            >
          >,
          ReturnType<typeof getV1InsightTransferAssetQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.transfer.asset.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightTransferAssetQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightTransferAssetQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.transfer.asset.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightExpenseBillQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.bill.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/expense/bill', keyArgs] as const
}

export function getV1InsightExpenseBillQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.bill.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightExpenseBillQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.expense.bill.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightExpenseBill<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.bill.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.bill.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.bill.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.bill.$get>>>
            >
          >,
          ReturnType<typeof getV1InsightExpenseBillQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.bill.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightExpenseBillQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightExpenseBillQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.expense.bill.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightExpenseNoBillQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.expense)['no-bill']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/expense/no-bill', keyArgs] as const
}

export function getV1InsightExpenseNoBillQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.expense)['no-bill']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightExpenseNoBillQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.expense['no-bill'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightExpenseNoBill<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.insight.expense)['no-bill']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.expense)['no-bill']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.expense)['no-bill']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.expense)['no-bill']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1InsightExpenseNoBillQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.insight.expense)['no-bill']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightExpenseNoBillQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightExpenseNoBillQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.expense['no-bill'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightExpenseBudgetQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.budget.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/expense/budget', keyArgs] as const
}

export function getV1InsightExpenseBudgetQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.budget.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightExpenseBudgetQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.expense.budget.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightExpenseBudget<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.budget.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.budget.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.expense.budget.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.expense.budget.$get>>
              >
            >
          >,
          ReturnType<typeof getV1InsightExpenseBudgetQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.budget.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightExpenseBudgetQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightExpenseBudgetQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.expense.budget.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightExpenseNoBudgetQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.expense)['no-budget']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/expense/no-budget', keyArgs] as const
}

export function getV1InsightExpenseNoBudgetQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.expense)['no-budget']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightExpenseNoBudgetQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.expense['no-budget'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightExpenseNoBudget<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.insight.expense)['no-budget']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.expense)['no-budget']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.expense)['no-budget']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.expense)['no-budget']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1InsightExpenseNoBudgetQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.insight.expense)['no-budget']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightExpenseNoBudgetQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightExpenseNoBudgetQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.expense['no-budget'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightExpenseCategoryQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.category.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/expense/category', keyArgs] as const
}

export function getV1InsightExpenseCategoryQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.category.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightExpenseCategoryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.expense.category.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightExpenseCategory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.category.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.category.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.expense.category.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.expense.category.$get>>
              >
            >
          >,
          ReturnType<typeof getV1InsightExpenseCategoryQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.category.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightExpenseCategoryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightExpenseCategoryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.expense.category.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightExpenseNoCategoryQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.insight.expense)['no-category']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/expense/no-category', keyArgs] as const
}

export function getV1InsightExpenseNoCategoryQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.insight.expense)['no-category']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightExpenseNoCategoryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.expense['no-category'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightExpenseNoCategory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.insight.expense)['no-category']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.insight.expense)['no-category']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.expense)['no-category']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.expense)['no-category']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1InsightExpenseNoCategoryQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.insight.expense)['no-category']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightExpenseNoCategoryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightExpenseNoCategoryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.expense['no-category'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightIncomeCategoryQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.category.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/income/category', keyArgs] as const
}

export function getV1InsightIncomeCategoryQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.category.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightIncomeCategoryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.income.category.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightIncomeCategory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.category.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.category.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.income.category.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.income.category.$get>>
              >
            >
          >,
          ReturnType<typeof getV1InsightIncomeCategoryQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.category.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightIncomeCategoryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightIncomeCategoryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.income.category.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightIncomeNoCategoryQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.insight.income)['no-category']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/income/no-category', keyArgs] as const
}

export function getV1InsightIncomeNoCategoryQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.insight.income)['no-category']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightIncomeNoCategoryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.income['no-category'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightIncomeNoCategory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.insight.income)['no-category']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.insight.income)['no-category']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.income)['no-category']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.income)['no-category']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1InsightIncomeNoCategoryQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.insight.income)['no-category']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightIncomeNoCategoryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightIncomeNoCategoryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.income['no-category'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightTransferCategoryQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.category.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/transfer/category', keyArgs] as const
}

export function getV1InsightTransferCategoryQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.category.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightTransferCategoryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.transfer.category.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightTransferCategory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.transfer.category.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.category.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.transfer.category.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.transfer.category.$get>>
              >
            >
          >,
          ReturnType<typeof getV1InsightTransferCategoryQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.transfer.category.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightTransferCategoryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightTransferCategoryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.transfer.category.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightTransferNoCategoryQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.insight.transfer)['no-category']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/transfer/no-category', keyArgs] as const
}

export function getV1InsightTransferNoCategoryQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.insight.transfer)['no-category']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightTransferNoCategoryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.transfer['no-category'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightTransferNoCategory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.insight.transfer)['no-category']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.insight.transfer)['no-category']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.transfer)['no-category']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.transfer)['no-category']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1InsightTransferNoCategoryQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.insight.transfer)['no-category']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightTransferNoCategoryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightTransferNoCategoryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.transfer['no-category'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightExpenseTagQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.tag.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/expense/tag', keyArgs] as const
}

export function getV1InsightExpenseTagQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.tag.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightExpenseTagQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.expense.tag.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightExpenseTag<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.tag.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.tag.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.tag.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.tag.$get>>>
            >
          >,
          ReturnType<typeof getV1InsightExpenseTagQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.tag.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightExpenseTagQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightExpenseTagQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.expense.tag.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightExpenseNoTagQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.expense)['no-tag']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/expense/no-tag', keyArgs] as const
}

export function getV1InsightExpenseNoTagQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.expense)['no-tag']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightExpenseNoTagQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.expense['no-tag'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightExpenseNoTag<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.insight.expense)['no-tag']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.expense)['no-tag']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.expense)['no-tag']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.expense)['no-tag']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1InsightExpenseNoTagQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.insight.expense)['no-tag']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightExpenseNoTagQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightExpenseNoTagQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.expense['no-tag'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightIncomeTagQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.tag.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/income/tag', keyArgs] as const
}

export function getV1InsightIncomeTagQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.tag.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightIncomeTagQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.income.tag.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightIncomeTag<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.tag.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.tag.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.tag.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.tag.$get>>>
            >
          >,
          ReturnType<typeof getV1InsightIncomeTagQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.tag.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightIncomeTagQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightIncomeTagQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.income.tag.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightIncomeNoTagQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.income)['no-tag']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/income/no-tag', keyArgs] as const
}

export function getV1InsightIncomeNoTagQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.income)['no-tag']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightIncomeNoTagQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.income['no-tag'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightIncomeNoTag<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.insight.income)['no-tag']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.income)['no-tag']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.income)['no-tag']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.income)['no-tag']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1InsightIncomeNoTagQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.insight.income)['no-tag']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightIncomeNoTagQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightIncomeNoTagQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.income['no-tag'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightTransferTagQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.tag.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/transfer/tag', keyArgs] as const
}

export function getV1InsightTransferTagQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.tag.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightTransferTagQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.transfer.tag.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightTransferTag<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.transfer.tag.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.tag.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.transfer.tag.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.transfer.tag.$get>>>
            >
          >,
          ReturnType<typeof getV1InsightTransferTagQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.transfer.tag.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightTransferTagQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightTransferTagQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.transfer.tag.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightTransferNoTagQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.transfer)['no-tag']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/transfer/no-tag', keyArgs] as const
}

export function getV1InsightTransferNoTagQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.transfer)['no-tag']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightTransferNoTagQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.transfer['no-tag'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightTransferNoTag<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.insight.transfer)['no-tag']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.insight.transfer)['no-tag']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.transfer)['no-tag']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.insight.transfer)['no-tag']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1InsightTransferNoTagQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.insight.transfer)['no-tag']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightTransferNoTagQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightTransferNoTagQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.transfer['no-tag'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightExpenseTotalQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.total.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/expense/total', keyArgs] as const
}

export function getV1InsightExpenseTotalQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.total.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightExpenseTotalQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.expense.total.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightExpenseTotal<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.total.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.expense.total.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.total.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.total.$get>>>
            >
          >,
          ReturnType<typeof getV1InsightExpenseTotalQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.expense.total.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightExpenseTotalQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightExpenseTotalQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.expense.total.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightIncomeTotalQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.total.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/income/total', keyArgs] as const
}

export function getV1InsightIncomeTotalQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.total.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightIncomeTotalQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.income.total.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightIncomeTotal<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.total.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.income.total.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.total.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.total.$get>>>
            >
          >,
          ReturnType<typeof getV1InsightIncomeTotalQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.income.total.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightIncomeTotalQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightIncomeTotalQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.income.total.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1InsightTransferTotalQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.total.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/insight/transfer/total', keyArgs] as const
}

export function getV1InsightTransferTotalQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.total.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1InsightTransferTotalQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.insight.transfer.total.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1InsightTransferTotal<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.transfer.total.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.insight.transfer.total.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.transfer.total.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.insight.transfer.total.$get>>
              >
            >
          >,
          ReturnType<typeof getV1InsightTransferTotalQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.insight.transfer.total.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1InsightTransferTotalQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InsightTransferTotalQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.insight.transfer.total.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AccountsIdTransactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.accounts)[':id']['transactions']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/accounts/:id/transactions', keyArgs] as const
}

export function getV1AccountsIdTransactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.accounts)[':id']['transactions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AccountsIdTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.accounts[':id'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AccountsIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.accounts)[':id']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.accounts)[':id']['transactions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.accounts)[':id']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.accounts)[':id']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AccountsIdTransactionsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.accounts)[':id']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AccountsIdTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsIdTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.accounts[':id'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AccountsIdAttachmentsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.accounts)[':id']['attachments']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/accounts/:id/attachments', keyArgs] as const
}

export function getV1AccountsIdAttachmentsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.accounts)[':id']['attachments']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AccountsIdAttachmentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.accounts[':id'].attachments.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AccountsIdAttachments<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.accounts)[':id']['attachments']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.accounts)[':id']['attachments']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.accounts)[':id']['attachments']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.accounts)[':id']['attachments']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AccountsIdAttachmentsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.accounts)[':id']['attachments']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AccountsIdAttachmentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsIdAttachmentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.accounts[':id'].attachments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AccountsIdPiggyBanksQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.accounts)[':id']['piggy-banks']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/accounts/:id/piggy-banks', keyArgs] as const
}

export function getV1AccountsIdPiggyBanksQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.accounts)[':id']['piggy-banks']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AccountsIdPiggyBanksQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.accounts[':id']['piggy-banks'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AccountsIdPiggyBanks<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.accounts)[':id']['piggy-banks']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.accounts)[':id']['piggy-banks']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.accounts)[':id']['piggy-banks']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.accounts)[':id']['piggy-banks']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AccountsIdPiggyBanksQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.accounts)[':id']['piggy-banks']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AccountsIdPiggyBanksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsIdPiggyBanksQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.accounts[':id']['piggy-banks'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AccountsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.accounts.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/accounts', keyArgs] as const
}

export function getV1AccountsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.accounts.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AccountsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.accounts.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Accounts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.accounts.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>
          >,
          ReturnType<typeof getV1AccountsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1AccountsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.accounts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsMutationKey() {
  return ['v1', '/v1/accounts', 'POST'] as const
}

export function getPostV1AccountsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.accounts.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.accounts.$post>) {
      return parseResponse(client.v1.accounts.$post(args, options))
    },
  })
}

export function usePostV1Accounts<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.accounts.$post>,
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
  const mutationDefaults = getPostV1AccountsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.accounts)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/accounts/:id', keyArgs] as const
}

export function getV1AccountsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.accounts)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AccountsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.accounts[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AccountsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.accounts)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getV1AccountsIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AccountsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.accounts[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1AccountsIdMutationKey() {
  return ['v1', '/v1/accounts/:id', 'PUT'] as const
}

export function getPutV1AccountsIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.accounts)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.accounts)[':id']['$put']>) {
      return parseResponse(client.v1.accounts[':id'].$put(args, options))
    },
  })
}

export function usePutV1AccountsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.accounts)[':id']['$put']>,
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
  const mutationDefaults = getPutV1AccountsIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AccountsIdMutationKey() {
  return ['v1', '/v1/accounts/:id', 'DELETE'] as const
}

export function getDeleteV1AccountsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.accounts)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.accounts)[':id']['$delete']>) {
      return parseResponse(client.v1.accounts[':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1AccountsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.accounts)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.accounts)[':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1AccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AttachmentsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.attachments.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/attachments', keyArgs] as const
}

export function getV1AttachmentsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.attachments.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AttachmentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.attachments.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1Attachments<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.attachments.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.attachments.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.attachments.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.attachments.$get>>>>
          >,
          ReturnType<typeof getV1AttachmentsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.attachments.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1AttachmentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AttachmentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.attachments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1AttachmentsMutationKey() {
  return ['v1', '/v1/attachments', 'POST'] as const
}

export function getPostV1AttachmentsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.attachments.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.v1.attachments.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1AttachmentsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.attachments.$post>) {
      return parseResponse(client.v1.attachments.$post(args, options))
    },
  })
}

export function usePostV1Attachments<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.attachments.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.v1.attachments.$post>,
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
  const mutationDefaults = getPostV1AttachmentsMutationOptions<TError, TOnMutateResult>(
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

export function getV1AttachmentsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.attachments)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/attachments/:id', keyArgs] as const
}

export function getV1AttachmentsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.attachments)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AttachmentsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.attachments[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AttachmentsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.attachments)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.attachments)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.attachments)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.attachments)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AttachmentsIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.attachments)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AttachmentsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AttachmentsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.attachments[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1AttachmentsIdMutationKey() {
  return ['v1', '/v1/attachments/:id', 'PUT'] as const
}

export function getPutV1AttachmentsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.attachments)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.attachments)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1AttachmentsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.attachments)[':id']['$put']>) {
      return parseResponse(client.v1.attachments[':id'].$put(args, options))
    },
  })
}

export function usePutV1AttachmentsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.attachments)[':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.attachments)[':id']['$put']>,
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
  const mutationDefaults = getPutV1AttachmentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1AttachmentsIdMutationKey() {
  return ['v1', '/v1/attachments/:id', 'DELETE'] as const
}

export function getDeleteV1AttachmentsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.attachments)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.attachments)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AttachmentsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.attachments)[':id']['$delete']>) {
      return parseResponse(client.v1.attachments[':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1AttachmentsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.attachments)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.attachments)[':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1AttachmentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AttachmentsIdDownloadQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.attachments)[':id']['download']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/attachments/:id/download', keyArgs] as const
}

export function getV1AttachmentsIdDownloadQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.attachments)[':id']['download']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AttachmentsIdDownloadQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.attachments[':id'].download.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AttachmentsIdDownload<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.attachments)[':id']['download']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.attachments)[':id']['download']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.attachments)[':id']['download']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.attachments)[':id']['download']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AttachmentsIdDownloadQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.attachments)[':id']['download']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AttachmentsIdDownloadQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AttachmentsIdDownloadQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.attachments[':id'].download.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1AttachmentsIdUploadMutationKey() {
  return ['v1', '/v1/attachments/:id/upload', 'POST'] as const
}

export function getPostV1AttachmentsIdUploadMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.attachments)[':id']['upload']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.attachments)[':id']['upload']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1AttachmentsIdUploadMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.attachments)[':id']['upload']['$post']>,
    ) {
      return parseResponse(client.v1.attachments[':id'].upload.$post(args, options))
    },
  })
}

export function usePostV1AttachmentsIdUpload<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.attachments)[':id']['upload']['$post']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.attachments)[':id']['upload']['$post']>,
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
  const mutationDefaults = getPostV1AttachmentsIdUploadMutationOptions<TError, TOnMutateResult>(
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

export function getV1AvailableBudgetsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['available-budgets']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/available-budgets', keyArgs] as const
}

export function getV1AvailableBudgetsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['available-budgets']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AvailableBudgetsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['available-budgets'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AvailableBudgets<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['available-budgets']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['available-budgets']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['available-budgets']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['available-budgets']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AvailableBudgetsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['available-budgets']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AvailableBudgetsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AvailableBudgetsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['available-budgets'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AvailableBudgetsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['available-budgets'][':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/available-budgets/:id', keyArgs] as const
}

export function getV1AvailableBudgetsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['available-budgets'][':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AvailableBudgetsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['available-budgets'][':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AvailableBudgetsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['available-budgets'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['available-budgets'][':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['available-budgets'][':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['available-budgets'][':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AvailableBudgetsIdQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['available-budgets'][':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AvailableBudgetsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AvailableBudgetsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['available-budgets'][':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1BillsIdAttachmentsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['attachments']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/bills/:id/attachments', keyArgs] as const
}

export function getV1BillsIdAttachmentsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['attachments']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BillsIdAttachmentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.bills[':id'].attachments.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BillsIdAttachments<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.bills)[':id']['attachments']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['attachments']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.bills)[':id']['attachments']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.bills)[':id']['attachments']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1BillsIdAttachmentsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.bills)[':id']['attachments']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BillsIdAttachmentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BillsIdAttachmentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.bills[':id'].attachments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1BillsIdRulesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['rules']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/bills/:id/rules', keyArgs] as const
}

export function getV1BillsIdRulesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['rules']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BillsIdRulesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.bills[':id'].rules.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BillsIdRules<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.bills)[':id']['rules']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['rules']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.bills)[':id']['rules']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.bills)[':id']['rules']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1BillsIdRulesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.bills)[':id']['rules']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BillsIdRulesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BillsIdRulesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.bills[':id'].rules.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1BillsIdTransactionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['transactions']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/bills/:id/transactions', keyArgs] as const
}

export function getV1BillsIdTransactionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['transactions']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BillsIdTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.bills[':id'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BillsIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.bills)[':id']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['transactions']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.bills)[':id']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.bills)[':id']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1BillsIdTransactionsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.bills)[':id']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BillsIdTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BillsIdTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.bills[':id'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1BillsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.bills.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/bills', keyArgs] as const
}

export function getV1BillsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.bills.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BillsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.bills.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Bills<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.bills.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.bills.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.bills.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.bills.$get>>>>
          >,
          ReturnType<typeof getV1BillsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.bills.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1BillsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BillsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.bills.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1BillsMutationKey() {
  return ['v1', '/v1/bills', 'POST'] as const
}

export function getPostV1BillsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.bills.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.bills.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1BillsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.bills.$post>) {
      return parseResponse(client.v1.bills.$post(args, options))
    },
  })
}

export function usePostV1Bills<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.bills.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.bills.$post>,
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
  const mutationDefaults = getPostV1BillsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BillsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/bills/:id', keyArgs] as const
}

export function getV1BillsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BillsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.bills[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BillsId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.bills)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.bills)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.bills)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.bills)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getV1BillsIdQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.bills)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1BillsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BillsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.bills[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1BillsIdMutationKey() {
  return ['v1', '/v1/bills/:id', 'PUT'] as const
}

export function getPutV1BillsIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.bills)[':id']['$put']>>>>
    >,
    TError,
    InferRequestType<(typeof client.v1.bills)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1BillsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.bills)[':id']['$put']>) {
      return parseResponse(client.v1.bills[':id'].$put(args, options))
    },
  })
}

export function usePutV1BillsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.bills)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.bills)[':id']['$put']>,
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
  const mutationDefaults = getPutV1BillsIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BillsIdMutationKey() {
  return ['v1', '/v1/bills/:id', 'DELETE'] as const
}

export function getDeleteV1BillsIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.bills)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.bills)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BillsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.bills)[':id']['$delete']>) {
      return parseResponse(client.v1.bills[':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1BillsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.bills)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.bills)[':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1BillsIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BudgetsIdLimitsLimitIdTransactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.budgets)[':id']['limits'][':limitId']['transactions']['$get']
    >
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/budgets/:id/limits/:limitId/transactions', keyArgs] as const
}

export function getV1BudgetsIdLimitsLimitIdTransactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.budgets)[':id']['limits'][':limitId']['transactions']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BudgetsIdLimitsLimitIdTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.budgets[':id'].limits[':limitId'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BudgetsIdLimitsLimitIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.v1.budgets)[':id']['limits'][':limitId']['transactions']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.budgets)[':id']['limits'][':limitId']['transactions']['$get']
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
                    (typeof client.v1.budgets)[':id']['limits'][':limitId']['transactions']['$get']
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
                    (typeof client.v1.budgets)[':id']['limits'][':limitId']['transactions']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV1BudgetsIdLimitsLimitIdTransactionsQueryKey>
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
              (typeof client.v1.budgets)[':id']['limits'][':limitId']['transactions']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BudgetsIdLimitsLimitIdTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BudgetsIdLimitsLimitIdTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.budgets[':id'].limits[':limitId'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1BudgetsIdLimitsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.budgets)[':id']['limits']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/budgets/:id/limits', keyArgs] as const
}

export function getV1BudgetsIdLimitsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.budgets)[':id']['limits']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BudgetsIdLimitsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.budgets[':id'].limits.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BudgetsIdLimits<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.budgets)[':id']['limits']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1BudgetsIdLimitsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BudgetsIdLimitsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BudgetsIdLimitsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.budgets[':id'].limits.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1BudgetsIdLimitsMutationKey() {
  return ['v1', '/v1/budgets/:id/limits', 'POST'] as const
}

export function getPostV1BudgetsIdLimitsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.budgets)[':id']['limits']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1BudgetsIdLimitsMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.budgets)[':id']['limits']['$post']>) {
      return parseResponse(client.v1.budgets[':id'].limits.$post(args, options))
    },
  })
}

export function usePostV1BudgetsIdLimits<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.budgets)[':id']['limits']['$post']>,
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
  const mutationDefaults = getPostV1BudgetsIdLimitsMutationOptions<TError, TOnMutateResult>(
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

export function getV1BudgetsIdLimitsLimitIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/budgets/:id/limits/:limitId', keyArgs] as const
}

export function getV1BudgetsIdLimitsLimitIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BudgetsIdLimitsLimitIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.budgets[':id'].limits[':limitId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BudgetsIdLimitsLimitId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1BudgetsIdLimitsLimitIdQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BudgetsIdLimitsLimitIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BudgetsIdLimitsLimitIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.budgets[':id'].limits[':limitId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1BudgetsIdLimitsLimitIdMutationKey() {
  return ['v1', '/v1/budgets/:id/limits/:limitId', 'PUT'] as const
}

export function getPutV1BudgetsIdLimitsLimitIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1BudgetsIdLimitsLimitIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$put']>,
    ) {
      return parseResponse(client.v1.budgets[':id'].limits[':limitId'].$put(args, options))
    },
  })
}

export function usePutV1BudgetsIdLimitsLimitId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$put']>,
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
  const mutationDefaults = getPutV1BudgetsIdLimitsLimitIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1BudgetsIdLimitsLimitIdMutationKey() {
  return ['v1', '/v1/budgets/:id/limits/:limitId', 'DELETE'] as const
}

export function getDeleteV1BudgetsIdLimitsLimitIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BudgetsIdLimitsLimitIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$delete']>,
    ) {
      return parseResponse(client.v1.budgets[':id'].limits[':limitId'].$delete(args, options))
    },
  })
}

export function useDeleteV1BudgetsIdLimitsLimitId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<
                    ReturnType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.budgets)[':id']['limits'][':limitId']['$delete']>,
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
  const mutationDefaults = getDeleteV1BudgetsIdLimitsLimitIdMutationOptions<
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

export function getV1BudgetLimitsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['budget-limits']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/budget-limits', keyArgs] as const
}

export function getV1BudgetLimitsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['budget-limits']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BudgetLimitsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['budget-limits'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BudgetLimits<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['budget-limits']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['budget-limits']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['budget-limits']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['budget-limits']['$get']>>>
            >
          >,
          ReturnType<typeof getV1BudgetLimitsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['budget-limits']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BudgetLimitsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BudgetLimitsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['budget-limits'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1BudgetsIdTransactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)[':id']['transactions']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/budgets/:id/transactions', keyArgs] as const
}

export function getV1BudgetsIdTransactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)[':id']['transactions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BudgetsIdTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.budgets[':id'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BudgetsIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.budgets)[':id']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)[':id']['transactions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.budgets)[':id']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.budgets)[':id']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1BudgetsIdTransactionsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.budgets)[':id']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BudgetsIdTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BudgetsIdTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.budgets[':id'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1BudgetsIdAttachmentsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)[':id']['attachments']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/budgets/:id/attachments', keyArgs] as const
}

export function getV1BudgetsIdAttachmentsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)[':id']['attachments']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BudgetsIdAttachmentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.budgets[':id'].attachments.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BudgetsIdAttachments<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.budgets)[':id']['attachments']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)[':id']['attachments']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.budgets)[':id']['attachments']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.budgets)[':id']['attachments']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1BudgetsIdAttachmentsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.budgets)[':id']['attachments']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BudgetsIdAttachmentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BudgetsIdAttachmentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.budgets[':id'].attachments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1BudgetsTransactionsWithoutBudgetQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)['transactions-without-budget']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/budgets/transactions-without-budget', keyArgs] as const
}

export function getV1BudgetsTransactionsWithoutBudgetQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)['transactions-without-budget']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BudgetsTransactionsWithoutBudgetQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.budgets['transactions-without-budget'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BudgetsTransactionsWithoutBudget<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.budgets)['transactions-without-budget']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.budgets)['transactions-without-budget']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.budgets)['transactions-without-budget']['$get']>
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
                  ReturnType<(typeof client.v1.budgets)['transactions-without-budget']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1BudgetsTransactionsWithoutBudgetQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.budgets)['transactions-without-budget']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BudgetsTransactionsWithoutBudgetQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BudgetsTransactionsWithoutBudgetQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.budgets['transactions-without-budget'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1BudgetsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.budgets.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/budgets', keyArgs] as const
}

export function getV1BudgetsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.budgets.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BudgetsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.budgets.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Budgets<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.budgets.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.budgets.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.budgets.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.budgets.$get>>>>
          >,
          ReturnType<typeof getV1BudgetsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.budgets.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1BudgetsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BudgetsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.budgets.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1BudgetsMutationKey() {
  return ['v1', '/v1/budgets', 'POST'] as const
}

export function getPostV1BudgetsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.budgets.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.budgets.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1BudgetsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.budgets.$post>) {
      return parseResponse(client.v1.budgets.$post(args, options))
    },
  })
}

export function usePostV1Budgets<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.budgets.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.budgets.$post>,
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
  const mutationDefaults = getPostV1BudgetsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BudgetsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.budgets)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/budgets/:id', keyArgs] as const
}

export function getV1BudgetsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.budgets)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BudgetsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.budgets[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BudgetsId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.budgets)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.budgets)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.budgets)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.budgets)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getV1BudgetsIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.budgets)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BudgetsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BudgetsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.budgets[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1BudgetsIdMutationKey() {
  return ['v1', '/v1/budgets/:id', 'PUT'] as const
}

export function getPutV1BudgetsIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.budgets)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.budgets)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1BudgetsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.budgets)[':id']['$put']>) {
      return parseResponse(client.v1.budgets[':id'].$put(args, options))
    },
  })
}

export function usePutV1BudgetsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.budgets)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.budgets)[':id']['$put']>,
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
  const mutationDefaults = getPutV1BudgetsIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BudgetsIdMutationKey() {
  return ['v1', '/v1/budgets/:id', 'DELETE'] as const
}

export function getDeleteV1BudgetsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.budgets)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.budgets)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BudgetsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.budgets)[':id']['$delete']>) {
      return parseResponse(client.v1.budgets[':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1BudgetsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.budgets)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.budgets)[':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1BudgetsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1CategoriesIdTransactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.categories)[':id']['transactions']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/categories/:id/transactions', keyArgs] as const
}

export function getV1CategoriesIdTransactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.categories)[':id']['transactions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CategoriesIdTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.categories[':id'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CategoriesIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.categories)[':id']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.categories)[':id']['transactions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.categories)[':id']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.categories)[':id']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CategoriesIdTransactionsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.categories)[':id']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CategoriesIdTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CategoriesIdTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.categories[':id'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CategoriesIdAttachmentsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.categories)[':id']['attachments']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/categories/:id/attachments', keyArgs] as const
}

export function getV1CategoriesIdAttachmentsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.categories)[':id']['attachments']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CategoriesIdAttachmentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.categories[':id'].attachments.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CategoriesIdAttachments<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.categories)[':id']['attachments']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.categories)[':id']['attachments']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.categories)[':id']['attachments']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.categories)[':id']['attachments']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CategoriesIdAttachmentsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.categories)[':id']['attachments']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CategoriesIdAttachmentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CategoriesIdAttachmentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.categories[':id'].attachments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CategoriesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.categories.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/categories', keyArgs] as const
}

export function getV1CategoriesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.categories.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CategoriesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.categories.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1Categories<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.categories.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.categories.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.categories.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.categories.$get>>>>
          >,
          ReturnType<typeof getV1CategoriesQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.categories.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1CategoriesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CategoriesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.categories.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1CategoriesMutationKey() {
  return ['v1', '/v1/categories', 'POST'] as const
}

export function getPostV1CategoriesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.categories.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.v1.categories.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1CategoriesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.categories.$post>) {
      return parseResponse(client.v1.categories.$post(args, options))
    },
  })
}

export function usePostV1Categories<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.categories.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.categories.$post>,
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
  const mutationDefaults = getPostV1CategoriesMutationOptions<TError, TOnMutateResult>(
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

export function getV1CategoriesIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.categories)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/categories/:id', keyArgs] as const
}

export function getV1CategoriesIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.categories)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CategoriesIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.categories[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CategoriesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.categories)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.categories)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.categories)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.categories)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CategoriesIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.categories)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CategoriesIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CategoriesIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.categories[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1CategoriesIdMutationKey() {
  return ['v1', '/v1/categories/:id', 'PUT'] as const
}

export function getPutV1CategoriesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.categories)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.categories)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1CategoriesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.categories)[':id']['$put']>) {
      return parseResponse(client.v1.categories[':id'].$put(args, options))
    },
  })
}

export function usePutV1CategoriesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.categories)[':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.categories)[':id']['$put']>,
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
  const mutationDefaults = getPutV1CategoriesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1CategoriesIdMutationKey() {
  return ['v1', '/v1/categories/:id', 'DELETE'] as const
}

export function getDeleteV1CategoriesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.categories)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.categories)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CategoriesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.categories)[':id']['$delete']>) {
      return parseResponse(client.v1.categories[':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1CategoriesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.categories)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.categories)[':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1CategoriesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1ExchangeRatesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['exchange-rates']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/exchange-rates', keyArgs] as const
}

export function getV1ExchangeRatesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['exchange-rates']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ExchangeRatesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['exchange-rates'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ExchangeRates<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['exchange-rates']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['exchange-rates']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['exchange-rates']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['exchange-rates']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1ExchangeRatesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['exchange-rates']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ExchangeRatesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExchangeRatesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['exchange-rates'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1ExchangeRatesMutationKey() {
  return ['v1', '/v1/exchange-rates', 'POST'] as const
}

export function getPostV1ExchangeRatesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['exchange-rates']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['exchange-rates']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1ExchangeRatesMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['exchange-rates']['$post']>) {
      return parseResponse(client.v1['exchange-rates'].$post(args, options))
    },
  })
}

export function usePostV1ExchangeRates<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['exchange-rates']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['exchange-rates']['$post']>,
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
  const mutationDefaults = getPostV1ExchangeRatesMutationOptions<TError, TOnMutateResult>(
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

export function getV1ExchangeRatesIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/exchange-rates/:id', keyArgs] as const
}

export function getV1ExchangeRatesIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ExchangeRatesIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['exchange-rates'][':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ExchangeRatesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1ExchangeRatesIdQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ExchangeRatesIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExchangeRatesIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['exchange-rates'][':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1ExchangeRatesIdMutationKey() {
  return ['v1', '/v1/exchange-rates/:id', 'PUT'] as const
}

export function getPutV1ExchangeRatesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':id']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1ExchangeRatesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$put']>) {
      return parseResponse(client.v1['exchange-rates'][':id'].$put(args, options))
    },
  })
}

export function usePutV1ExchangeRatesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$put']>,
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
  const mutationDefaults = getPutV1ExchangeRatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1ExchangeRatesIdMutationKey() {
  return ['v1', '/v1/exchange-rates/:id', 'DELETE'] as const
}

export function getDeleteV1ExchangeRatesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ExchangeRatesIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$delete']>,
    ) {
      return parseResponse(client.v1['exchange-rates'][':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1ExchangeRatesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1)['exchange-rates'][':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1ExchangeRatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1ExchangeRatesFromToQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/exchange-rates/:from/:to', keyArgs] as const
}

export function getV1ExchangeRatesFromToQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ExchangeRatesFromToQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['exchange-rates'][':from'][':to'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ExchangeRatesFromTo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1ExchangeRatesFromToQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ExchangeRatesFromToQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExchangeRatesFromToQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['exchange-rates'][':from'][':to'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteV1ExchangeRatesFromToMutationKey() {
  return ['v1', '/v1/exchange-rates/:from/:to', 'DELETE'] as const
}

export function getDeleteV1ExchangeRatesFromToMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ExchangeRatesFromToMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to']['$delete']>,
    ) {
      return parseResponse(client.v1['exchange-rates'][':from'][':to'].$delete(args, options))
    },
  })
}

export function useDeleteV1ExchangeRatesFromTo<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<
                    ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to']['$delete']>,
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
  const mutationDefaults = getDeleteV1ExchangeRatesFromToMutationOptions<TError, TOnMutateResult>(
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

export function getV1ExchangeRatesFromToDateQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/exchange-rates/:from/:to/:date', keyArgs] as const
}

export function getV1ExchangeRatesFromToDateQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ExchangeRatesFromToDateQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['exchange-rates'][':from'][':to'][':date'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ExchangeRatesFromToDate<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$get']>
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
                  ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1ExchangeRatesFromToDateQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ExchangeRatesFromToDateQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExchangeRatesFromToDateQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['exchange-rates'][':from'][':to'][':date'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1ExchangeRatesFromToDateMutationKey() {
  return ['v1', '/v1/exchange-rates/:from/:to/:date', 'PUT'] as const
}

export function getPutV1ExchangeRatesFromToDateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1ExchangeRatesFromToDateMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$put']>,
    ) {
      return parseResponse(client.v1['exchange-rates'][':from'][':to'][':date'].$put(args, options))
    },
  })
}

export function usePutV1ExchangeRatesFromToDate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$put']>,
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
  const mutationDefaults = getPutV1ExchangeRatesFromToDateMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1ExchangeRatesFromToDateMutationKey() {
  return ['v1', '/v1/exchange-rates/:from/:to/:date', 'DELETE'] as const
}

export function getDeleteV1ExchangeRatesFromToDateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ExchangeRatesFromToDateMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$delete']
      >,
    ) {
      return parseResponse(
        client.v1['exchange-rates'][':from'][':to'][':date'].$delete(args, options),
      )
    },
  })
}

export function useDeleteV1ExchangeRatesFromToDate<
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
                      (typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.v1)['exchange-rates'][':from'][':to'][':date']['$delete']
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
  const mutationDefaults = getDeleteV1ExchangeRatesFromToDateMutationOptions<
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

export function getPostV1ExchangeRatesByDateDateMutationKey() {
  return ['v1', '/v1/exchange-rates/by-date/:date', 'POST'] as const
}

export function getPostV1ExchangeRatesByDateDateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1)['exchange-rates']['by-date'][':date']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['exchange-rates']['by-date'][':date']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1ExchangeRatesByDateDateMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1)['exchange-rates']['by-date'][':date']['$post']>,
    ) {
      return parseResponse(client.v1['exchange-rates']['by-date'][':date'].$post(args, options))
    },
  })
}

export function usePostV1ExchangeRatesByDateDate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1)['exchange-rates']['by-date'][':date']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['exchange-rates']['by-date'][':date']['$post']>,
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
  const mutationDefaults = getPostV1ExchangeRatesByDateDateMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1ExchangeRatesByCurrenciesFromToMutationKey() {
  return ['v1', '/v1/exchange-rates/by-currencies/:from/:to', 'POST'] as const
}

export function getPostV1ExchangeRatesByCurrenciesFromToMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v1)['exchange-rates']['by-currencies'][':from'][':to']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.v1)['exchange-rates']['by-currencies'][':from'][':to']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostV1ExchangeRatesByCurrenciesFromToMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1)['exchange-rates']['by-currencies'][':from'][':to']['$post']
      >,
    ) {
      return parseResponse(
        client.v1['exchange-rates']['by-currencies'][':from'][':to'].$post(args, options),
      )
    },
  })
}

export function usePostV1ExchangeRatesByCurrenciesFromTo<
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
                    (typeof client.v1)['exchange-rates']['by-currencies'][':from'][':to']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v1)['exchange-rates']['by-currencies'][':from'][':to']['$post']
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
  const mutationDefaults = getPostV1ExchangeRatesByCurrenciesFromToMutationOptions<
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

export function getV1LinkTypesIdTransactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['link-types'][':id']['transactions']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/link-types/:id/transactions', keyArgs] as const
}

export function getV1LinkTypesIdTransactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['link-types'][':id']['transactions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1LinkTypesIdTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['link-types'][':id'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1LinkTypesIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['link-types'][':id']['transactions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1LinkTypesIdTransactionsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1LinkTypesIdTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1LinkTypesIdTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['link-types'][':id'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1LinkTypesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['link-types']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/link-types', keyArgs] as const
}

export function getV1LinkTypesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['link-types']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1LinkTypesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['link-types'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1LinkTypes<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['link-types']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['link-types']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['link-types']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['link-types']['$get']>>>
            >
          >,
          ReturnType<typeof getV1LinkTypesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['link-types']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1LinkTypesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1LinkTypesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['link-types'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1LinkTypesMutationKey() {
  return ['v1', '/v1/link-types', 'POST'] as const
}

export function getPostV1LinkTypesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['link-types']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['link-types']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1LinkTypesMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['link-types']['$post']>) {
      return parseResponse(client.v1['link-types'].$post(args, options))
    },
  })
}

export function usePostV1LinkTypes<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['link-types']['$post']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['link-types']['$post']>,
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
  const mutationDefaults = getPostV1LinkTypesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1LinkTypesIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['link-types'][':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/link-types/:id', keyArgs] as const
}

export function getV1LinkTypesIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['link-types'][':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1LinkTypesIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['link-types'][':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1LinkTypesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['link-types'][':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1LinkTypesIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1LinkTypesIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1LinkTypesIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['link-types'][':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1LinkTypesIdMutationKey() {
  return ['v1', '/v1/link-types/:id', 'PUT'] as const
}

export function getPutV1LinkTypesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['link-types'][':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1LinkTypesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['link-types'][':id']['$put']>) {
      return parseResponse(client.v1['link-types'][':id'].$put(args, options))
    },
  })
}

export function usePutV1LinkTypesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['link-types'][':id']['$put']>,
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
  const mutationDefaults = getPutV1LinkTypesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1LinkTypesIdMutationKey() {
  return ['v1', '/v1/link-types/:id', 'DELETE'] as const
}

export function getDeleteV1LinkTypesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1)['link-types'][':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1LinkTypesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['link-types'][':id']['$delete']>) {
      return parseResponse(client.v1['link-types'][':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1LinkTypesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1)['link-types'][':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1)['link-types'][':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1LinkTypesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1TransactionLinksQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['transaction-links']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/transaction-links', keyArgs] as const
}

export function getV1TransactionLinksQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['transaction-links']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TransactionLinksQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['transaction-links'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TransactionLinks<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['transaction-links']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['transaction-links']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['transaction-links']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['transaction-links']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1TransactionLinksQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['transaction-links']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TransactionLinksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionLinksQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['transaction-links'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1TransactionLinksMutationKey() {
  return ['v1', '/v1/transaction-links', 'POST'] as const
}

export function getPostV1TransactionLinksMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['transaction-links']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['transaction-links']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1TransactionLinksMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['transaction-links']['$post']>) {
      return parseResponse(client.v1['transaction-links'].$post(args, options))
    },
  })
}

export function usePostV1TransactionLinks<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['transaction-links']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['transaction-links']['$post']>,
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
  const mutationDefaults = getPostV1TransactionLinksMutationOptions<TError, TOnMutateResult>(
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

export function getV1TransactionLinksIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['transaction-links'][':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/transaction-links/:id', keyArgs] as const
}

export function getV1TransactionLinksIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['transaction-links'][':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TransactionLinksIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['transaction-links'][':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TransactionLinksId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['transaction-links'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['transaction-links'][':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['transaction-links'][':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['transaction-links'][':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1TransactionLinksIdQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['transaction-links'][':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TransactionLinksIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionLinksIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['transaction-links'][':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1TransactionLinksIdMutationKey() {
  return ['v1', '/v1/transaction-links/:id', 'PUT'] as const
}

export function getPutV1TransactionLinksIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1)['transaction-links'][':id']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['transaction-links'][':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1TransactionLinksIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1)['transaction-links'][':id']['$put']>,
    ) {
      return parseResponse(client.v1['transaction-links'][':id'].$put(args, options))
    },
  })
}

export function usePutV1TransactionLinksId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['transaction-links'][':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['transaction-links'][':id']['$put']>,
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
  const mutationDefaults = getPutV1TransactionLinksIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1TransactionLinksIdMutationKey() {
  return ['v1', '/v1/transaction-links/:id', 'DELETE'] as const
}

export function getDeleteV1TransactionLinksIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['transaction-links'][':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1)['transaction-links'][':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TransactionLinksIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1)['transaction-links'][':id']['$delete']>,
    ) {
      return parseResponse(client.v1['transaction-links'][':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1TransactionLinksId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1)['transaction-links'][':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1)['transaction-links'][':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1TransactionLinksIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1ObjectGroupsIdPiggyBanksQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['object-groups'][':id']['piggy-banks']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/object-groups/:id/piggy-banks', keyArgs] as const
}

export function getV1ObjectGroupsIdPiggyBanksQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['object-groups'][':id']['piggy-banks']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ObjectGroupsIdPiggyBanksQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['object-groups'][':id']['piggy-banks'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ObjectGroupsIdPiggyBanks<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['piggy-banks']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['object-groups'][':id']['piggy-banks']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1)['object-groups'][':id']['piggy-banks']['$get']>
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
                  ReturnType<(typeof client.v1)['object-groups'][':id']['piggy-banks']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1ObjectGroupsIdPiggyBanksQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['piggy-banks']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ObjectGroupsIdPiggyBanksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ObjectGroupsIdPiggyBanksQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['object-groups'][':id']['piggy-banks'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1ObjectGroupsIdBillsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['object-groups'][':id']['bills']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/object-groups/:id/bills', keyArgs] as const
}

export function getV1ObjectGroupsIdBillsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['object-groups'][':id']['bills']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ObjectGroupsIdBillsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['object-groups'][':id'].bills.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ObjectGroupsIdBills<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['bills']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['object-groups'][':id']['bills']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['bills']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['bills']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1ObjectGroupsIdBillsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['bills']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ObjectGroupsIdBillsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ObjectGroupsIdBillsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['object-groups'][':id'].bills.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1ObjectGroupsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['object-groups']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/object-groups', keyArgs] as const
}

export function getV1ObjectGroupsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['object-groups']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ObjectGroupsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['object-groups'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ObjectGroups<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['object-groups']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['object-groups']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['object-groups']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['object-groups']['$get']>>>
            >
          >,
          ReturnType<typeof getV1ObjectGroupsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['object-groups']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ObjectGroupsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ObjectGroupsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['object-groups'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1ObjectGroupsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['object-groups'][':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/object-groups/:id', keyArgs] as const
}

export function getV1ObjectGroupsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['object-groups'][':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ObjectGroupsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['object-groups'][':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ObjectGroupsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['object-groups'][':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1ObjectGroupsIdQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ObjectGroupsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ObjectGroupsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['object-groups'][':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1ObjectGroupsIdMutationKey() {
  return ['v1', '/v1/object-groups/:id', 'PUT'] as const
}

export function getPutV1ObjectGroupsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['object-groups'][':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectGroupsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['object-groups'][':id']['$put']>) {
      return parseResponse(client.v1['object-groups'][':id'].$put(args, options))
    },
  })
}

export function usePutV1ObjectGroupsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['object-groups'][':id']['$put']>,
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
  const mutationDefaults = getPutV1ObjectGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1ObjectGroupsIdMutationKey() {
  return ['v1', '/v1/object-groups/:id', 'DELETE'] as const
}

export function getDeleteV1ObjectGroupsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1)['object-groups'][':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectGroupsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1)['object-groups'][':id']['$delete']>,
    ) {
      return parseResponse(client.v1['object-groups'][':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1ObjectGroupsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1)['object-groups'][':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1)['object-groups'][':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1ObjectGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1PiggyBanksIdEventsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['piggy-banks'][':id']['events']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/piggy-banks/:id/events', keyArgs] as const
}

export function getV1PiggyBanksIdEventsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['piggy-banks'][':id']['events']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1PiggyBanksIdEventsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['piggy-banks'][':id'].events.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1PiggyBanksIdEvents<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['events']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['piggy-banks'][':id']['events']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['events']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['events']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1PiggyBanksIdEventsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['events']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1PiggyBanksIdEventsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PiggyBanksIdEventsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['piggy-banks'][':id'].events.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1PiggyBanksIdAttachmentsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['piggy-banks'][':id']['attachments']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/piggy-banks/:id/attachments', keyArgs] as const
}

export function getV1PiggyBanksIdAttachmentsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['piggy-banks'][':id']['attachments']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1PiggyBanksIdAttachmentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['piggy-banks'][':id'].attachments.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1PiggyBanksIdAttachments<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['attachments']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['piggy-banks'][':id']['attachments']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['attachments']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['attachments']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1PiggyBanksIdAttachmentsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['attachments']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1PiggyBanksIdAttachmentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PiggyBanksIdAttachmentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['piggy-banks'][':id'].attachments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1PiggyBanksIdAccountsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['piggy-banks'][':id']['accounts']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/piggy-banks/:id/accounts', keyArgs] as const
}

export function getV1PiggyBanksIdAccountsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['piggy-banks'][':id']['accounts']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1PiggyBanksIdAccountsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['piggy-banks'][':id'].accounts.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1PiggyBanksIdAccounts<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['accounts']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['piggy-banks'][':id']['accounts']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['accounts']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['accounts']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1PiggyBanksIdAccountsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['accounts']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1PiggyBanksIdAccountsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PiggyBanksIdAccountsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['piggy-banks'][':id'].accounts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1PiggyBanksQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['piggy-banks']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/piggy-banks', keyArgs] as const
}

export function getV1PiggyBanksQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['piggy-banks']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1PiggyBanksQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['piggy-banks'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1PiggyBanks<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['piggy-banks']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['piggy-banks']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['piggy-banks']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['piggy-banks']['$get']>>>
            >
          >,
          ReturnType<typeof getV1PiggyBanksQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['piggy-banks']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1PiggyBanksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PiggyBanksQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['piggy-banks'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1PiggyBanksMutationKey() {
  return ['v1', '/v1/piggy-banks', 'POST'] as const
}

export function getPostV1PiggyBanksMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['piggy-banks']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['piggy-banks']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1PiggyBanksMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['piggy-banks']['$post']>) {
      return parseResponse(client.v1['piggy-banks'].$post(args, options))
    },
  })
}

export function usePostV1PiggyBanks<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['piggy-banks']['$post']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['piggy-banks']['$post']>,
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
  const mutationDefaults = getPostV1PiggyBanksMutationOptions<TError, TOnMutateResult>(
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

export function getV1PiggyBanksIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/piggy-banks/:id', keyArgs] as const
}

export function getV1PiggyBanksIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1PiggyBanksIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['piggy-banks'][':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1PiggyBanksId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1PiggyBanksIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1PiggyBanksIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PiggyBanksIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['piggy-banks'][':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1PiggyBanksIdMutationKey() {
  return ['v1', '/v1/piggy-banks/:id', 'PUT'] as const
}

export function getPutV1PiggyBanksIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1PiggyBanksIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$put']>) {
      return parseResponse(client.v1['piggy-banks'][':id'].$put(args, options))
    },
  })
}

export function usePutV1PiggyBanksId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$put']>,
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
  const mutationDefaults = getPutV1PiggyBanksIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1PiggyBanksIdMutationKey() {
  return ['v1', '/v1/piggy-banks/:id', 'DELETE'] as const
}

export function getDeleteV1PiggyBanksIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PiggyBanksIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$delete']>) {
      return parseResponse(client.v1['piggy-banks'][':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1PiggyBanksId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1)['piggy-banks'][':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1)['piggy-banks'][':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1PiggyBanksIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1RecurrencesIdTransactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.recurrences)[':id']['transactions']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/recurrences/:id/transactions', keyArgs] as const
}

export function getV1RecurrencesIdTransactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.recurrences)[':id']['transactions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1RecurrencesIdTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.recurrences[':id'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1RecurrencesIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.recurrences)[':id']['transactions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1RecurrencesIdTransactionsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1RecurrencesIdTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RecurrencesIdTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.recurrences[':id'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1RecurrencesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.recurrences.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/recurrences', keyArgs] as const
}

export function getV1RecurrencesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.recurrences.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1RecurrencesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.recurrences.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1Recurrences<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.recurrences.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.recurrences.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.recurrences.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.recurrences.$get>>>>
          >,
          ReturnType<typeof getV1RecurrencesQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.recurrences.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1RecurrencesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RecurrencesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.recurrences.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1RecurrencesMutationKey() {
  return ['v1', '/v1/recurrences', 'POST'] as const
}

export function getPostV1RecurrencesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.recurrences.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.v1.recurrences.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1RecurrencesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.recurrences.$post>) {
      return parseResponse(client.v1.recurrences.$post(args, options))
    },
  })
}

export function usePostV1Recurrences<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.recurrences.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.v1.recurrences.$post>,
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
  const mutationDefaults = getPostV1RecurrencesMutationOptions<TError, TOnMutateResult>(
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

export function getV1RecurrencesIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.recurrences)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/recurrences/:id', keyArgs] as const
}

export function getV1RecurrencesIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.recurrences)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1RecurrencesIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.recurrences[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1RecurrencesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.recurrences)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1RecurrencesIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1RecurrencesIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RecurrencesIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.recurrences[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1RecurrencesIdMutationKey() {
  return ['v1', '/v1/recurrences/:id', 'PUT'] as const
}

export function getPutV1RecurrencesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.recurrences)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1RecurrencesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.recurrences)[':id']['$put']>) {
      return parseResponse(client.v1.recurrences[':id'].$put(args, options))
    },
  })
}

export function usePutV1RecurrencesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.recurrences)[':id']['$put']>,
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
  const mutationDefaults = getPutV1RecurrencesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1RecurrencesIdMutationKey() {
  return ['v1', '/v1/recurrences/:id', 'DELETE'] as const
}

export function getDeleteV1RecurrencesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.recurrences)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RecurrencesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.recurrences)[':id']['$delete']>) {
      return parseResponse(client.v1.recurrences[':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1RecurrencesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.recurrences)[':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1RecurrencesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1RecurrencesIdTriggerMutationKey() {
  return ['v1', '/v1/recurrences/:id/trigger', 'POST'] as const
}

export function getPostV1RecurrencesIdTriggerMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['trigger']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.recurrences)[':id']['trigger']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1RecurrencesIdTriggerMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.recurrences)[':id']['trigger']['$post']>,
    ) {
      return parseResponse(client.v1.recurrences[':id'].trigger.$post(args, options))
    },
  })
}

export function usePostV1RecurrencesIdTrigger<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.recurrences)[':id']['trigger']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.recurrences)[':id']['trigger']['$post']>,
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
  const mutationDefaults = getPostV1RecurrencesIdTriggerMutationOptions<TError, TOnMutateResult>(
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

export function getV1RuleGroupsIdRulesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['rule-groups'][':id']['rules']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/rule-groups/:id/rules', keyArgs] as const
}

export function getV1RuleGroupsIdRulesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['rule-groups'][':id']['rules']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1RuleGroupsIdRulesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['rule-groups'][':id'].rules.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1RuleGroupsIdRules<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['rules']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['rule-groups'][':id']['rules']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['rules']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['rules']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1RuleGroupsIdRulesQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['rules']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1RuleGroupsIdRulesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RuleGroupsIdRulesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['rule-groups'][':id'].rules.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1RuleGroupsIdTestQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['rule-groups'][':id']['test']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/rule-groups/:id/test', keyArgs] as const
}

export function getV1RuleGroupsIdTestQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['rule-groups'][':id']['test']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1RuleGroupsIdTestQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['rule-groups'][':id'].test.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1RuleGroupsIdTest<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['test']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['rule-groups'][':id']['test']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['test']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['test']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1RuleGroupsIdTestQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['test']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1RuleGroupsIdTestQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RuleGroupsIdTestQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['rule-groups'][':id'].test.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1RuleGroupsIdTriggerMutationKey() {
  return ['v1', '/v1/rule-groups/:id/trigger', 'POST'] as const
}

export function getPostV1RuleGroupsIdTriggerMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['trigger']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1)['rule-groups'][':id']['trigger']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1RuleGroupsIdTriggerMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1)['rule-groups'][':id']['trigger']['$post']>,
    ) {
      return parseResponse(client.v1['rule-groups'][':id'].trigger.$post(args, options))
    },
  })
}

export function usePostV1RuleGroupsIdTrigger<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['trigger']['$post']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1)['rule-groups'][':id']['trigger']['$post']>,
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
  const mutationDefaults = getPostV1RuleGroupsIdTriggerMutationOptions<TError, TOnMutateResult>(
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

export function getV1RuleGroupsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['rule-groups']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/rule-groups', keyArgs] as const
}

export function getV1RuleGroupsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['rule-groups']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1RuleGroupsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['rule-groups'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1RuleGroups<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['rule-groups']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['rule-groups']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['rule-groups']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['rule-groups']['$get']>>>
            >
          >,
          ReturnType<typeof getV1RuleGroupsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['rule-groups']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1RuleGroupsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RuleGroupsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['rule-groups'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1RuleGroupsMutationKey() {
  return ['v1', '/v1/rule-groups', 'POST'] as const
}

export function getPostV1RuleGroupsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['rule-groups']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['rule-groups']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1RuleGroupsMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['rule-groups']['$post']>) {
      return parseResponse(client.v1['rule-groups'].$post(args, options))
    },
  })
}

export function usePostV1RuleGroups<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['rule-groups']['$post']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['rule-groups']['$post']>,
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
  const mutationDefaults = getPostV1RuleGroupsMutationOptions<TError, TOnMutateResult>(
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

export function getV1RuleGroupsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['rule-groups'][':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/rule-groups/:id', keyArgs] as const
}

export function getV1RuleGroupsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['rule-groups'][':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1RuleGroupsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['rule-groups'][':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1RuleGroupsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['rule-groups'][':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1RuleGroupsIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1RuleGroupsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RuleGroupsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['rule-groups'][':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1RuleGroupsIdMutationKey() {
  return ['v1', '/v1/rule-groups/:id', 'PUT'] as const
}

export function getPutV1RuleGroupsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['rule-groups'][':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1RuleGroupsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['rule-groups'][':id']['$put']>) {
      return parseResponse(client.v1['rule-groups'][':id'].$put(args, options))
    },
  })
}

export function usePutV1RuleGroupsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['rule-groups'][':id']['$put']>,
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
  const mutationDefaults = getPutV1RuleGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1RuleGroupsIdMutationKey() {
  return ['v1', '/v1/rule-groups/:id', 'DELETE'] as const
}

export function getDeleteV1RuleGroupsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1)['rule-groups'][':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RuleGroupsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['rule-groups'][':id']['$delete']>) {
      return parseResponse(client.v1['rule-groups'][':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1RuleGroupsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1)['rule-groups'][':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1)['rule-groups'][':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1RuleGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1RulesIdTestQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.rules)[':id']['test']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/rules/:id/test', keyArgs] as const
}

export function getV1RulesIdTestQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.rules)[':id']['test']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1RulesIdTestQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.rules[':id'].test.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1RulesIdTest<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.rules)[':id']['test']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.rules)[':id']['test']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.rules)[':id']['test']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.rules)[':id']['test']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1RulesIdTestQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.rules)[':id']['test']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1RulesIdTestQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RulesIdTestQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.rules[':id'].test.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1RulesIdTriggerMutationKey() {
  return ['v1', '/v1/rules/:id/trigger', 'POST'] as const
}

export function getPostV1RulesIdTriggerMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.rules)[':id']['trigger']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.rules)[':id']['trigger']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1RulesIdTriggerMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.rules)[':id']['trigger']['$post']>) {
      return parseResponse(client.v1.rules[':id'].trigger.$post(args, options))
    },
  })
}

export function usePostV1RulesIdTrigger<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.rules)[':id']['trigger']['$post']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.rules)[':id']['trigger']['$post']>,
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
  const mutationDefaults = getPostV1RulesIdTriggerMutationOptions<TError, TOnMutateResult>(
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

export function getV1RulesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.rules.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/rules', keyArgs] as const
}

export function getV1RulesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.rules.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1RulesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.rules.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Rules<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.rules.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.rules.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.rules.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.rules.$get>>>>
          >,
          ReturnType<typeof getV1RulesQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.rules.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1RulesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RulesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.rules.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1RulesMutationKey() {
  return ['v1', '/v1/rules', 'POST'] as const
}

export function getPostV1RulesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.rules.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.rules.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1RulesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.rules.$post>) {
      return parseResponse(client.v1.rules.$post(args, options))
    },
  })
}

export function usePostV1Rules<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.rules.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.rules.$post>,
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
  const mutationDefaults = getPostV1RulesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RulesIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.rules)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/rules/:id', keyArgs] as const
}

export function getV1RulesIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.rules)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1RulesIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.rules[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1RulesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.rules)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.rules)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.rules)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.rules)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getV1RulesIdQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.rules)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1RulesIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RulesIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.rules[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1RulesIdMutationKey() {
  return ['v1', '/v1/rules/:id', 'PUT'] as const
}

export function getPutV1RulesIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.rules)[':id']['$put']>>>>
    >,
    TError,
    InferRequestType<(typeof client.v1.rules)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1RulesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.rules)[':id']['$put']>) {
      return parseResponse(client.v1.rules[':id'].$put(args, options))
    },
  })
}

export function usePutV1RulesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.rules)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.rules)[':id']['$put']>,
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
  const mutationDefaults = getPutV1RulesIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1RulesIdMutationKey() {
  return ['v1', '/v1/rules/:id', 'DELETE'] as const
}

export function getDeleteV1RulesIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.rules)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.rules)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RulesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.rules)[':id']['$delete']>) {
      return parseResponse(client.v1.rules[':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1RulesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.rules)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.rules)[':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1RulesIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RulesValidateExpressionQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.rules)['validate-expression']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/rules/validate-expression', keyArgs] as const
}

export function getV1RulesValidateExpressionQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.rules)['validate-expression']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1RulesValidateExpressionQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.rules['validate-expression'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1RulesValidateExpression<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.rules)['validate-expression']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.rules)['validate-expression']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.rules)['validate-expression']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.rules)['validate-expression']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1RulesValidateExpressionQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.rules)['validate-expression']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1RulesValidateExpressionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RulesValidateExpressionQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.rules['validate-expression'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1SubscriptionsIdAttachmentsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.subscriptions)[':id']['attachments']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/subscriptions/:id/attachments', keyArgs] as const
}

export function getV1SubscriptionsIdAttachmentsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.subscriptions)[':id']['attachments']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1SubscriptionsIdAttachmentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.subscriptions[':id'].attachments.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1SubscriptionsIdAttachments<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['attachments']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.subscriptions)[':id']['attachments']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['attachments']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['attachments']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1SubscriptionsIdAttachmentsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['attachments']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsIdAttachmentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SubscriptionsIdAttachmentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.subscriptions[':id'].attachments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1SubscriptionsIdRulesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.subscriptions)[':id']['rules']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/subscriptions/:id/rules', keyArgs] as const
}

export function getV1SubscriptionsIdRulesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.subscriptions)[':id']['rules']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1SubscriptionsIdRulesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.subscriptions[':id'].rules.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1SubscriptionsIdRules<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['rules']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.subscriptions)[':id']['rules']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['rules']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['rules']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1SubscriptionsIdRulesQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['rules']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsIdRulesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SubscriptionsIdRulesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.subscriptions[':id'].rules.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1SubscriptionsIdTransactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.subscriptions)[':id']['transactions']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/subscriptions/:id/transactions', keyArgs] as const
}

export function getV1SubscriptionsIdTransactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.subscriptions)[':id']['transactions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1SubscriptionsIdTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.subscriptions[':id'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1SubscriptionsIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.subscriptions)[':id']['transactions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1SubscriptionsIdTransactionsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsIdTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SubscriptionsIdTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.subscriptions[':id'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1SubscriptionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.subscriptions.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/subscriptions', keyArgs] as const
}

export function getV1SubscriptionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.subscriptions.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1SubscriptionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.subscriptions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1Subscriptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.subscriptions.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.subscriptions.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.subscriptions.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.subscriptions.$get>>>
            >
          >,
          ReturnType<typeof getV1SubscriptionsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.subscriptions.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SubscriptionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.subscriptions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1SubscriptionsMutationKey() {
  return ['v1', '/v1/subscriptions', 'POST'] as const
}

export function getPostV1SubscriptionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.subscriptions.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.v1.subscriptions.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1SubscriptionsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.subscriptions.$post>) {
      return parseResponse(client.v1.subscriptions.$post(args, options))
    },
  })
}

export function usePostV1Subscriptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.subscriptions.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.v1.subscriptions.$post>,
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
  const mutationDefaults = getPostV1SubscriptionsMutationOptions<TError, TOnMutateResult>(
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

export function getV1SubscriptionsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.subscriptions)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/subscriptions/:id', keyArgs] as const
}

export function getV1SubscriptionsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.subscriptions)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1SubscriptionsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.subscriptions[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1SubscriptionsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.subscriptions)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1SubscriptionsIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SubscriptionsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.subscriptions[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1SubscriptionsIdMutationKey() {
  return ['v1', '/v1/subscriptions/:id', 'PUT'] as const
}

export function getPutV1SubscriptionsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.subscriptions)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1SubscriptionsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.subscriptions)[':id']['$put']>) {
      return parseResponse(client.v1.subscriptions[':id'].$put(args, options))
    },
  })
}

export function usePutV1SubscriptionsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.subscriptions)[':id']['$put']>,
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
  const mutationDefaults = getPutV1SubscriptionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1SubscriptionsIdMutationKey() {
  return ['v1', '/v1/subscriptions/:id', 'DELETE'] as const
}

export function getDeleteV1SubscriptionsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.subscriptions)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SubscriptionsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.subscriptions)[':id']['$delete']>) {
      return parseResponse(client.v1.subscriptions[':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1SubscriptionsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.subscriptions)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.subscriptions)[':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1SubscriptionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1TagsTagAttachmentsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.tags)[':tag']['attachments']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/tags/:tag/attachments', keyArgs] as const
}

export function getV1TagsTagAttachmentsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.tags)[':tag']['attachments']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TagsTagAttachmentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.tags[':tag'].attachments.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TagsTagAttachments<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.tags)[':tag']['attachments']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.tags)[':tag']['attachments']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.tags)[':tag']['attachments']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.tags)[':tag']['attachments']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1TagsTagAttachmentsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.tags)[':tag']['attachments']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TagsTagAttachmentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TagsTagAttachmentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.tags[':tag'].attachments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TagsTagTransactionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.tags)[':tag']['transactions']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/tags/:tag/transactions', keyArgs] as const
}

export function getV1TagsTagTransactionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.tags)[':tag']['transactions']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TagsTagTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.tags[':tag'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TagsTagTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.tags)[':tag']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.tags)[':tag']['transactions']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.tags)[':tag']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.tags)[':tag']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1TagsTagTransactionsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.tags)[':tag']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TagsTagTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TagsTagTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.tags[':tag'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TagsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.tags.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/tags', keyArgs] as const
}

export function getV1TagsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.tags.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TagsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.tags.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Tags<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.tags.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.tags.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.tags.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.tags.$get>>>>
          >,
          ReturnType<typeof getV1TagsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.tags.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1TagsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TagsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.tags.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1TagsMutationKey() {
  return ['v1', '/v1/tags', 'POST'] as const
}

export function getPostV1TagsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.tags.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.tags.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1TagsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.tags.$post>) {
      return parseResponse(client.v1.tags.$post(args, options))
    },
  })
}

export function usePostV1Tags<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.tags.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.tags.$post>,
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
  const mutationDefaults = getPostV1TagsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TagsTagQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.tags)[':tag']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/tags/:tag', keyArgs] as const
}

export function getV1TagsTagQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.tags)[':tag']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TagsTagQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.tags[':tag'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TagsTag<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.tags)[':tag']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.tags)[':tag']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.tags)[':tag']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.tags)[':tag']['$get']>>>
            >
          >,
          ReturnType<typeof getV1TagsTagQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.tags)[':tag']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1TagsTagQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TagsTagQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.tags[':tag'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1TagsTagMutationKey() {
  return ['v1', '/v1/tags/:tag', 'PUT'] as const
}

export function getPutV1TagsTagMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.tags)[':tag']['$put']>>>>
    >,
    TError,
    InferRequestType<(typeof client.v1.tags)[':tag']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1TagsTagMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.tags)[':tag']['$put']>) {
      return parseResponse(client.v1.tags[':tag'].$put(args, options))
    },
  })
}

export function usePutV1TagsTag<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.tags)[':tag']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.tags)[':tag']['$put']>,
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
  const mutationDefaults = getPutV1TagsTagMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TagsTagMutationKey() {
  return ['v1', '/v1/tags/:tag', 'DELETE'] as const
}

export function getDeleteV1TagsTagMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.tags)[':tag']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.tags)[':tag']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TagsTagMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.tags)[':tag']['$delete']>) {
      return parseResponse(client.v1.tags[':tag'].$delete(args, options))
    },
  })
}

export function useDeleteV1TagsTag<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.tags)[':tag']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.tags)[':tag']['$delete']>,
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
  const mutationDefaults = getDeleteV1TagsTagMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CurrenciesCodeAccountsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['accounts']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies/:code/accounts', keyArgs] as const
}

export function getV1CurrenciesCodeAccountsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['accounts']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesCodeAccountsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies[':code'].accounts.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CurrenciesCodeAccounts<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.currencies)[':code']['accounts']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['accounts']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['accounts']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['accounts']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CurrenciesCodeAccountsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.currencies)[':code']['accounts']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesCodeAccountsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesCodeAccountsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies[':code'].accounts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CurrenciesCodeAvailableBudgetsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['available-budgets']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies/:code/available-budgets', keyArgs] as const
}

export function getV1CurrenciesCodeAvailableBudgetsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['available-budgets']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesCodeAvailableBudgetsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies[':code']['available-budgets'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CurrenciesCodeAvailableBudgets<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.currencies)[':code']['available-budgets']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['available-budgets']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.currencies)[':code']['available-budgets']['$get']>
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
                  ReturnType<(typeof client.v1.currencies)[':code']['available-budgets']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1CurrenciesCodeAvailableBudgetsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.currencies)[':code']['available-budgets']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesCodeAvailableBudgetsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesCodeAvailableBudgetsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies[':code']['available-budgets'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CurrenciesCodeBillsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['bills']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies/:code/bills', keyArgs] as const
}

export function getV1CurrenciesCodeBillsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['bills']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesCodeBillsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies[':code'].bills.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CurrenciesCodeBills<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.currencies)[':code']['bills']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['bills']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['bills']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['bills']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CurrenciesCodeBillsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.currencies)[':code']['bills']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesCodeBillsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesCodeBillsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies[':code'].bills.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CurrenciesCodeBudgetLimitsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['budget-limits']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies/:code/budget-limits', keyArgs] as const
}

export function getV1CurrenciesCodeBudgetLimitsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['budget-limits']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesCodeBudgetLimitsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies[':code']['budget-limits'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CurrenciesCodeBudgetLimits<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.currencies)[':code']['budget-limits']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['budget-limits']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['budget-limits']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['budget-limits']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CurrenciesCodeBudgetLimitsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.currencies)[':code']['budget-limits']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesCodeBudgetLimitsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesCodeBudgetLimitsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies[':code']['budget-limits'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CurrenciesCodeRecurrencesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['recurrences']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies/:code/recurrences', keyArgs] as const
}

export function getV1CurrenciesCodeRecurrencesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['recurrences']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesCodeRecurrencesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies[':code'].recurrences.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CurrenciesCodeRecurrences<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.currencies)[':code']['recurrences']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['recurrences']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['recurrences']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['recurrences']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CurrenciesCodeRecurrencesQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.currencies)[':code']['recurrences']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesCodeRecurrencesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesCodeRecurrencesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies[':code'].recurrences.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CurrenciesCodeRulesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['rules']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies/:code/rules', keyArgs] as const
}

export function getV1CurrenciesCodeRulesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['rules']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesCodeRulesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies[':code'].rules.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CurrenciesCodeRules<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.currencies)[':code']['rules']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['rules']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['rules']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['rules']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CurrenciesCodeRulesQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.currencies)[':code']['rules']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesCodeRulesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesCodeRulesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies[':code'].rules.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CurrenciesCodeTransactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['transactions']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies/:code/transactions', keyArgs] as const
}

export function getV1CurrenciesCodeTransactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['transactions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesCodeTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies[':code'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CurrenciesCodeTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.currencies)[':code']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.currencies)[':code']['transactions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CurrenciesCodeTransactionsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.currencies)[':code']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesCodeTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesCodeTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies[':code'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CurrenciesCodeCerQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['cer']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies/:code/cer', keyArgs] as const
}

export function getV1CurrenciesCodeCerQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['cer']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesCodeCerQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies[':code'].cer.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CurrenciesCodeCer<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.currencies)[':code']['cer']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['cer']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['cer']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['cer']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CurrenciesCodeCerQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.currencies)[':code']['cer']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesCodeCerQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesCodeCerQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies[':code'].cer.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CurrenciesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.currencies.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies', keyArgs] as const
}

export function getV1CurrenciesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.currencies.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1Currencies<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.currencies.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.$get>>>>
          >,
          ReturnType<typeof getV1CurrenciesQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1CurrenciesMutationKey() {
  return ['v1', '/v1/currencies', 'POST'] as const
}

export function getPostV1CurrenciesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.v1.currencies.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1CurrenciesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.currencies.$post>) {
      return parseResponse(client.v1.currencies.$post(args, options))
    },
  })
}

export function usePostV1Currencies<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.currencies.$post>,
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
  const mutationDefaults = getPostV1CurrenciesMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1CurrenciesCodeEnableMutationKey() {
  return ['v1', '/v1/currencies/:code/enable', 'POST'] as const
}

export function getPostV1CurrenciesCodeEnableMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.currencies)[':code']['enable']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.currencies)[':code']['enable']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1CurrenciesCodeEnableMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.currencies)[':code']['enable']['$post']>,
    ) {
      return parseResponse(client.v1.currencies[':code'].enable.$post(args, options))
    },
  })
}

export function usePostV1CurrenciesCodeEnable<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.currencies)[':code']['enable']['$post']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.currencies)[':code']['enable']['$post']>,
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
  const mutationDefaults = getPostV1CurrenciesCodeEnableMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1CurrenciesCodeDisableMutationKey() {
  return ['v1', '/v1/currencies/:code/disable', 'POST'] as const
}

export function getPostV1CurrenciesCodeDisableMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.currencies)[':code']['disable']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.currencies)[':code']['disable']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1CurrenciesCodeDisableMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.currencies)[':code']['disable']['$post']>,
    ) {
      return parseResponse(client.v1.currencies[':code'].disable.$post(args, options))
    },
  })
}

export function usePostV1CurrenciesCodeDisable<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.currencies)[':code']['disable']['$post']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.currencies)[':code']['disable']['$post']>,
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
  const mutationDefaults = getPostV1CurrenciesCodeDisableMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1CurrenciesCodePrimaryMutationKey() {
  return ['v1', '/v1/currencies/:code/primary', 'POST'] as const
}

export function getPostV1CurrenciesCodePrimaryMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.currencies)[':code']['primary']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.currencies)[':code']['primary']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1CurrenciesCodePrimaryMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.currencies)[':code']['primary']['$post']>,
    ) {
      return parseResponse(client.v1.currencies[':code'].primary.$post(args, options))
    },
  })
}

export function usePostV1CurrenciesCodePrimary<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.currencies)[':code']['primary']['$post']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.currencies)[':code']['primary']['$post']>,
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
  const mutationDefaults = getPostV1CurrenciesCodePrimaryMutationOptions<TError, TOnMutateResult>(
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

export function getV1CurrenciesCodeQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies/:code', keyArgs] as const
}

export function getV1CurrenciesCodeQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesCodeQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies[':code'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CurrenciesCode<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.currencies)[':code']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.currencies)[':code']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CurrenciesCodeQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.currencies)[':code']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesCodeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesCodeQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies[':code'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1CurrenciesCodeMutationKey() {
  return ['v1', '/v1/currencies/:code', 'PUT'] as const
}

export function getPutV1CurrenciesCodeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.currencies)[':code']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.currencies)[':code']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1CurrenciesCodeMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.currencies)[':code']['$put']>) {
      return parseResponse(client.v1.currencies[':code'].$put(args, options))
    },
  })
}

export function usePutV1CurrenciesCode<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.currencies)[':code']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.currencies)[':code']['$put']>,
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
  const mutationDefaults = getPutV1CurrenciesCodeMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1CurrenciesCodeMutationKey() {
  return ['v1', '/v1/currencies/:code', 'DELETE'] as const
}

export function getDeleteV1CurrenciesCodeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.currencies)[':code']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.currencies)[':code']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CurrenciesCodeMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.currencies)[':code']['$delete']>) {
      return parseResponse(client.v1.currencies[':code'].$delete(args, options))
    },
  })
}

export function useDeleteV1CurrenciesCode<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.currencies)[':code']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.currencies)[':code']['$delete']>,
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
  const mutationDefaults = getDeleteV1CurrenciesCodeMutationOptions<TError, TOnMutateResult>(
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

export function getV1CurrenciesPrimaryQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.currencies.primary.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies/primary', keyArgs] as const
}

export function getV1CurrenciesPrimaryQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.currencies.primary.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesPrimaryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies.primary.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CurrenciesPrimary<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.primary.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.currencies.primary.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.primary.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.primary.$get>>>
            >
          >,
          ReturnType<typeof getV1CurrenciesPrimaryQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.primary.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesPrimaryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesPrimaryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies.primary.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CurrenciesDefaultQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.currencies.default.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/currencies/default', keyArgs] as const
}

export function getV1CurrenciesDefaultQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.currencies.default.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CurrenciesDefaultQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.currencies.default.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CurrenciesDefault<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.default.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.currencies.default.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.default.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.default.$get>>>
            >
          >,
          ReturnType<typeof getV1CurrenciesDefaultQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.currencies.default.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CurrenciesDefaultQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CurrenciesDefaultQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.currencies.default.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TransactionJournalsIdLinksQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['transaction-journals'][':id']['links']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/transaction-journals/:id/links', keyArgs] as const
}

export function getV1TransactionJournalsIdLinksQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['transaction-journals'][':id']['links']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TransactionJournalsIdLinksQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['transaction-journals'][':id'].links.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TransactionJournalsIdLinks<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['transaction-journals'][':id']['links']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['transaction-journals'][':id']['links']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1)['transaction-journals'][':id']['links']['$get']>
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
                  ReturnType<(typeof client.v1)['transaction-journals'][':id']['links']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1TransactionJournalsIdLinksQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['transaction-journals'][':id']['links']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TransactionJournalsIdLinksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionJournalsIdLinksQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['transaction-journals'][':id'].links.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TransactionJournalsIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['transaction-journals'][':id']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/transaction-journals/:id', keyArgs] as const
}

export function getV1TransactionJournalsIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['transaction-journals'][':id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TransactionJournalsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['transaction-journals'][':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TransactionJournalsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['transaction-journals'][':id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1)['transaction-journals'][':id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['transaction-journals'][':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['transaction-journals'][':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1TransactionJournalsIdQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['transaction-journals'][':id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TransactionJournalsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionJournalsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['transaction-journals'][':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteV1TransactionJournalsIdMutationKey() {
  return ['v1', '/v1/transaction-journals/:id', 'DELETE'] as const
}

export function getDeleteV1TransactionJournalsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1)['transaction-journals'][':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1)['transaction-journals'][':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TransactionJournalsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1)['transaction-journals'][':id']['$delete']>,
    ) {
      return parseResponse(client.v1['transaction-journals'][':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1TransactionJournalsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1)['transaction-journals'][':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1)['transaction-journals'][':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1TransactionJournalsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1TransactionsIdAttachmentsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.transactions)[':id']['attachments']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/transactions/:id/attachments', keyArgs] as const
}

export function getV1TransactionsIdAttachmentsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.transactions)[':id']['attachments']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TransactionsIdAttachmentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.transactions[':id'].attachments.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TransactionsIdAttachments<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.transactions)[':id']['attachments']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.transactions)[':id']['attachments']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.transactions)[':id']['attachments']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.transactions)[':id']['attachments']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1TransactionsIdAttachmentsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.transactions)[':id']['attachments']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TransactionsIdAttachmentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionsIdAttachmentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.transactions[':id'].attachments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TransactionsIdPiggyBankEventsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.transactions)[':id']['piggy-bank-events']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/transactions/:id/piggy-bank-events', keyArgs] as const
}

export function getV1TransactionsIdPiggyBankEventsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.transactions)[':id']['piggy-bank-events']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TransactionsIdPiggyBankEventsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.transactions[':id']['piggy-bank-events'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TransactionsIdPiggyBankEvents<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.transactions)[':id']['piggy-bank-events']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.transactions)[':id']['piggy-bank-events']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.transactions)[':id']['piggy-bank-events']['$get']>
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
                  ReturnType<(typeof client.v1.transactions)[':id']['piggy-bank-events']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1TransactionsIdPiggyBankEventsQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.transactions)[':id']['piggy-bank-events']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TransactionsIdPiggyBankEventsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionsIdPiggyBankEventsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.transactions[':id']['piggy-bank-events'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1TransactionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.transactions.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/transactions', keyArgs] as const
}

export function getV1TransactionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.transactions.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1Transactions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.transactions.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.transactions.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.transactions.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.transactions.$get>>>
            >
          >,
          ReturnType<typeof getV1TransactionsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.transactions.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1TransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1TransactionsMutationKey() {
  return ['v1', '/v1/transactions', 'POST'] as const
}

export function getPostV1TransactionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.transactions.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.v1.transactions.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1TransactionsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.transactions.$post>) {
      return parseResponse(client.v1.transactions.$post(args, options))
    },
  })
}

export function usePostV1Transactions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.transactions.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.v1.transactions.$post>,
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
  const mutationDefaults = getPostV1TransactionsMutationOptions<TError, TOnMutateResult>(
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

export function getV1TransactionsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.transactions)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/transactions/:id', keyArgs] as const
}

export function getV1TransactionsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.transactions)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1TransactionsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.transactions[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1TransactionsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.transactions)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.transactions)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.transactions)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.transactions)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1TransactionsIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.transactions)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1TransactionsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransactionsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.transactions[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1TransactionsIdMutationKey() {
  return ['v1', '/v1/transactions/:id', 'PUT'] as const
}

export function getPutV1TransactionsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.transactions)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.transactions)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1TransactionsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.transactions)[':id']['$put']>) {
      return parseResponse(client.v1.transactions[':id'].$put(args, options))
    },
  })
}

export function usePutV1TransactionsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.transactions)[':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.transactions)[':id']['$put']>,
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
  const mutationDefaults = getPutV1TransactionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1TransactionsIdMutationKey() {
  return ['v1', '/v1/transactions/:id', 'DELETE'] as const
}

export function getDeleteV1TransactionsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.transactions)[':id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.transactions)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TransactionsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.transactions)[':id']['$delete']>) {
      return parseResponse(client.v1.transactions[':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1TransactionsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.transactions)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.transactions)[':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1TransactionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1UserGroupsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['user-groups']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/user-groups', keyArgs] as const
}

export function getV1UserGroupsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['user-groups']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1UserGroupsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['user-groups'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1UserGroups<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['user-groups']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['user-groups']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['user-groups']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['user-groups']['$get']>>>
            >
          >,
          ReturnType<typeof getV1UserGroupsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['user-groups']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1UserGroupsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UserGroupsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['user-groups'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1UserGroupsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['user-groups'][':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/user-groups/:id', keyArgs] as const
}

export function getV1UserGroupsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['user-groups'][':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1UserGroupsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['user-groups'][':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1UserGroupsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['user-groups'][':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['user-groups'][':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['user-groups'][':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['user-groups'][':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1UserGroupsIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['user-groups'][':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1UserGroupsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UserGroupsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['user-groups'][':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1UserGroupsIdMutationKey() {
  return ['v1', '/v1/user-groups/:id', 'PUT'] as const
}

export function getPutV1UserGroupsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1)['user-groups'][':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1)['user-groups'][':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1UserGroupsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1)['user-groups'][':id']['$put']>) {
      return parseResponse(client.v1['user-groups'][':id'].$put(args, options))
    },
  })
}

export function usePutV1UserGroupsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['user-groups'][':id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1)['user-groups'][':id']['$put']>,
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
  const mutationDefaults = getPutV1UserGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1SearchAccountsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.search.accounts.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/search/accounts', keyArgs] as const
}

export function getV1SearchAccountsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.search.accounts.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1SearchAccountsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.search.accounts.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1SearchAccounts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.search.accounts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.search.accounts.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.search.accounts.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.search.accounts.$get>>>
            >
          >,
          ReturnType<typeof getV1SearchAccountsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.search.accounts.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1SearchAccountsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SearchAccountsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.search.accounts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1SearchTransactionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.search.transactions.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/search/transactions', keyArgs] as const
}

export function getV1SearchTransactionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.search.transactions.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1SearchTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.search.transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1SearchTransactions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.search.transactions.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.search.transactions.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.search.transactions.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.search.transactions.$get>>>
            >
          >,
          ReturnType<typeof getV1SearchTransactionsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.search.transactions.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1SearchTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SearchTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.search.transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1SearchTransactionsCountQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.search.transactions.count.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/search/transactions/count', keyArgs] as const
}

export function getV1SearchTransactionsCountQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.search.transactions.count.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1SearchTransactionsCountQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.search.transactions.count.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1SearchTransactionsCount<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v1.search.transactions.count.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.search.transactions.count.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.search.transactions.count.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.v1.search.transactions.count.$get>>
              >
            >
          >,
          ReturnType<typeof getV1SearchTransactionsCountQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.search.transactions.count.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1SearchTransactionsCountQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SearchTransactionsCountQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.search.transactions.count.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1SummaryBasicQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.summary.basic.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/summary/basic', keyArgs] as const
}

export function getV1SummaryBasicQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.summary.basic.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1SummaryBasicQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.summary.basic.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1SummaryBasic<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.summary.basic.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.summary.basic.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.summary.basic.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.summary.basic.$get>>>
            >
          >,
          ReturnType<typeof getV1SummaryBasicQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.summary.basic.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1SummaryBasicQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SummaryBasicQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.summary.basic.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AboutQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.about.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/about', keyArgs] as const
}

export function getV1AboutQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.about.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AboutQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.about.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1About<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.about.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.about.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.about.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.about.$get>>>>
          >,
          ReturnType<typeof getV1AboutQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.about.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1AboutQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AboutQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.about.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AboutUserQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.about.user.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/about/user', keyArgs] as const
}

export function getV1AboutUserQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.about.user.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AboutUserQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.about.user.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AboutUser<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.about.user.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.about.user.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.about.user.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.about.user.$get>>>>
          >,
          ReturnType<typeof getV1AboutUserQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.about.user.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1AboutUserQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AboutUserQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.about.user.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1ReleaseNotesVersionQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['release-notes'][':version']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/release-notes/:version', keyArgs] as const
}

export function getV1ReleaseNotesVersionQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['release-notes'][':version']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ReleaseNotesVersionQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1['release-notes'][':version'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ReleaseNotesVersion<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1)['release-notes'][':version']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1)['release-notes'][':version']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['release-notes'][':version']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1)['release-notes'][':version']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1ReleaseNotesVersionQueryKey>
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
          Awaited<ReturnType<(typeof client.v1)['release-notes'][':version']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ReleaseNotesVersionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ReleaseNotesVersionQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1['release-notes'][':version'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1BatchFinishMutationKey() {
  return ['v1', '/v1/batch/finish', 'POST'] as const
}

export function getPostV1BatchFinishMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batch.finish.$post>>>>
      >
    | undefined,
    TError,
    InferRequestType<typeof client.v1.batch.finish.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchFinishMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.batch.finish.$post>) {
      return parseResponse(client.v1.batch.finish.$post(args, options))
    },
  })
}

export function usePostV1BatchFinish<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<Awaited<ReturnType<typeof client.v1.batch.finish.$post>>>
              >
            >
          | undefined,
          TError,
          InferRequestType<typeof client.v1.batch.finish.$post>,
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
  const mutationDefaults = getPostV1BatchFinishMutationOptions<TError, TOnMutateResult>(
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

export function getV1ConfigurationQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.configuration.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/configuration', keyArgs] as const
}

export function getV1ConfigurationQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.configuration.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ConfigurationQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.configuration.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1Configuration<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.configuration.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.configuration.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.configuration.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.configuration.$get>>>
            >
          >,
          ReturnType<typeof getV1ConfigurationQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.configuration.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ConfigurationQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.configuration.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1ConfigurationNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.configuration)[':name']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/configuration/:name', keyArgs] as const
}

export function getV1ConfigurationNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.configuration)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1ConfigurationNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.configuration[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1ConfigurationName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.configuration)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.configuration)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.configuration)[':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.configuration)[':name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1ConfigurationNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.configuration)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ConfigurationNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.configuration[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1ConfigurationNameMutationKey() {
  return ['v1', '/v1/configuration/:name', 'PUT'] as const
}

export function getPutV1ConfigurationNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.configuration)[':name']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.configuration)[':name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1ConfigurationNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.configuration)[':name']['$put']>) {
      return parseResponse(client.v1.configuration[':name'].$put(args, options))
    },
  })
}

export function usePutV1ConfigurationName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.configuration)[':name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.configuration)[':name']['$put']>,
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
  const mutationDefaults = getPutV1ConfigurationNameMutationOptions<TError, TOnMutateResult>(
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

export function getV1CronCliTokenQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.cron)[':cliToken']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/cron/:cliToken', keyArgs] as const
}

export function getV1CronCliTokenQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.cron)[':cliToken']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1CronCliTokenQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.cron[':cliToken'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1CronCliToken<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.cron)[':cliToken']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.cron)[':cliToken']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.cron)[':cliToken']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.cron)[':cliToken']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1CronCliTokenQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.cron)[':cliToken']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1CronCliTokenQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CronCliTokenQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.cron[':cliToken'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1UsersQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.users.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/users', keyArgs] as const
}

export function getV1UsersQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.users.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1UsersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.users.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Users<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.users.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>
          >,
          ReturnType<typeof getV1UsersQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1UsersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.users.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1UsersMutationKey() {
  return ['v1', '/v1/users', 'POST'] as const
}

export function getPostV1UsersMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.users.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.users.$post>) {
      return parseResponse(client.v1.users.$post(args, options))
    },
  })
}

export function usePostV1Users<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.users.$post>,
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
  const mutationDefaults = getPostV1UsersMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.users)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/users/:id', keyArgs] as const
}

export function getV1UsersIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.users)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1UsersIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.users[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1UsersId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.users)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getV1UsersIdQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1UsersIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.users[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1UsersIdMutationKey() {
  return ['v1', '/v1/users/:id', 'PUT'] as const
}

export function getPutV1UsersIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':id']['$put']>>>>
    >,
    TError,
    InferRequestType<(typeof client.v1.users)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.users)[':id']['$put']>) {
      return parseResponse(client.v1.users[':id'].$put(args, options))
    },
  })
}

export function usePutV1UsersId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.users)[':id']['$put']>,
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
  const mutationDefaults = getPutV1UsersIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1UsersIdMutationKey() {
  return ['v1', '/v1/users/:id', 'DELETE'] as const
}

export function getDeleteV1UsersIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.users)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.users)[':id']['$delete']>) {
      return parseResponse(client.v1.users[':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1UsersId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.users)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.users)[':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1UsersIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PreferencesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.preferences.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/preferences', keyArgs] as const
}

export function getV1PreferencesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.preferences.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1PreferencesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.preferences.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1Preferences<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.preferences.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.preferences.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.preferences.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.preferences.$get>>>>
          >,
          ReturnType<typeof getV1PreferencesQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.preferences.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1PreferencesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PreferencesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.preferences.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1PreferencesMutationKey() {
  return ['v1', '/v1/preferences', 'POST'] as const
}

export function getPostV1PreferencesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.preferences.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.v1.preferences.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1PreferencesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.preferences.$post>) {
      return parseResponse(client.v1.preferences.$post(args, options))
    },
  })
}

export function usePostV1Preferences<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.preferences.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.v1.preferences.$post>,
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
  const mutationDefaults = getPostV1PreferencesMutationOptions<TError, TOnMutateResult>(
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

export function getV1PreferencesNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.preferences)[':name']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/preferences/:name', keyArgs] as const
}

export function getV1PreferencesNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.preferences)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1PreferencesNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.preferences[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1PreferencesName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.preferences)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.preferences)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.preferences)[':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.preferences)[':name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1PreferencesNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.preferences)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1PreferencesNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PreferencesNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.preferences[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1PreferencesNameMutationKey() {
  return ['v1', '/v1/preferences/:name', 'PUT'] as const
}

export function getPutV1PreferencesNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.preferences)[':name']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.preferences)[':name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1PreferencesNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.preferences)[':name']['$put']>) {
      return parseResponse(client.v1.preferences[':name'].$put(args, options))
    },
  })
}

export function usePutV1PreferencesName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.preferences)[':name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.preferences)[':name']['$put']>,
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
  const mutationDefaults = getPutV1PreferencesNameMutationOptions<TError, TOnMutateResult>(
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

export function getV1WebhooksIdMessagesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.webhooks)[':id']['messages']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/webhooks/:id/messages', keyArgs] as const
}

export function getV1WebhooksIdMessagesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.webhooks)[':id']['messages']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1WebhooksIdMessagesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.webhooks[':id'].messages.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1WebhooksIdMessages<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['messages']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.webhooks)[':id']['messages']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['messages']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['messages']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1WebhooksIdMessagesQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['messages']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1WebhooksIdMessagesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WebhooksIdMessagesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.webhooks[':id'].messages.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1WebhooksIdMessagesMessageIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/webhooks/:id/messages/:messageId', keyArgs] as const
}

export function getV1WebhooksIdMessagesMessageIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1WebhooksIdMessagesMessageIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.webhooks[':id'].messages[':messageId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1WebhooksIdMessagesMessageId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$get']>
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
                  ReturnType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1WebhooksIdMessagesMessageIdQueryKey>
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
          Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1WebhooksIdMessagesMessageIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WebhooksIdMessagesMessageIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.webhooks[':id'].messages[':messageId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteV1WebhooksIdMessagesMessageIdMutationKey() {
  return ['v1', '/v1/webhooks/:id/messages/:messageId', 'DELETE'] as const
}

export function getDeleteV1WebhooksIdMessagesMessageIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WebhooksIdMessagesMessageIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.webhooks)[':id']['messages'][':messageId']['$delete']
      >,
    ) {
      return parseResponse(client.v1.webhooks[':id'].messages[':messageId'].$delete(args, options))
    },
  })
}

export function useDeleteV1WebhooksIdMessagesMessageId<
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
                      (typeof client.v1.webhooks)[':id']['messages'][':messageId']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.webhooks)[':id']['messages'][':messageId']['$delete']>,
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
  const mutationDefaults = getDeleteV1WebhooksIdMessagesMessageIdMutationOptions<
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

export function getV1WebhooksIdMessagesMessageIdAttemptsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts']['$get']
    >
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/webhooks/:id/messages/:messageId/attempts', keyArgs] as const
}

export function getV1WebhooksIdMessagesMessageIdAttemptsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1WebhooksIdMessagesMessageIdAttemptsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.webhooks[':id'].messages[':messageId'].attempts.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1WebhooksIdMessagesMessageIdAttempts<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts']['$get']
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
                    (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts']['$get']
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
                    (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV1WebhooksIdMessagesMessageIdAttemptsQueryKey>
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
              (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1WebhooksIdMessagesMessageIdAttemptsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WebhooksIdMessagesMessageIdAttemptsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.webhooks[':id'].messages[':messageId'].attempts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$get']
    >
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/webhooks/:id/messages/:messageId/attempts/:attemptId', keyArgs] as const
}

export function getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.webhooks[':id'].messages[':messageId'].attempts[':attemptId'].$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useV1WebhooksIdMessagesMessageIdAttemptsAttemptId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$get']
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
                    (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$get']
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
                    (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdQueryKey>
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
              (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WebhooksIdMessagesMessageIdAttemptsAttemptIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.webhooks[':id'].messages[':messageId'].attempts[':attemptId'].$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteV1WebhooksIdMessagesMessageIdAttemptsAttemptIdMutationKey() {
  return ['v1', '/v1/webhooks/:id/messages/:messageId/attempts/:attemptId', 'DELETE'] as const
}

export function getDeleteV1WebhooksIdMessagesMessageIdAttemptsAttemptIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WebhooksIdMessagesMessageIdAttemptsAttemptIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$delete']
      >,
    ) {
      return parseResponse(
        client.v1.webhooks[':id'].messages[':messageId'].attempts[':attemptId'].$delete(
          args,
          options,
        ),
      )
    },
  })
}

export function useDeleteV1WebhooksIdMessagesMessageIdAttemptsAttemptId<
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
                      (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.v1.webhooks)[':id']['messages'][':messageId']['attempts'][':attemptId']['$delete']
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
  const mutationDefaults = getDeleteV1WebhooksIdMessagesMessageIdAttemptsAttemptIdMutationOptions<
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

export function getPostV1WebhooksIdSubmitMutationKey() {
  return ['v1', '/v1/webhooks/:id/submit', 'POST'] as const
}

export function getPostV1WebhooksIdSubmitMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['submit']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.webhooks)[':id']['submit']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1WebhooksIdSubmitMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.webhooks)[':id']['submit']['$post']>,
    ) {
      return parseResponse(client.v1.webhooks[':id'].submit.$post(args, options))
    },
  })
}

export function usePostV1WebhooksIdSubmit<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['submit']['$post']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.webhooks)[':id']['submit']['$post']>,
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
  const mutationDefaults = getPostV1WebhooksIdSubmitMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1WebhooksIdTriggerTransactionTransactionIdMutationKey() {
  return ['v1', '/v1/webhooks/:id/trigger-transaction/:transactionId', 'POST'] as const
}

export function getPostV1WebhooksIdTriggerTransactionTransactionIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.v1.webhooks)[':id']['trigger-transaction'][':transactionId']['$post']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.v1.webhooks)[':id']['trigger-transaction'][':transactionId']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostV1WebhooksIdTriggerTransactionTransactionIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.webhooks)[':id']['trigger-transaction'][':transactionId']['$post']
      >,
    ) {
      return parseResponse(
        client.v1.webhooks[':id']['trigger-transaction'][':transactionId'].$post(args, options),
      )
    },
  })
}

export function usePostV1WebhooksIdTriggerTransactionTransactionId<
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
                      (typeof client.v1.webhooks)[':id']['trigger-transaction'][':transactionId']['$post']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.v1.webhooks)[':id']['trigger-transaction'][':transactionId']['$post']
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
  const mutationDefaults = getPostV1WebhooksIdTriggerTransactionTransactionIdMutationOptions<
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

export function getV1WebhooksQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.webhooks.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/webhooks', keyArgs] as const
}

export function getV1WebhooksQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.webhooks.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1WebhooksQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.webhooks.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Webhooks<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.webhooks.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.webhooks.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.webhooks.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.webhooks.$get>>>>
          >,
          ReturnType<typeof getV1WebhooksQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.webhooks.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1WebhooksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WebhooksQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.webhooks.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1WebhooksMutationKey() {
  return ['v1', '/v1/webhooks', 'POST'] as const
}

export function getPostV1WebhooksMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.webhooks.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.webhooks.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1WebhooksMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.webhooks.$post>) {
      return parseResponse(client.v1.webhooks.$post(args, options))
    },
  })
}

export function usePostV1Webhooks<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.webhooks.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.webhooks.$post>,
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
  const mutationDefaults = getPostV1WebhooksMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WebhooksIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.webhooks)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['v1', '/v1/webhooks/:id', keyArgs] as const
}

export function getV1WebhooksIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.webhooks)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1WebhooksIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.webhooks[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1WebhooksId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.webhooks)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getV1WebhooksIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1WebhooksIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WebhooksIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.webhooks[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1WebhooksIdMutationKey() {
  return ['v1', '/v1/webhooks/:id', 'PUT'] as const
}

export function getPutV1WebhooksIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.webhooks)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1WebhooksIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.webhooks)[':id']['$put']>) {
      return parseResponse(client.v1.webhooks[':id'].$put(args, options))
    },
  })
}

export function usePutV1WebhooksId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.webhooks)[':id']['$put']>,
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
  const mutationDefaults = getPutV1WebhooksIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1WebhooksIdMutationKey() {
  return ['v1', '/v1/webhooks/:id', 'DELETE'] as const
}

export function getDeleteV1WebhooksIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.webhooks)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WebhooksIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.webhooks)[':id']['$delete']>) {
      return parseResponse(client.v1.webhooks[':id'].$delete(args, options))
    },
  })
}

export function useDeleteV1WebhooksId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.webhooks)[':id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.webhooks)[':id']['$delete']>,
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
  const mutationDefaults = getDeleteV1WebhooksIdMutationOptions<TError, TOnMutateResult>(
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
