import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getServiceInfo(options?: ClientRequestOptions) {
  return await parseResponse(client['service-info'].$get(undefined, options))
}

export async function getToolsId(
  args: InferRequestType<(typeof client.tools)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.tools[':id'].$get(args, options))
}

export async function getToolsIdVersions(
  args: InferRequestType<(typeof client.tools)[':id']['versions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.tools[':id'].versions.$get(args, options))
}

export async function getToolsIdVersionsVersionId(
  args: InferRequestType<(typeof client.tools)[':id']['versions'][':version_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.tools[':id'].versions[':version_id'].$get(args, options))
}

export async function getTools(
  args: InferRequestType<typeof client.tools.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.tools.$get(args, options))
}

export async function getToolsIdVersionsVersionIdTypeDescriptor(
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.tools[':id'].versions[':version_id'][':type'].descriptor.$get(args, options),
  )
}

export async function getToolsIdVersionsVersionIdTypeDescriptorRelativePath(
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['descriptor'][':relative_path']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.tools[':id'].versions[':version_id'][':type'].descriptor[':relative_path'].$get(
      args,
      options,
    ),
  )
}

export async function getToolsIdVersionsVersionIdTypeTests(
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['tests']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.tools[':id'].versions[':version_id'][':type'].tests.$get(args, options),
  )
}

export async function getToolsIdVersionsVersionIdTypeFiles(
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id'][':type']['files']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.tools[':id'].versions[':version_id'][':type'].files.$get(args, options),
  )
}

export async function getToolsIdVersionsVersionIdContainerfile(
  args: InferRequestType<
    (typeof client.tools)[':id']['versions'][':version_id']['containerfile']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.tools[':id'].versions[':version_id'].containerfile.$get(args, options),
  )
}

export async function getToolClasses(options?: ClientRequestOptions) {
  return await parseResponse(client.toolClasses.$get(undefined, options))
}
