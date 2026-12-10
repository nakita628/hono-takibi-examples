type NextPage = { after: string; link?: string }
type ForwardPaging = { next?: NextPage }
type FormFieldOption = { description?: string; label: string; value: string }
type PaymentLinkFormField = {
  description?: string
  isRequired: boolean
  label: string
  objectType: 'COMPANY' | 'CONTACT'
  options: FormFieldOption[]
  propertyName: string
}
type DealConfigurations = { createNewDealOnPurchase: boolean; pipelineStageId?: string }
type DiscountResponse = {
  archived?: boolean
  archivedAt?: string
  createdAt?: string
  id: string
  label?: string
  updatedAt?: string
  value?: number
  valueType?: 'FIXED' | 'PERCENT'
}
type ExpirationSettings = { expirationDate?: string; maxPurchases?: number }
type FeeResponse = {
  archived?: boolean
  archivedAt?: string
  createdAt?: string
  id: string
  label?: string
  updatedAt?: string
  value?: number
  valueType?: 'FIXED' | 'PERCENT'
}
type PriceEntry = { currencyCode: string; maxQuantity?: number; price: number }
type Pricing = { prices: PriceEntry[]; pricingModel: 'FLAT' | 'GRADUATED' | 'STAIRSTEP' | 'VOLUME' }
type LineItem = {
  acv?: number
  allowBuyerSelectedQuantity?: boolean
  amount?: number
  archived?: boolean
  archivedAt?: string
  arr?: number
  billingCycleAnchorDate?: string
  billingPeriodEndDate?: string
  billingPeriodStartDate?: string
  billingStartDelayDays?: number
  billingStartDelayMonths?: number
  billingStartDelayType?:
    | 'HS_BILLING_START_DELAY_DAYS'
    | 'HS_BILLING_START_DELAY_MONTHS'
    | 'HS_RECURRING_BILLING_START_DATE'
  buyerSelectedQuantityMax?: number
  buyerSelectedQuantityMin?: number
  createdAt?: string
  description?: string
  discount?: number
  discountPercentage?: number
  effectiveUnitPrice?: number
  externalId?: string
  id: string
  images?: string
  isEditablePrice?: boolean
  isOptional?: boolean
  isParent?: boolean
  lineItemCurrencyCode?: string
  mrr?: number
  name: string
  parentLineItemId?: string
  positionOnQuote?: number
  postTaxAmount?: number
  preDiscountAmount?: number
  price?: number
  priceBookId?: string
  pricing: Pricing
  pricingModel?: 'FLAT' | 'GRADUATED' | 'STAIRSTEP' | 'VOLUME'
  productId?: string
  productType?: string
  quantity: number
  rampKey?: string
  recurringBillingDayOfMonth?: number
  recurringBillingEndDate?: string
  recurringBillingFrequency?:
    | 'ANNUALLY'
    | 'BIWEEKLY'
    | 'MONTHLY'
    | 'PER_FIVE_YEARS'
    | 'PER_FOUR_YEARS'
    | 'PER_SIX_MONTHS'
    | 'PER_THREE_YEARS'
    | 'PER_TWO_YEARS'
    | 'QUARTERLY'
    | 'WEEKLY'
  recurringBillingNumberOfPayments?: number
  recurringBillingPeriod?: string
  recurringBillingStartDate?: string
  recurringBillingTerms?: 'AUTOMATICALLY_RENEW' | 'FIXED'
  richTextDescription?: string
  sku?: string
  tax?: number
  taxAmount?: number
  taxCategory?: string
  taxRateGroupId?: string
  tcv?: number
  termInMonths?: number
  tierAmount?: number
  totalDiscount?: number
  updatedAt?: string
  variantId?: string
}
type TaxResponse = {
  archived?: boolean
  archivedAt?: string
  createdAt?: string
  id: string
  label?: string
  updatedAt?: string
  value?: number
  valueType?: 'FIXED' | 'PERCENT'
}
type PaymentLinkResponse = {
  acceptedPaymentMethods: (
    | 'CREDIT_OR_DEBIT_CARD'
    | 'ACH'
    | 'SEPA'
    | 'BACS'
    | 'PADS'
    | 'AFFIRM'
    | 'KLARNA'
  )[]
  additionalFormFields: PaymentLinkFormField[]
  archived: boolean
  archivedAt?: string
  automatedSalesTaxEnabled: boolean
  businessUnitId?: string
  checkoutFeeIds: string[]
  collectFullBillingAddress: boolean
  collectShippingAddress: boolean
  completedPurchaseCount: number
  createContractOnPurchase: boolean
  createdAt?: string
  currencyCode: string
  dealConfigurations?: DealConfigurations
  descriptionHtml?: string
  discountCodeEnabled: boolean
  discounts: DiscountResponse[]
  domainId?: string
  expirationSettings?: ExpirationSettings
  fees: FeeResponse[]
  formGuid: string
  id: string
  includeEmailInSuccessRedirect: boolean
  isOneTimeUseEnabled: boolean
  lineItems: LineItem[]
  paymentLinkName: string
  paymentLinkUrl: string
  state: 'OFF' | 'ON'
  storePaymentMethodAtCheckout: boolean
  successUrl?: string
  taxes: TaxResponse[]
  updatedAt?: string
}
type CollectionResponsePaymentLinkResponseForwardPaging = {
  paging?: ForwardPaging
  results: PaymentLinkResponse[]
}
type DiscountRequest = { label: string; value: number; valueType: 'FIXED' | 'PERCENT' }
type FeeRequest = { label: string; value: number; valueType: 'FIXED' | 'PERCENT' }
type PriceUpdateEntry = { currencyCode: string; maxQuantity?: number; price?: number }
type PricingFullUpdateRequest = {
  prices: PriceUpdateEntry[]
  pricingModel: 'FLAT' | 'GRADUATED' | 'STAIRSTEP' | 'VOLUME'
}
type LineItemCustomCreateRequest = {
  allowBuyerSelectedQuantity?: boolean
  billingCycleAnchorDate?: string
  billingStartDelayDays?: number
  billingStartDelayMonths?: number
  buyerSelectedQuantityMax?: number
  buyerSelectedQuantityMin?: number
  description?: string
  discount?: number
  discountPercentage?: number
  externalId?: string
  images?: string
  isEditablePrice?: boolean
  isOptional?: boolean
  lineItemCurrencyCode?: string
  mode: 'CUSTOM'
  name: string
  positionOnQuote?: number
  priceBookId?: string
  pricing: PricingFullUpdateRequest
  productId?: string
  productType?: string
  quantity: number
  recurringBillingEndDate?: string
  recurringBillingFrequency?:
    | 'ANNUALLY'
    | 'BIWEEKLY'
    | 'MONTHLY'
    | 'PER_FIVE_YEARS'
    | 'PER_FOUR_YEARS'
    | 'PER_SIX_MONTHS'
    | 'PER_THREE_YEARS'
    | 'PER_TWO_YEARS'
    | 'QUARTERLY'
    | 'WEEKLY'
  recurringBillingPeriod?: string
  recurringBillingStartDate?: string
  richTextDescription?: string
  sku?: string
  taxCategory?: string
  taxRateGroupId?: string
  variantId?: string
}
type LineItemFromProductCreateRequest = {
  allowBuyerSelectedQuantity?: boolean
  billingCycleAnchorDate?: string
  billingStartDelayDays?: number
  billingStartDelayMonths?: number
  buyerSelectedQuantityMax?: number
  buyerSelectedQuantityMin?: number
  description?: string
  discount?: number
  discountPercentage?: number
  externalId?: string
  images?: string
  isEditablePrice?: boolean
  isOptional?: boolean
  lineItemCurrencyCode?: string
  mode: 'FROM_PRODUCT'
  name?: string
  positionOnQuote?: number
  priceBookId?: string
  pricing: PricingFullUpdateRequest
  productId: string
  productType?: string
  quantity?: number
  recurringBillingEndDate?: string
  recurringBillingFrequency?:
    | 'ANNUALLY'
    | 'BIWEEKLY'
    | 'MONTHLY'
    | 'PER_FIVE_YEARS'
    | 'PER_FOUR_YEARS'
    | 'PER_SIX_MONTHS'
    | 'PER_THREE_YEARS'
    | 'PER_TWO_YEARS'
    | 'QUARTERLY'
    | 'WEEKLY'
  recurringBillingPeriod?: string
  recurringBillingStartDate?: string
  richTextDescription?: string
  sku?: string
  taxCategory?: string
  taxRateGroupId?: string
  variantId?: string
}
type LineItemCloneCreateRequest = {
  allowBuyerSelectedQuantity?: boolean
  billingCycleAnchorDate?: string
  billingStartDelayDays?: number
  billingStartDelayMonths?: number
  buyerSelectedQuantityMax?: number
  buyerSelectedQuantityMin?: number
  description?: string
  discount?: number
  discountPercentage?: number
  externalId?: string
  images?: string
  isEditablePrice?: boolean
  isOptional?: boolean
  lineItemCurrencyCode?: string
  mode: 'CLONE'
  name?: string
  positionOnQuote?: number
  priceBookId?: string
  pricing: PricingFullUpdateRequest
  productType?: string
  quantity?: number
  recurringBillingEndDate?: string
  recurringBillingFrequency?:
    | 'ANNUALLY'
    | 'BIWEEKLY'
    | 'MONTHLY'
    | 'PER_FIVE_YEARS'
    | 'PER_FOUR_YEARS'
    | 'PER_SIX_MONTHS'
    | 'PER_THREE_YEARS'
    | 'PER_TWO_YEARS'
    | 'QUARTERLY'
    | 'WEEKLY'
  recurringBillingPeriod?: string
  recurringBillingStartDate?: string
  richTextDescription?: string
  sku?: string
  sourceLineItemId: string
  taxCategory?: string
  taxRateGroupId?: string
  variantId?: string
}
type TaxRequest = { label: string; value: number; valueType: 'FIXED' | 'PERCENT' }
type PaymentLinkCreateRequest = {
  acceptedPaymentMethods: (
    | 'CREDIT_OR_DEBIT_CARD'
    | 'ACH'
    | 'SEPA'
    | 'BACS'
    | 'PADS'
    | 'AFFIRM'
    | 'KLARNA'
  )[]
  additionalFormFields: PaymentLinkFormField[]
  automatedSalesTaxEnabled?: boolean
  businessUnitId?: string
  collectFullBillingAddress?: boolean
  collectShippingAddress?: boolean
  createContractOnPurchase?: boolean
  currencyCode: string
  dealConfigurations?: DealConfigurations
  descriptionHtml?: string
  discount?: DiscountRequest
  discountCodeEnabled?: boolean
  discountObjectId?: string
  domainId?: string
  enableDefaultCheckoutFees: boolean
  expirationSettings?: ExpirationSettings
  feeObjectIds: string[]
  fees: FeeRequest[]
  includeEmailInSuccessRedirect: boolean
  isOneTimeUseEnabled: boolean
  lineItemObjectIds: string[]
  lineItems: (
    | LineItemCustomCreateRequest
    | LineItemFromProductCreateRequest
    | LineItemCloneCreateRequest
  )[]
  paymentLinkName: string
  state: 'OFF' | 'ON'
  storePaymentMethodAtCheckout?: boolean
  successUrl?: string
  taxObjectIds: string[]
  taxes: TaxRequest[]
}
type PaymentLinkUpdateRequest = {
  acceptedPaymentMethods?: (
    | 'CREDIT_OR_DEBIT_CARD'
    | 'ACH'
    | 'SEPA'
    | 'BACS'
    | 'PADS'
    | 'AFFIRM'
    | 'KLARNA'
  )[]
  additionalFormFields?: PaymentLinkFormField[]
  automatedSalesTaxEnabled?: boolean
  businessUnitId?: string
  collectFullBillingAddress?: boolean
  collectShippingAddress?: boolean
  createContractOnPurchase?: boolean
  currencyCode?: string
  dealConfigurations: DealConfigurations
  descriptionHtml?: string
  discount?: DiscountRequest
  discountCodeEnabled?: boolean
  discountObjectId?: string
  domainId?: string
  enableDefaultCheckoutFees?: boolean
  expirationSettings: ExpirationSettings
  feeObjectIds?: string[]
  fees?: FeeRequest[]
  includeEmailInSuccessRedirect?: boolean
  isOneTimeUseEnabled?: boolean
  lineItemObjectIds?: string[]
  lineItems?: (
    | LineItemCustomCreateRequest
    | LineItemFromProductCreateRequest
    | LineItemCloneCreateRequest
  )[]
  paymentLinkName?: string
  state?: 'OFF' | 'ON'
  storePaymentMethodAtCheckout?: boolean
  successUrl?: string
  taxObjectIds?: string[]
  taxes?: TaxRequest[]
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/commerce/payment-links/2026-09/payment-links': {
      $get:
        | {
            input: {
              query: {
                after?: string
                archived?: string
                createdAfter?: unknown
                createdAt?: unknown
                createdBefore?: unknown
                limit?: unknown
                sort?: string
                updatedAfter?: unknown
                updatedAt?: unknown
                updatedBefore?: unknown
              }
            }
            output: CollectionResponsePaymentLinkResponseForwardPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                after?: string
                archived?: string
                createdAfter?: unknown
                createdAt?: unknown
                createdBefore?: unknown
                limit?: unknown
                sort?: string
                updatedAfter?: unknown
                updatedAt?: unknown
                updatedBefore?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { json: PaymentLinkCreateRequest }
            output: PaymentLinkResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: PaymentLinkCreateRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/commerce/payment-links/2026-09/payment-links/:paymentLinkId': {
      $get:
        | {
            input: { param: { paymentLinkId: string } } & { query: { archived?: string } }
            output: PaymentLinkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentLinkId: string } } & { query: { archived?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | {
            input: { param: { paymentLinkId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { paymentLinkId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $patch:
        | {
            input: { param: { paymentLinkId: string } } & { json: PaymentLinkUpdateRequest }
            output: PaymentLinkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentLinkId: string } } & { json: PaymentLinkUpdateRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  },
  '/'
>
export default routes
