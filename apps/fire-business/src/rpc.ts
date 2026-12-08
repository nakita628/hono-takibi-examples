import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function postV1AppsAccesstokens(
  args: InferRequestType<typeof client.v1.apps.accesstokens.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.apps.accesstokens.$post(args, options))
}

export async function getV1Accounts(options?: ClientRequestOptions) {
  return await parseResponse(client.v1.accounts.$get(undefined, options))
}

export async function postV1Accounts(
  args: InferRequestType<typeof client.v1.accounts.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.accounts.$post(args, options))
}

export async function getV2Accounts(options?: ClientRequestOptions) {
  return await parseResponse(client.v2.accounts.$get(undefined, options))
}

export async function getV2AccountsIcan(
  args: InferRequestType<(typeof client.v2.accounts)[':ican']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v2.accounts[':ican'].$get(args, options))
}

export async function putV2AccountsIcan(
  args: InferRequestType<(typeof client.v2.accounts)[':ican']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v2.accounts[':ican'].$put(args, options))
}

export async function putV2AccountsIcanInternationaldetails(
  args: InferRequestType<(typeof client.v2.accounts)[':ican']['internationaldetails']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v2.accounts[':ican'].internationaldetails.$put(args, options))
}

export async function getV2Activities(options?: ClientRequestOptions) {
  return await parseResponse(client.v2.activities.$get(undefined, options))
}

export async function getV1AccountsIcan(
  args: InferRequestType<(typeof client.v1.accounts)[':ican']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.accounts[':ican'].$get(args, options))
}

export async function getV3AccountsIcanTransactions(
  args: InferRequestType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v3.accounts[':ican'].transactions.$get(args, options))
}

export async function getV1Cards(options?: ClientRequestOptions) {
  return await parseResponse(client.v1.cards.$get(undefined, options))
}

export async function postV1Cards(
  args: InferRequestType<typeof client.v1.cards.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.cards.$post(args, options))
}

export async function getV1MeCardsCardIdTransactions(
  args: InferRequestType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.me.cards[':cardId'].transactions.$get(args, options))
}

export async function postV1MeCardsCardIdBlock(
  args: InferRequestType<(typeof client.v1.me.cards)[':cardId']['block']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.me.cards[':cardId'].block.$post(args, options))
}

export async function postV1MeCardsCardIdUnblock(
  args: InferRequestType<(typeof client.v1.me.cards)[':cardId']['unblock']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.me.cards[':cardId'].unblock.$post(args, options))
}

export async function postV1Paymentrequests(
  args: InferRequestType<typeof client.v1.paymentrequests.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.paymentrequests.$post(args, options))
}

export async function getV1PaymentrequestsPaymentRequestCode(
  args: InferRequestType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.paymentrequests[':paymentRequestCode'].$get(args, options))
}

export async function getV2PaymentrequestsPaymentRequestCodePayments(
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v2.paymentrequests[':paymentRequestCode'].payments.$get(args, options),
  )
}

export async function getV2PaymentrequestsPaymentRequestCodeReports(
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v2.paymentrequests[':paymentRequestCode'].reports.$get(args, options),
  )
}

export async function getV2PaymentrequestsSent(options?: ClientRequestOptions) {
  return await parseResponse(client.v2.paymentrequests.sent.$get(undefined, options))
}

export async function getV2PaymentrequestsPaymentRequestCodePublic(
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v2.paymentrequests[':paymentRequestCode'].public.$get(args, options),
  )
}

export async function getV2FxRate(
  args: InferRequestType<typeof client.v2.fx.rate.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v2.fx.rate.$get(args, options))
}

export async function getV2Limits(options?: ClientRequestOptions) {
  return await parseResponse(client.v2.limits.$get(undefined, options))
}

export async function getV2WebhooksWebhookIdEventsEventTest(
  args: InferRequestType<
    (typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v2.webhooks[':webhookId'].events[':event'].test.$get(args, options),
  )
}

export async function getV2Webhooks(options?: ClientRequestOptions) {
  return await parseResponse(client.v2.webhooks.$get(undefined, options))
}

export async function getV2BatchesBatchUuidNewpayees(
  args: InferRequestType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v2.batches[':batchUuid'].newpayees.$get(args, options))
}

export async function getV2PaymentsPaymentUuid(
  args: InferRequestType<(typeof client.v2.payments)[':paymentUuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v2.payments[':paymentUuid'].$get(args, options))
}

export async function getV1Aspsps(
  args: InferRequestType<typeof client.v1.aspsps.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.aspsps.$get(args, options))
}

export async function getV1Users(options?: ClientRequestOptions) {
  return await parseResponse(client.v1.users.$get(undefined, options))
}

export async function getV1UsersUserId(
  args: InferRequestType<(typeof client.v1.users)[':userId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.users[':userId'].$get(args, options))
}

export async function getV1Apps(options?: ClientRequestOptions) {
  return await parseResponse(client.v1.apps.$get(undefined, options))
}

export async function postV1Apps(
  args: InferRequestType<typeof client.v1.apps.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.apps.$post(args, options))
}

