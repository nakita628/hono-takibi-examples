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
type PublicSubscriptionTranslation = {
  createdAt: bigint
  description: string
  languageCode: string
  name: string
  subscriptionId: bigint
  updatedAt: bigint
}
type SubscriptionDefinition = {
  businessUnitId?: bigint
  communicationMethod?: string
  createdAt: string
  description: string
  id: string
  isActive: boolean
  isDefault: boolean
  isInternal: boolean
  name: string
  purpose?: string
  subscriptionTranslations?: PublicSubscriptionTranslation[]
  updatedAt: string
}
type ActionResponseWithResultsSubscriptionDefinition = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: SubscriptionDefinition[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type BatchInputString = { inputs: string[] }
type PublicStatus = {
  businessUnitId?: bigint
  channel: 'EMAIL'
  legalBasis?:
    | 'CONSENT_WITH_NOTICE'
    | 'LEGITIMATE_INTEREST_CLIENT'
    | 'LEGITIMATE_INTEREST_OTHER'
    | 'LEGITIMATE_INTEREST_PQL'
    | 'NON_GDPR'
    | 'PERFORMANCE_OF_CONTRACT'
    | 'PROCESS_AND_STORE'
  legalBasisExplanation?: string
  setStatusSuccessReason?:
    | 'NO_STATUS_CHANGE'
    | 'REQUESTED_CHANGE_OCCURRED'
    | 'RESUBSCRIBE_OCCURRED'
    | 'UNSUBSCRIBE_FROM_ALL_OCCURRED'
  source: string
  status: 'NOT_SPECIFIED' | 'SUBSCRIBED' | 'UNSUBSCRIBED'
  subscriberIdString: string
  subscriptionId: bigint
  subscriptionName?: string
  timestamp: string
}
type PublicStatusBulkResponse = { statuses: PublicStatus[]; subscriberIdString: string }
type BatchResponsePublicStatusBulkResponse = {
  completedAt: string
  links?: { [key: string]: string }
  requestedAt?: string
  results: PublicStatusBulkResponse[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type BatchResponsePublicStatusBulkResponseWithErrors = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: PublicStatusBulkResponse[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type PublicBulkOptOutFromAllResponse = { statuses?: PublicStatus[]; subscriberIdString: string }
type BatchResponsePublicBulkOptOutFromAllResponse = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: PublicBulkOptOutFromAllResponse[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type PublicWideStatus = {
  businessUnitId?: bigint
  channel: 'EMAIL'
  status: 'NOT_SPECIFIED' | 'SUBSCRIBED' | 'UNSUBSCRIBED'
  subscriberIdString: string
  timestamp: string
  wideStatusType: 'BUSINESS_UNIT_WIDE' | 'PORTAL_WIDE'
}
type PublicWideStatusBulkResponse = { subscriberIdString: string; wideStatuses: PublicWideStatus[] }
type BatchResponsePublicWideStatusBulkResponse = {
  completedAt: string
  links?: { [key: string]: string }
  requestedAt?: string
  results: PublicWideStatusBulkResponse[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type BatchResponsePublicWideStatusBulkResponseWithErrors = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: PublicWideStatusBulkResponse[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type PublicStatusRequest = {
  channel: 'EMAIL'
  legalBasis?:
    | 'CONSENT_WITH_NOTICE'
    | 'LEGITIMATE_INTEREST_CLIENT'
    | 'LEGITIMATE_INTEREST_OTHER'
    | 'LEGITIMATE_INTEREST_PQL'
    | 'NON_GDPR'
    | 'PERFORMANCE_OF_CONTRACT'
    | 'PROCESS_AND_STORE'
  legalBasisExplanation?: string
  statusState: 'NOT_SPECIFIED' | 'SUBSCRIBED' | 'UNSUBSCRIBED'
  subscriberIdString: string
  subscriptionId: bigint
}
type BatchInputPublicStatusRequest = { inputs: PublicStatusRequest[] }
type BatchResponsePublicStatus = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: PublicStatus[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type ActionResponseWithResultsPublicStatus = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: PublicStatus[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type PartialPublicStatusRequest = {
  channel: 'EMAIL'
  legalBasis?:
    | 'CONSENT_WITH_NOTICE'
    | 'LEGITIMATE_INTEREST_CLIENT'
    | 'LEGITIMATE_INTEREST_OTHER'
    | 'LEGITIMATE_INTEREST_PQL'
    | 'NON_GDPR'
    | 'PERFORMANCE_OF_CONTRACT'
    | 'PROCESS_AND_STORE'
  legalBasisExplanation?: string
  statusState: 'NOT_SPECIFIED' | 'SUBSCRIBED' | 'UNSUBSCRIBED'
  subscriptionId: bigint
}
type ActionResponseWithResultsPublicWideStatus = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: PublicWideStatus[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/communication-preferences/2026-09/definitions': {
      $get:
        | {
            input: { query: { businessUnitId?: unknown; includeTranslations?: string } }
            output: ActionResponseWithResultsSubscriptionDefinition
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { businessUnitId?: unknown; includeTranslations?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/communication-preferences/2026-09/statuses/batch/read': {
      $post:
        | {
            input: { query: { channel: 'EMAIL'; businessUnitId?: unknown } } & {
              json: BatchInputString
            }
            output: BatchResponsePublicStatusBulkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { channel: 'EMAIL'; businessUnitId?: unknown } } & {
              json: BatchInputString
            }
            output: BatchResponsePublicStatusBulkResponseWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { query: { channel: 'EMAIL'; businessUnitId?: unknown } } & {
              json: BatchInputString
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all': {
      $post:
        | {
            input: { query: { channel: 'EMAIL'; businessUnitId?: unknown; verbose?: string } } & {
              json: BatchInputString
            }
            output: BatchResponsePublicBulkOptOutFromAllResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { channel: 'EMAIL'; businessUnitId?: unknown; verbose?: string } } & {
              json: BatchInputString
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read': {
      $post:
        | {
            input: { query: { channel: 'EMAIL'; businessUnitId?: unknown } } & {
              json: BatchInputString
            }
            output: BatchResponsePublicWideStatusBulkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { channel: 'EMAIL'; businessUnitId?: unknown } } & {
              json: BatchInputString
            }
            output: BatchResponsePublicWideStatusBulkResponseWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { query: { channel: 'EMAIL'; businessUnitId?: unknown } } & {
              json: BatchInputString
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/communication-preferences/2026-09/statuses/batch/write': {
      $post:
        | {
            input: { json: BatchInputPublicStatusRequest }
            output: BatchResponsePublicStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BatchInputPublicStatusRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/communication-preferences/2026-09/statuses/:subscriberIdString': {
      $get:
        | {
            input: { param: { subscriberIdString: string } } & {
              query: { channel: 'EMAIL'; businessUnitId?: unknown }
            }
            output: ActionResponseWithResultsPublicStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriberIdString: string } } & {
              query: { channel: 'EMAIL'; businessUnitId?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { subscriberIdString: string } } & { json: PartialPublicStatusRequest }
            output: ActionResponseWithResultsPublicStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriberIdString: string } } & { json: PartialPublicStatusRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all': {
      $get:
        | {
            input: { param: { subscriberIdString: string } } & {
              query: { channel: 'EMAIL'; businessUnitId?: unknown; verbose?: string }
            }
            output: ActionResponseWithResultsPublicWideStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriberIdString: string } } & {
              query: { channel: 'EMAIL'; businessUnitId?: unknown; verbose?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { subscriberIdString: string } } & {
              query: { channel: 'EMAIL'; businessUnitId?: unknown; verbose?: string }
            }
            output: ActionResponseWithResultsPublicStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriberIdString: string } } & {
              query: { channel: 'EMAIL'; businessUnitId?: unknown; verbose?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  },
  '/'
>
export default routes
