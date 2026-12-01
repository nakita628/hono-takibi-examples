import { useQuery } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  DefaultError,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getServiceInfoKey() {
  return ['service-info'] as const
}

export function getToolClassesKey() {
  return ['toolClasses'] as const
}

export function getToolsKey() {
  return ['tools'] as const
}

export function getServiceInfoQueryKey() {
  return ['service-info', '/service-info'] as const
}

export function getServiceInfoQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getServiceInfoQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['service-info'].$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useServiceInfo<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client)['service-info']['$get']>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client)['service-info']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client)['service-info']['$get']>>>
            >
          >,
          ReturnType<typeof getServiceInfoQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client)['service-info']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getServiceInfoQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getServiceInfoQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client['service-info'].$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getToolsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.tools)[':id']['$get']>>,
) {
  return ['tools', '/tools/:id', toValue(args)] as const
}

export function getToolsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.tools)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getToolsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.tools[':id'].$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useToolsId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.tools)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getToolsIdQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getToolsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.tools[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.tools)[':id']['versions']['$get']>>,
) {
  return ['tools', '/tools/:id/versions', toValue(args)] as const
}

export function getToolsIdVersionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.tools)[':id']['versions']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getToolsIdVersionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.tools[':id'].versions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useToolsIdVersions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['versions']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.tools)[':id']['versions']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.tools)[':id']['versions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.tools)[':id']['versions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getToolsIdVersionsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['versions']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdVersionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.tools[':id'].versions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>
  >,
) {
  return ['tools', '/tools/:id/versions/:version_id', toValue(args)] as const
}

export function getToolsIdVersionsVersionIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getToolsIdVersionsVersionIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useToolsIdVersionsVersionId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getToolsIdVersionsVersionIdQueryKey>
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
          Awaited<ReturnType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdVersionsVersionIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.tools[':id'].versions[':version_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getToolsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.tools.$get>>,
) {
  return ['tools', '/tools', toValue(args)] as const
}

export function getToolsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.tools.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getToolsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.tools.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useTools<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.tools.$get>>>>>,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.tools.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.tools.$get>>>>>,
          TError,
          TData,
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.tools.$get>>>>>,
          ReturnType<typeof getToolsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.tools.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getToolsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.tools.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdTypeDescriptorQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor']['$get']
    >
  >,
) {
  return ['tools', '/tools/:id/versions/:version_id/:type/descriptor', toValue(args)] as const
}

export function getToolsIdVersionsVersionIdTypeDescriptorQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getToolsIdVersionsVersionIdTypeDescriptorQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'][':type'].descriptor.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useToolsIdVersionsVersionIdTypeDescriptor<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor']['$get']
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
                    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor']['$get']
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
                    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorQueryKey>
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
              (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdVersionsVersionIdTypeDescriptorQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.tools[':id'].versions[':version_id'][':type'].descriptor.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor'][':relative_path']['$get']
    >
  >,
) {
  return [
    'tools',
    '/tools/:id/versions/:version_id/:type/descriptor/:relative_path',
    toValue(args),
  ] as const
}

export function getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor'][':relative_path']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'][':type'].descriptor[':relative_path'].$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useToolsIdVersionsVersionIdTypeDescriptorRelativePath<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor'][':relative_path']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor'][':relative_path']['$get']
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
                    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor'][':relative_path']['$get']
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
                    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor'][':relative_path']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey>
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
              (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor'][':relative_path']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.tools[':id'].versions[':version_id'][':type'].descriptor[':relative_path'].$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdTypeTestsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['tests']['$get']
    >
  >,
) {
  return ['tools', '/tools/:id/versions/:version_id/:type/tests', toValue(args)] as const
}

export function getToolsIdVersionsVersionIdTypeTestsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['tests']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getToolsIdVersionsVersionIdTypeTestsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'][':type'].tests.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useToolsIdVersionsVersionIdTypeTests<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.tools)[':id']['versions'][':version_id'][':type']['tests']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['tests']['$get']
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
                    (typeof client.tools)[':id']['versions'][':version_id'][':type']['tests']['$get']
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
                    (typeof client.tools)[':id']['versions'][':version_id'][':type']['tests']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getToolsIdVersionsVersionIdTypeTestsQueryKey>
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
              (typeof client.tools)[':id']['versions'][':version_id'][':type']['tests']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdTypeTestsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdVersionsVersionIdTypeTestsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.tools[':id'].versions[':version_id'][':type'].tests.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdTypeFilesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['files']['$get']
    >
  >,
) {
  return ['tools', '/tools/:id/versions/:version_id/:type/files', toValue(args)] as const
}

export function getToolsIdVersionsVersionIdTypeFilesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['files']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getToolsIdVersionsVersionIdTypeFilesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'][':type'].files.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useToolsIdVersionsVersionIdTypeFiles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.tools)[':id']['versions'][':version_id'][':type']['files']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id'][':type']['files']['$get']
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
                    (typeof client.tools)[':id']['versions'][':version_id'][':type']['files']['$get']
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
                    (typeof client.tools)[':id']['versions'][':version_id'][':type']['files']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getToolsIdVersionsVersionIdTypeFilesQueryKey>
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
              (typeof client.tools)[':id']['versions'][':version_id'][':type']['files']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdTypeFilesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdVersionsVersionIdTypeFilesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.tools[':id'].versions[':version_id'][':type'].files.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdContainerfileQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id']['containerfile']['$get']
    >
  >,
) {
  return ['tools', '/tools/:id/versions/:version_id/containerfile', toValue(args)] as const
}

export function getToolsIdVersionsVersionIdContainerfileQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id']['containerfile']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getToolsIdVersionsVersionIdContainerfileQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'].containerfile.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useToolsIdVersionsVersionIdContainerfile<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.tools)[':id']['versions'][':version_id']['containerfile']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.tools)[':id']['versions'][':version_id']['containerfile']['$get']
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
                    (typeof client.tools)[':id']['versions'][':version_id']['containerfile']['$get']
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
                    (typeof client.tools)[':id']['versions'][':version_id']['containerfile']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getToolsIdVersionsVersionIdContainerfileQueryKey>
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
              (typeof client.tools)[':id']['versions'][':version_id']['containerfile']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdContainerfileQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getToolsIdVersionsVersionIdContainerfileQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.tools[':id'].versions[':version_id'].containerfile.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getToolClassesQueryKey() {
  return ['toolClasses', '/toolClasses'] as const
}

export function getToolClassesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getToolClassesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.toolClasses.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useToolClasses<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.toolClasses.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.toolClasses.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.toolClasses.$get>>>>
          >,
          ReturnType<typeof getToolClassesQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.toolClasses.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getToolClassesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getToolClassesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.toolClasses.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}
