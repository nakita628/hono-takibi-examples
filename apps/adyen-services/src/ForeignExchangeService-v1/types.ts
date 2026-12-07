type ExchangeSide = 'buy' | 'sell'
type Amount = { currency: string; value: bigint }
type RateType = 'splitPayment' | 'balanceConversion' | 'transfer' | 'splitRefund' | 'mcpDirect'
type CalculateRateRequestItem = {
  exchangeSide: ExchangeSide
  sourceAmount: Amount
  targetCurrency: string
  type: RateType
}
type CalculateRateRequest = { exchangeCalculations: CalculateRateRequestItem[] }
type CalculateRateResponseItem = {
  appliedExchangeRate?: number
  exchangeSide?: string
  sourceAmount?: Amount
  targetAmount?: Amount
  type?: string
}
type CalculateRateResponse = { exchangeCalculations?: CalculateRateResponseItem[] }
type InvalidField = { message: string; name: string; value: string }
type DefaultErrorResponseEntity = {
  detail?: string
  errorCode?: string
  instance?: string
  invalidFields?: InvalidField[]
  requestId?: string
  status?: number
  title?: string
  type?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/rates/calculate': {
      $post:
        | {
            input: { json: CalculateRateRequest }
            output: CalculateRateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CalculateRateRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CalculateRateRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CalculateRateRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
    }
  },
  '/'
>
export default routes
