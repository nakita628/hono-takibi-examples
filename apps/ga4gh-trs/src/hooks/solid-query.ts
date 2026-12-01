import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, DefaultError, QueryClient } from '@tanstack/solid-query'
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

export function getToolsIdQueryKey(args: InferRequestType<(typeof client.tools)[':id']['$get']>) {
  return ['tools', '/tools/:id', args] as const
}

export function getToolsIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<(typeof client.tools)[':id']['$get']>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getToolsIdQueryKey>
  >({
    queryKey: getToolsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.tools[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createToolsId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.tools)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getToolsIdQueryKey>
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
    return { ...getToolsIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getToolsIdVersionsQueryKey(
  args: InferRequestType<(typeof client.tools)[':id']['versions']['$get']>,
) {
  return ['tools', '/tools/:id/versions', args] as const
}

export function getToolsIdVersionsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['versions']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.tools)[':id']['versions']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['versions']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsQueryKey>
  >({
    queryKey: getToolsIdVersionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.tools[':id'].versions.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createToolsIdVersions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.tools)[':id']['versions']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.tools)[':id']['versions']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.tools)[':id']['versions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getToolsIdVersionsQueryKey>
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
    return { ...getToolsIdVersionsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getToolsIdVersionsVersionIdQueryKey(
  args: InferRequestType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>,
) {
  return ['tools', '/tools/:id/versions/:version_id', args] as const
}

export function getToolsIdVersionsVersionIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getToolsIdVersionsVersionIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createToolsIdVersionsVersionId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getToolsIdVersionsVersionIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getToolsQueryKey(args: InferRequestType<typeof client.tools.$get>) {
  return ['tools', '/tools', args] as const
}

export function getToolsQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.tools.$get>>>>>,
  TError = DefaultError,
>(args: InferRequestType<typeof client.tools.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.tools.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getToolsQueryKey>
  >({
    queryKey: getToolsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.tools.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createTools<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.tools.$get>>>>>,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.tools.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.tools.$get>>>>>,
          TError,
          TData,
          ReturnType<typeof getToolsQueryKey>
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
    return { ...getToolsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getToolsIdVersionsVersionIdTypeDescriptorQueryKey(
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor']['$get']
  >,
) {
  return ['tools', '/tools/:id/versions/:version_id/:type/descriptor', args] as const
}

export function getToolsIdVersionsVersionIdTypeDescriptorQueryOptions<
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
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getToolsIdVersionsVersionIdTypeDescriptorQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'][':type'].descriptor.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createToolsIdVersionsVersionIdTypeDescriptor<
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
  args: () => InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor']['$get']
  >,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getToolsIdVersionsVersionIdTypeDescriptorQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey(
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor'][':relative_path']['$get']
  >,
) {
  return ['tools', '/tools/:id/versions/:version_id/:type/descriptor/:relative_path', args] as const
}

export function getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryOptions<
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
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor'][':relative_path']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'][':type'].descriptor[':relative_path'].$get(
          args,
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  })
}

export function createToolsIdVersionsVersionIdTypeDescriptorRelativePath<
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
  args: () => InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor'][':relative_path']['$get']
  >,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getToolsIdVersionsVersionIdTypeTestsQueryKey(
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['tests']['$get']
  >,
) {
  return ['tools', '/tools/:id/versions/:version_id/:type/tests', args] as const
}

export function getToolsIdVersionsVersionIdTypeTestsQueryOptions<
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
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['tests']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getToolsIdVersionsVersionIdTypeTestsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'][':type'].tests.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createToolsIdVersionsVersionIdTypeTests<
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
  args: () => InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['tests']['$get']
  >,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getToolsIdVersionsVersionIdTypeTestsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getToolsIdVersionsVersionIdTypeFilesQueryKey(
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['files']['$get']
  >,
) {
  return ['tools', '/tools/:id/versions/:version_id/:type/files', args] as const
}

export function getToolsIdVersionsVersionIdTypeFilesQueryOptions<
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
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['files']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getToolsIdVersionsVersionIdTypeFilesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'][':type'].files.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createToolsIdVersionsVersionIdTypeFiles<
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
  args: () => InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['files']['$get']
  >,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getToolsIdVersionsVersionIdTypeFilesQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getToolsIdVersionsVersionIdContainerfileQueryKey(
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id']['containerfile']['$get']
  >,
) {
  return ['tools', '/tools/:id/versions/:version_id/containerfile', args] as const
}

export function getToolsIdVersionsVersionIdContainerfileQueryOptions<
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
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id']['containerfile']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getToolsIdVersionsVersionIdContainerfileQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.tools[':id'].versions[':version_id'].containerfile.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createToolsIdVersionsVersionIdContainerfile<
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
  args: () => InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id']['containerfile']['$get']
  >,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getToolsIdVersionsVersionIdContainerfileQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getToolClassesQueryKey() {
  return ['toolClasses', '/toolClasses'] as const
}

export function getToolClassesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.toolClasses.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.toolClasses.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getToolClassesQueryKey>
  >({
    queryKey: getToolClassesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.toolClasses.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createToolClasses<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.toolClasses.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.toolClasses.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getToolClassesQueryKey>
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
    return { ...getToolClassesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
