import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function postDomesticVrpConsents(
  args: InferRequestType<(typeof client)['domestic-vrp-consents']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['domestic-vrp-consents'].$post(args, options))
}

export async function getDomesticVrpConsentsConsentId(
  args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['domestic-vrp-consents'][':ConsentId'].$get(args, options))
}

export async function putDomesticVrpConsentsConsentId(
  args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['domestic-vrp-consents'][':ConsentId'].$put(args, options))
}

export async function deleteDomesticVrpConsentsConsentId(
  args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['domestic-vrp-consents'][':ConsentId'].$delete(args, options))
}

export async function patchDomesticVrpConsentsConsentId(
  args: InferRequestType<(typeof client)['domestic-vrp-consents'][':ConsentId']['$patch']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['domestic-vrp-consents'][':ConsentId'].$patch(args, options))
}

export async function postDomesticVrpConsentsConsentIdFundsConfirmation(
  args: InferRequestType<
    (typeof client)['domestic-vrp-consents'][':ConsentId']['funds-confirmation']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['domestic-vrp-consents'][':ConsentId']['funds-confirmation'].$post(args, options),
  )
}

export async function postDomesticVrps(
  args: InferRequestType<(typeof client)['domestic-vrps']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['domestic-vrps'].$post(args, options))
}

export async function getDomesticVrpsDomesticVRPId(
  args: InferRequestType<(typeof client)['domestic-vrps'][':DomesticVRPId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['domestic-vrps'][':DomesticVRPId'].$get(args, options))
}

export async function getDomesticVrpsDomesticVRPIdPaymentDetails(
  args: InferRequestType<
    (typeof client)['domestic-vrps'][':DomesticVRPId']['payment-details']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['domestic-vrps'][':DomesticVRPId']['payment-details'].$get(args, options),
  )
}
