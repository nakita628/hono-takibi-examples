type PaymentAccountView = {
  canPayout: boolean
  canTransact: boolean
  createdAt?: string
  eligibleProcessorTypes: ('NOT_ENROLLED' | 'HS_PAYMENTS' | 'BYO_STRIPE')[]
  enrollmentState:
    | 'ACTIVE'
    | 'DISCONNECTED'
    | 'IN_PROGRESS'
    | 'IN_UNDERWRITING'
    | 'NOT_STARTED'
    | 'OPTED_OUT'
    | 'REJECTED'
    | 'SUSPENDED'
  hasTransacted: boolean
  id: string
  lastTransactedAt?: string
  processorType: 'BYO_STRIPE' | 'HS_PAYMENTS' | 'NOT_ENROLLED'
  updatedAt?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/commerce/payment-accounts/2026-09/status': {
      $get:
        | { input: {}; output: PaymentAccountView; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  },
  '/'
>
export default routes
