import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getServiceInfo(options?: ClientRequestOptions) {
  return await parseResponse(client['service-info'].$get(undefined, options))
}

export async function getRuns(
  args: InferRequestType<typeof client.runs.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.runs.$get(args, options))
}

export async function postRuns(
  args: InferRequestType<typeof client.runs.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.runs.$post(args, options))
}

export async function getRunsRunId(
  args: InferRequestType<(typeof client.runs)[':run_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.runs[':run_id'].$get(args, options))
}

export async function getRunsRunIdStatus(
  args: InferRequestType<(typeof client.runs)[':run_id']['status']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.runs[':run_id'].status.$get(args, options))
}

export async function getRunsRunIdTasks(
  args: InferRequestType<(typeof client.runs)[':run_id']['tasks']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.runs[':run_id'].tasks.$get(args, options))
}

export async function getRunsRunIdTasksTaskId(
  args: InferRequestType<(typeof client.runs)[':run_id']['tasks'][':task_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.runs[':run_id'].tasks[':task_id'].$get(args, options))
}

export async function postRunsRunIdCancel(
  args: InferRequestType<(typeof client.runs)[':run_id']['cancel']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.runs[':run_id'].cancel.$post(args, options))
}
