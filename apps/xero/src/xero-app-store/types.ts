type Price = { amount: number; currency: string; id: string }
type Product = {
  id?: string
  name?: string
  seatUnit?: string
  type?: 'FIXED' | 'PER_SEAT' | 'METERED' | 'SIMPLE'
  usageUnit?: string
}
type SubscriptionItem = {
  endDate?: string
  id: string
  price: Price
  product: Product
  quantity?: number
  startDate: string
  status: 'ACTIVE' | 'CANCELED' | 'PENDING_ACTIVATION'
  testMode?: boolean
}
type Plan = {
  id: string
  name: string
  status: 'ACTIVE' | 'CANCELED' | 'PENDING_ACTIVATION'
  subscriptionItems: SubscriptionItem[]
}
type Subscription = {
  currentPeriodEnd: string
  endDate?: string
  id: string
  organisationId: string
  plans: Plan[]
  startDate: string
  status: 'ACTIVE' | 'CANCELED' | 'PAST_DUE'
  testMode?: boolean
}
type ProblemDetails = {
  detail?: string
  extensions?: { [key: string]: unknown }
  instance?: string
  status?: number
  title?: string
  type?: string
}
type CreateUsageRecord = { quantity: number; timestamp: string }
type UsageRecord = {
  quantity: number
  subscriptionId: string
  subscriptionItemId: string
  testMode: boolean
  recordedAt: string
  usageRecordId: string
  pricePerUnit: number
  productId: string
}
type UpdateUsageRecord = { quantity: number }
type UsageRecordsList = { usageRecords: UsageRecord[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/subscriptions/:subscriptionId': {
      $get:
        | {
            input: { param: { subscriptionId: string } }
            output: Subscription
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string } }
            output: ProblemDetails
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records': {
      $post:
        | {
            input: { param: { subscriptionId: string; subscriptionItemId: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: CreateUsageRecord }
            output: UsageRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string; subscriptionItemId: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: CreateUsageRecord }
            output: ProblemDetails
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records/:usageRecordId': {
      $put:
        | {
            input: {
              param: { subscriptionId: string; subscriptionItemId: string; usageRecordId: string }
            } & { header: { 'Idempotency-Key'?: string } } & { json: UpdateUsageRecord }
            output: UsageRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { subscriptionId: string; subscriptionItemId: string; usageRecordId: string }
            } & { header: { 'Idempotency-Key'?: string } } & { json: UpdateUsageRecord }
            output: ProblemDetails
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/subscriptions/:subscriptionId/usage-records': {
      $get:
        | {
            input: { param: { subscriptionId: string } }
            output: UsageRecordsList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string } }
            output: ProblemDetails
            outputFormat: 'json'
            status: 404
          }
    }
  },
  '/'
>
export default routes