export async function getV1AppsApplicationIdPermissions(
  args: InferRequestType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.apps[':applicationId'].permissions.$get(args, options))
}

export async function getV1AppsPermissions(options?: ClientRequestOptions) {
  return await parseResponse(client.v1.apps.permissions.$get(undefined, options))
}

export async function getV1Payees(
  args: InferRequestType<typeof client.v1.payees.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.payees.$get(args, options))
}

export async function getV1PayeesPayeeId(
  args: InferRequestType<(typeof client.v1.payees)[':payeeId']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.payees[':payeeId'].$get(args, options))
}

export async function getV1PayeesPayeeIdTransactions(
  args: InferRequestType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.payees[':payeeId'].transactions.$get(args, options))
}

export async function getV1Directdebits(
  args: InferRequestType<typeof client.v1.directdebits.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.directdebits.$get(args, options))
}

export async function getV1DirectdebitsDirectDebitUuid(
  args: InferRequestType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.directdebits[':directDebitUuid'].$get(args, options))
}

export async function postV1DirectdebitsDirectDebitUuidReject(
  args: InferRequestType<(typeof client.v1.directdebits)[':directDebitUuid']['reject']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.directdebits[':directDebitUuid'].reject.$post(args, options))
}

export async function getV1Mandates(options?: ClientRequestOptions) {
  return await parseResponse(client.v1.mandates.$get(undefined, options))
}

export async function getV1MandatesMandateUuid(
  args: InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.mandates[':mandateUuid'].$get(args, options))
}

export async function putV1MandatesMandateUuid(
  args: InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.mandates[':mandateUuid'].$put(args, options))
}

export async function postV1MandatesMandateUuidCancel(
  args: InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['cancel']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.mandates[':mandateUuid'].cancel.$post(args, options))
}

export async function postV1MandatesMandateUuidActivate(
  args: InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['activate']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.mandates[':mandateUuid'].activate.$post(args, options))
}

export async function getV1Batches(
  args: InferRequestType<typeof client.v1.batches.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.batches.$get(args, options))
}

export async function postV1Batches(
  args: InferRequestType<typeof client.v1.batches.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.batches.$post(args, options))
}

export async function getV1BatchesBatchUuidInternaltransfers(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.batches[':batchUuid'].internaltransfers.$get(args, options))
}

export async function postV1BatchesBatchUuidInternaltransfers(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.batches[':batchUuid'].internaltransfers.$post(args, options))
}

export async function getV1BatchesBatchUuidBanktransfers(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.batches[':batchUuid'].banktransfers.$get(args, options))
}

export async function postV1BatchesBatchUuidBanktransfers(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.batches[':batchUuid'].banktransfers.$post(args, options))
}

export async function getV2BatchesBatchUuidInternationaltransfers(
  args: InferRequestType<
    (typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v2.batches[':batchUuid'].internationaltransfers.$get(args, options),
  )
}

export async function postV2BatchesBatchUuidInternationaltransfers(
  args: InferRequestType<
    (typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v2.batches[':batchUuid'].internationaltransfers.$post(args, options),
  )
}

export async function deleteV1BatchesBatchUuidInternaltransfersItemUuid(
  args: InferRequestType<
    (typeof client.v1.batches)[':batchUuid']['internaltransfers'][':itemUuid']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.batches[':batchUuid'].internaltransfers[':itemUuid'].$delete(args, options),
  )
}

export async function deleteV1BatchesBatchUuidBanktransfersItemUuid(
  args: InferRequestType<
    (typeof client.v1.batches)[':batchUuid']['banktransfers'][':itemUuid']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v1.batches[':batchUuid'].banktransfers[':itemUuid'].$delete(args, options),
  )
}

export async function deleteV2BatchesBatchUuidInternationaltransfersItemUuid(
  args: InferRequestType<
    (typeof client.v2.batches)[':batchUuid']['internationaltransfers'][':itemUuid']['$delete']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v2.batches[':batchUuid'].internationaltransfers[':itemUuid'].$delete(args, options),
  )
}

export async function getV1BatchesBatchUuid(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.batches[':batchUuid'].$get(args, options))
}

export async function putV1BatchesBatchUuid(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['$put']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.batches[':batchUuid'].$put(args, options))
}

export async function deleteV1BatchesBatchUuid(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.batches[':batchUuid'].$delete(args, options))
}

export async function getV1BatchesBatchUuidApprovals(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.batches[':batchUuid'].approvals.$get(args, options))
}

export async function getV2UsersUserIdAddress(
  args: InferRequestType<(typeof client.v2.users)[':userId']['address']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v2.users[':userId'].address.$get(args, options))
}

export async function getV2Services(options?: ClientRequestOptions) {
  return await parseResponse(client.v2.services.$get(undefined, options))
}

export async function putV2PaymentrequestsPaymentRequestCodeStatus(
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['status']['$put']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v2.paymentrequests[':paymentRequestCode'].status.$put(args, options),
  )
}
