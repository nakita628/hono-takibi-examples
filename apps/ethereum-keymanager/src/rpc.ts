import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getEthV1Keystores(options?: ClientRequestOptions) {
  return await parseResponse(client.eth.v1.keystores.$get(undefined, options))
}

export async function postEthV1Keystores(
  args: InferRequestType<typeof client.eth.v1.keystores.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.keystores.$post(args, options))
}

export async function deleteEthV1Keystores(
  args: InferRequestType<typeof client.eth.v1.keystores.$delete>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.keystores.$delete(args, options))
}

export async function getEthV1Remotekeys(options?: ClientRequestOptions) {
  return await parseResponse(client.eth.v1.remotekeys.$get(undefined, options))
}

export async function postEthV1Remotekeys(
  args: InferRequestType<typeof client.eth.v1.remotekeys.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.remotekeys.$post(args, options))
}

export async function deleteEthV1Remotekeys(
  args: InferRequestType<typeof client.eth.v1.remotekeys.$delete>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.remotekeys.$delete(args, options))
}

export async function getEthV1ValidatorPubkeyBuilderConfig(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].builder_config.$get(args, options))
}

export async function postEthV1ValidatorPubkeyBuilderConfig(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].builder_config.$post(args, options))
}

export async function deleteEthV1ValidatorPubkeyBuilderConfig(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.eth.v1.validator[':pubkey'].builder_config.$delete(args, options),
  )
}

export async function getEthV1ValidatorPubkeyFeerecipient(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].feerecipient.$get(args, options))
}

export async function postEthV1ValidatorPubkeyFeerecipient(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].feerecipient.$post(args, options))
}

export async function deleteEthV1ValidatorPubkeyFeerecipient(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].feerecipient.$delete(args, options))
}

export async function getEthV1ValidatorPubkeyGasLimit(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].gas_limit.$get(args, options))
}

export async function postEthV1ValidatorPubkeyGasLimit(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].gas_limit.$post(args, options))
}

export async function deleteEthV1ValidatorPubkeyGasLimit(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].gas_limit.$delete(args, options))
}

export async function getEthV1ValidatorPubkeyGraffiti(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].graffiti.$get(args, options))
}

export async function postEthV1ValidatorPubkeyGraffiti(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].graffiti.$post(args, options))
}

export async function deleteEthV1ValidatorPubkeyGraffiti(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].graffiti.$delete(args, options))
}

export async function postEthV1ValidatorPubkeyVoluntaryExit(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['voluntary_exit']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.eth.v1.validator[':pubkey'].voluntary_exit.$post(args, options))
}
