import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getServiceInfo(options?: ClientRequestOptions) {
  return await parseResponse(client['service-info'].$get(undefined, options))
}

export async function getTasks(
  args: InferRequestType<typeof client.tasks.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.tasks.$get(args, options))
}

export async function postTasks(
  args: InferRequestType<typeof client.tasks.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.tasks.$post(args, options))
}

export async function getTasksId(
  args: InferRequestType<(typeof client.tasks)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.tasks[':id'].$get(args, options))
}

export async function postTasksIdCancel(
  args: InferRequestType<(typeof client.tasks)[':id:cancel']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.tasks[':id:cancel'].$post(args, options))
}
