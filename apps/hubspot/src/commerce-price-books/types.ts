type NextPage = { after: string; link?: string }
type ForwardPaging = { next?: NextPage }
type PriceBookResponse = {
  archived?: boolean
  archivedAt?: string
  autoAssignmentEnabled: boolean
  countOfIncludedProducts: number
  createdAt?: string
  customProperties: { [key: string]: string }
  description?: string
  id: string
  name?: string
  status: 'ACTIVE' | 'INACTIVE'
  supportedCurrencies: string[]
  updatedAt?: string
}
type CollectionResponsePriceBookResponseForwardPaging = {
  paging?: ForwardPaging
  results: PriceBookResponse[]
}
type PriceBookCreateRequest = {
  customProperties: { [key: string]: string }
  description?: string
  name: string
  supportedCurrencies: string[]
}
type PriceBookUpdateRequest = {
  customProperties: { [key: string]: string }
  description?: string
  name?: string
  supportedCurrencies?: string[]
}
type PriceEntry = { currencyCode: string; maxQuantity?: number; price: number }
type Pricing = { prices: PriceEntry[]; pricingModel: 'FLAT' | 'GRADUATED' | 'STAIRSTEP' | 'VOLUME' }
type PriceBookItemResponse = {
  archived?: boolean
  archivedAt?: string
  billingFrequency?:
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
  billingPeriod?: string
  costOfGoodsSold?: string
  createdAt?: string
  customProperties: { [key: string]: string }
  description?: string
  id: string
  images?: string
  name?: string
  priceBookId?: string
  pricing?: Pricing
  productClassification?: 'BUNDLE' | 'STANDALONE' | 'VARIANT'
  productId: string
  productType?: 'INVENTORY' | 'NON_INVENTORY' | 'SERVICE'
  recurringBillingTerms?: 'AUTOMATICALLY_RENEW' | 'FIXED'
  sku?: string
  status?: 'active' | 'inactive'
  taxCategory?: string
  updatedAt?: string
  url?: string
}
type CollectionResponsePriceBookItemResponseForwardPaging = {
  paging?: ForwardPaging
  results: PriceBookItemResponse[]
}
type PriceBookAddProductRequest = { productId: string }
type SimplePublicObjectId = { id: string }
type BatchInputSimplePublicObjectId = { inputs: SimplePublicObjectId[] }
type ErrorDetail = {
  code?: string
  context?: { [key: string]: string[] }
  in?: string
  message: string
  subCategory?: string
}
type StandardError = {
  category: string
  context: { [key: string]: string[] }
  errors: ErrorDetail[]
  id?: string
  links: { [key: string]: string }
  message: string
  status: string
  subCategory?: { [key: string]: unknown }
}
type BatchResponseSimplePublicObjectIdWithErrors = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: SimplePublicObjectId[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type BatchInputPriceBookAddProductRequest = { inputs: PriceBookAddProductRequest[] }
type BatchResponsePriceBookItemResponse = {
  completedAt: string
  links?: { [key: string]: string }
  requestedAt?: string
  results: PriceBookItemResponse[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type BatchResponsePriceBookItemResponseWithErrors = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: PriceBookItemResponse[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type PriceUpdateEntry = { currencyCode: string; maxQuantity?: number; price?: number }
type PricingUpdateRequest = { prices: PriceUpdateEntry[] }
type PriceBookItemUpdateRequest = {
  archived?: boolean
  billingFrequency?:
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
  billingPeriod?: string
  customProperties: { [key: string]: string }
  pricing?: PricingUpdateRequest
  status?: 'active' | 'inactive'
}
type PriceBookItemBatchUpdateInput = { id: string; properties: PriceBookItemUpdateRequest }
type BatchInputPriceBookItemBatchUpdateInput = { inputs: PriceBookItemBatchUpdateInput[] }
type PriceBookValidateResponse = { errors: ErrorDetail[]; isValid: boolean }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/commerce/price-books/2026-09/price-books': {
      $get:
        | {
            input: { query: { after?: string; archived?: string; limit?: unknown } }
            output: CollectionResponsePriceBookResponseForwardPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { after?: string; archived?: string; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { json: PriceBookCreateRequest }
            output: PriceBookResponse
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: PriceBookCreateRequest }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/commerce/price-books/2026-09/price-books/:priceBookId': {
      $get:
        | {
            input: { param: { priceBookId: unknown } } & { query: { archived?: string } }
            output: PriceBookResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { priceBookId: unknown } } & { query: { archived?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | {
            input: { param: { priceBookId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { priceBookId: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
      $patch:
        | {
            input: { param: { priceBookId: unknown } } & { json: PriceBookUpdateRequest }
            output: PriceBookResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { priceBookId: unknown } } & { json: PriceBookUpdateRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/commerce/price-books/2026-09/price-books/:priceBookId/activate': {
      $post:
        | {
            input: { param: { priceBookId: unknown } }
            output: PriceBookResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { priceBookId: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/commerce/price-books/2026-09/price-books/:priceBookId/deactivate': {
      $post:
        | {
            input: { param: { priceBookId: unknown } }
            output: PriceBookResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { priceBookId: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/commerce/price-books/2026-09/price-books/:priceBookId/items': {
      $get:
        | {
            input: { param: { priceBookId: unknown } } & {
              query: { after?: string; limit?: unknown; properties?: unknown }
            }
            output: CollectionResponsePriceBookItemResponseForwardPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { priceBookId: unknown } } & {
              query: { after?: string; limit?: unknown; properties?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { priceBookId: unknown } } & { json: PriceBookAddProductRequest }
            output: PriceBookItemResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { priceBookId: unknown } } & { json: PriceBookAddProductRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/archive': {
      $post:
        | {
            input: { param: { priceBookId: unknown } } & { json: BatchInputSimplePublicObjectId }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { priceBookId: unknown } } & { json: BatchInputSimplePublicObjectId }
            output: BatchResponseSimplePublicObjectIdWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { priceBookId: unknown } } & { json: BatchInputSimplePublicObjectId }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/create': {
      $post:
        | {
            input: { param: { priceBookId: unknown } } & {
              json: BatchInputPriceBookAddProductRequest
            }
            output: BatchResponsePriceBookItemResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { priceBookId: unknown } } & {
              json: BatchInputPriceBookAddProductRequest
            }
            output: BatchResponsePriceBookItemResponseWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { priceBookId: unknown } } & {
              json: BatchInputPriceBookAddProductRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/update': {
      $post:
        | {
            input: { param: { priceBookId: unknown } } & {
              json: BatchInputPriceBookItemBatchUpdateInput
            }
            output: BatchResponsePriceBookItemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { priceBookId: unknown } } & {
              json: BatchInputPriceBookItemBatchUpdateInput
            }
            output: BatchResponsePriceBookItemResponseWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { priceBookId: unknown } } & {
              json: BatchInputPriceBookItemBatchUpdateInput
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/:priceBookItemId': {
      $get:
        | {
            input: { param: { priceBookId: unknown; priceBookItemId: unknown } } & {
              query: { archived?: string; properties?: unknown }
            }
            output: PriceBookItemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { priceBookId: unknown; priceBookItemId: unknown } } & {
              query: { archived?: string; properties?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | {
            input: { param: { priceBookId: unknown; priceBookItemId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { priceBookId: unknown; priceBookItemId: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
      $patch:
        | {
            input: { param: { priceBookId: unknown; priceBookItemId: unknown } } & {
              query: { archived?: string }
            } & { json: PriceBookItemUpdateRequest }
            output: PriceBookItemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { priceBookId: unknown; priceBookItemId: unknown } } & {
              query: { archived?: string }
            } & { json: PriceBookItemUpdateRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/commerce/price-books/2026-09/price-books/:priceBookId/validate': {
      $post:
        | {
            input: { param: { priceBookId: unknown } }
            output: PriceBookValidateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { priceBookId: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  },
  '/'
>
export default routes
