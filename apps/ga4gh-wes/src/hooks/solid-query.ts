import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  DefaultError,
  QueryClient,
} from '@tanstack/solid-query'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getRunsKey() {
  return ['runs'] as const
}

export function getServiceInfoKey() {
  return ['service-info'] as const
}

export function getServiceInfoQueryKey() {
  return ['service-info', '/service-info'] as const
}

export function getServiceInfoQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client)['service-info']['$get']>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client)['service-info']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getServiceInfoQueryKey>
  >({
    queryKey: getServiceInfoQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client['service-info'].$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createServiceInfo<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client)['service-info']['$get']>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client)['service-info']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getServiceInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServiceInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRunsQueryKey(args: InferRequestType<typeof client.runs.$get>) {
  return ['runs', '/runs', args] as const
}

export function getRunsQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.runs.$get>>>>>,
  TError = DefaultError,
>(args: InferRequestType<typeof client.runs.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.runs.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getRunsQueryKey>
  >({
    queryKey: getRunsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.runs.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createRuns<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.runs.$get>>>>>,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.runs.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.runs.$get>>>>>,
          TError,
          TData,
          ReturnType<typeof getRunsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRunsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRunsMutationKey() {
  return ['runs', '/runs', 'POST'] as const
}

export function getPostRunsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.runs.$post>>>>>,
    TError,
    InferRequestType<typeof client.runs.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostRunsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.runs.$post>) {
      return parseResponse(client.runs.$post(args, options))
    },
  })
}

export function createPostRuns<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.runs.$post>>>>>,
          TError,
          InferRequestType<typeof client.runs.$post>,
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostRunsMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRunsRunIdQueryKey(
  args: InferRequestType<(typeof client.runs)[':run_id']['$get']>,
) {
  return ['runs', '/runs/:run_id', args] as const
}

export function getRunsRunIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.runs)[':run_id']['$get']>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<(typeof client.runs)[':run_id']['$get']>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.runs)[':run_id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getRunsRunIdQueryKey>
  >({
    queryKey: getRunsRunIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.runs[':run_id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createRunsRunId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.runs)[':run_id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.runs)[':run_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.runs)[':run_id']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getRunsRunIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRunsRunIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getRunsRunIdStatusQueryKey(
  args: InferRequestType<(typeof client.runs)[':run_id']['status']['$get']>,
) {
  return ['runs', '/runs/:run_id/status', args] as const
}

export function getRunsRunIdStatusQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.runs)[':run_id']['status']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.runs)[':run_id']['status']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.runs)[':run_id']['status']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRunsRunIdStatusQueryKey>
  >({
    queryKey: getRunsRunIdStatusQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.runs[':run_id'].status.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createRunsRunIdStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.runs)[':run_id']['status']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.runs)[':run_id']['status']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.runs)[':run_id']['status']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getRunsRunIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRunsRunIdStatusQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getRunsRunIdTasksQueryKey(
  args: InferRequestType<(typeof client.runs)[':run_id']['tasks']['$get']>,
) {
  return ['runs', '/runs/:run_id/tasks', args] as const
}

export function getRunsRunIdTasksQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.runs)[':run_id']['tasks']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.runs)[':run_id']['tasks']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.runs)[':run_id']['tasks']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRunsRunIdTasksQueryKey>
  >({
    queryKey: getRunsRunIdTasksQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.runs[':run_id'].tasks.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createRunsRunIdTasks<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.runs)[':run_id']['tasks']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.runs)[':run_id']['tasks']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.runs)[':run_id']['tasks']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getRunsRunIdTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRunsRunIdTasksQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getRunsRunIdTasksTaskIdQueryKey(
  args: InferRequestType<(typeof client.runs)[':run_id']['tasks'][':task_id']['$get']>,
) {
  return ['runs', '/runs/:run_id/tasks/:task_id', args] as const
}

export function getRunsRunIdTasksTaskIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.runs)[':run_id']['tasks'][':task_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.runs)[':run_id']['tasks'][':task_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.runs)[':run_id']['tasks'][':task_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRunsRunIdTasksTaskIdQueryKey>
  >({
    queryKey: getRunsRunIdTasksTaskIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.runs[':run_id'].tasks[':task_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createRunsRunIdTasksTaskId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.runs)[':run_id']['tasks'][':task_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.runs)[':run_id']['tasks'][':task_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.runs)[':run_id']['tasks'][':task_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getRunsRunIdTasksTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRunsRunIdTasksTaskIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRunsRunIdCancelMutationKey() {
  return ['runs', '/runs/:run_id/cancel', 'POST'] as const
}

export function getPostRunsRunIdCancelMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.runs)[':run_id']['cancel']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.runs)[':run_id']['cancel']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostRunsRunIdCancelMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.runs)[':run_id']['cancel']['$post']>) {
      return parseResponse(client.runs[':run_id'].cancel.$post(args, options))
    },
  })
}

export function createPostRunsRunIdCancel<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.runs)[':run_id']['cancel']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.runs)[':run_id']['cancel']['$post']>,
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostRunsRunIdCancelMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
