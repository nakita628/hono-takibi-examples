type PublicAssociationDefinitionUserConfiguration = {
  category: 'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'
  label?: string
  typeId: number
  userEnforcedMaxToObjectIds?: number
}
type CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging = {
  results: PublicAssociationDefinitionUserConfiguration[]
}
type PublicAssociationDefinitionConfigurationCreateRequest = {
  category: 'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'
  maxToObjectIds: number
  typeId: number
}
type BatchInputPublicAssociationDefinitionConfigurationCreateRequest = {
  inputs: PublicAssociationDefinitionConfigurationCreateRequest[]
}
type BatchResponsePublicAssociationDefinitionUserConfiguration = {
  completedAt: string
  links?: { [key: string]: string }
  requestedAt?: string
  results: PublicAssociationDefinitionUserConfiguration[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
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
type BatchResponsePublicAssociationDefinitionUserConfigurationWithErrors = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: PublicAssociationDefinitionUserConfiguration[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type PublicAssociationSpec = { category: string; typeId: number }
type BatchInputPublicAssociationSpec = { inputs: PublicAssociationSpec[] }
type BatchResponse = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: { [key: string]: unknown }[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type PublicAssociationDefinitionConfigurationUpdateRequest = {
  category: 'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'
  maxToObjectIds: number
  typeId: number
}
type BatchInputPublicAssociationDefinitionConfigurationUpdateRequest = {
  inputs: PublicAssociationDefinitionConfigurationUpdateRequest[]
}
type PublicAssociationDefinitionConfigurationUpdateResult = {
  category: 'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'
  typeId: number
  userEnforcedMaxToObjectIds?: number
}
type BatchResponsePublicAssociationDefinitionConfigurationUpdateResult = {
  completedAt: string
  links?: { [key: string]: string }
  requestedAt?: string
  results: PublicAssociationDefinitionConfigurationUpdateResult[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrors = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: PublicAssociationDefinitionConfigurationUpdateResult[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type DateTime = { dateOnly: boolean; timeZoneShift: number; value: bigint }
type ReportCreationResponse = { enqueueTime: DateTime; userEmail: string; userId: number }
type PublicObjectId = { id: string }
type PublicAssociationMultiArchive = { from: PublicObjectId; to: PublicObjectId[] }
type BatchInputPublicAssociationMultiArchive = { inputs: PublicAssociationMultiArchive[] }
type PublicDefaultAssociationMultiPost = { from: PublicObjectId; to: PublicObjectId }
type BatchInputPublicDefaultAssociationMultiPost = { inputs: PublicDefaultAssociationMultiPost[] }
type AssociationSpec = {
  associationCategory: 'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'
  associationTypeId: number
}
type PublicDefaultAssociation_1 = {
  associationSpec: AssociationSpec
  from: PublicObjectId
  to: PublicObjectId
}
type BatchResponsePublicDefaultAssociation = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: PublicDefaultAssociation_1[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type PublicAssociationMultiPost = {
  from: PublicObjectId
  to: PublicObjectId
  types: AssociationSpec[]
}
type BatchInputPublicAssociationMultiPost = { inputs: PublicAssociationMultiPost[] }
type LabelsBetweenObjectPair = {
  fromObjectId: string
  fromObjectTypeId: string
  labels: string[]
  toObjectId: string
  toObjectTypeId: string
}
type BatchResponseLabelsBetweenObjectPair = {
  completedAt: string
  links?: { [key: string]: string }
  requestedAt?: string
  results: LabelsBetweenObjectPair[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type BatchResponseLabelsBetweenObjectPairWithErrors = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: LabelsBetweenObjectPair[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type PublicFetchAssociationsBatchRequest = { after?: string; id: string }
type BatchInputPublicFetchAssociationsBatchRequest = {
  inputs: PublicFetchAssociationsBatchRequest[]
}
type NextPage = { after: string; link?: string }
type PreviousPage = { before: string; link?: string }
type Paging_1 = { next?: NextPage; prev?: PreviousPage }
type AssociationSpecWithLabel = {
  category: 'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'
  fromObjectTypeId?: string
  label?: string
  toObjectTypeId?: string
  typeId: number
}
type MultiAssociatedObjectWithLabel = {
  associationTypes: AssociationSpecWithLabel[]
  toObjectId: string
}
type PublicAssociationMultiWithLabel = {
  from: PublicObjectId
  paging?: Paging_1
  to: MultiAssociatedObjectWithLabel[]
}
type BatchResponsePublicAssociationMultiWithLabel = {
  completedAt: string
  links?: { [key: string]: string }
  requestedAt?: string
  results: PublicAssociationMultiWithLabel[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type BatchResponsePublicAssociationMultiWithLabelWithErrors = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: PublicAssociationMultiWithLabel[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type CollectionResponseAssociationSpecWithLabelNoPaging = { results: AssociationSpecWithLabel[] }
type PublicAssociationDefinitionUpdateRequest = {
  associationTypeId: number
  inverseLabel?: string
  label: string
}
type PublicAssociationDefinitionCreateRequest = {
  inverseLabel?: string
  label: string
  name: string
}
type ForwardPaging = { next?: NextPage }
type Paging = { next?: NextPage; prev?: PreviousPage }
type AssociatedId = { id: string; type: string }
type CollectionResponseAssociatedId = { paging?: Paging; results: AssociatedId[] }
type ValueWithTimestamp = {
  sourceId?: string
  sourceLabel?: string
  sourceType: string
  timestamp: string
  updatedByUserId?: number
  value: string
}
type PublicObjectWarning = { category: string; context: { [key: string]: string }; message: string }
type SimplePublicObjectWithAssociations = {
  archived: boolean
  archivedAt?: string
  associations?: { [key: string]: CollectionResponseAssociatedId }
  createdAt: string
  id: string
  objectWriteTraceId?: string
  properties: { [key: string]: string }
  propertiesWithHistory?: { [key: string]: ValueWithTimestamp[] }
  updatedAt: string
  url?: string
  warnings?: PublicObjectWarning[]
}
type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = {
  paging?: ForwardPaging
  results: SimplePublicObjectWithAssociations[]
}
type PublicAssociationsForObject = { to: PublicObjectId; types: AssociationSpec[] }
type SimplePublicObjectInputForCreate = {
  associations: PublicAssociationsForObject[]
  properties: { [key: string]: string }
}
type SimplePublicObject = {
  archived: boolean
  archivedAt?: string
  createdAt: string
  id: string
  objectWriteTraceId?: string
  properties: { [key: string]: string }
  propertiesWithHistory?: { [key: string]: ValueWithTimestamp[] }
  updatedAt: string
  url?: string
  warnings?: PublicObjectWarning[]
}
type SimplePublicObjectId = { id: string }
type BatchInputSimplePublicObjectId = { inputs: SimplePublicObjectId[] }
type SimplePublicObjectBatchInputForCreate = {
  associations: PublicAssociationsForObject[]
  objectWriteTraceId?: string
  properties: { [key: string]: string }
}
type BatchInputSimplePublicObjectBatchInputForCreate = {
  inputs: SimplePublicObjectBatchInputForCreate[]
}
type BatchResponseSimplePublicObject = {
  completedAt: string
  links?: { [key: string]: string }
  requestedAt?: string
  results: SimplePublicObject[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type BatchResponseSimplePublicObjectWithErrors = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: SimplePublicObject[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type BatchReadInputSimplePublicObjectId = {
  idProperty?: string
  inputs: SimplePublicObjectId[]
  properties: string[]
  propertiesWithHistory: string[]
}
type SimplePublicObjectBatchInput = {
  id: string
  idProperty?: string
  objectWriteTraceId?: string
  properties: { [key: string]: string }
}
type BatchInputSimplePublicObjectBatchInput = { inputs: SimplePublicObjectBatchInput[] }
type SimplePublicObjectBatchInputUpsert = {
  id: string
  idProperty?: string
  objectWriteTraceId?: string
  properties: { [key: string]: string }
}
type BatchInputSimplePublicObjectBatchInputUpsert = { inputs: SimplePublicObjectBatchInputUpsert[] }
type SimplePublicUpsertObject = {
  archived: boolean
  archivedAt?: string
  createdAt: string
  id: string
  new: boolean
  objectWriteTraceId?: string
  properties: { [key: string]: string }
  propertiesWithHistory?: { [key: string]: ValueWithTimestamp[] }
  updatedAt: string
  url?: string
  warnings?: PublicObjectWarning[]
}
type BatchResponseSimplePublicUpsertObject = {
  completedAt: string
  links?: { [key: string]: string }
  requestedAt?: string
  results: SimplePublicUpsertObject[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type BatchResponseSimplePublicUpsertObjectWithErrors = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: SimplePublicUpsertObject[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type PublicGdprDeleteInput = { idProperty?: string; objectId: string }
type PublicMergeInput = { objectIdToMerge: string; primaryObjectId: string }
type Filter = {
  highValue?: string
  operator:
    | 'BETWEEN'
    | 'CONTAINS_TOKEN'
    | 'EQ'
    | 'GT'
    | 'GTE'
    | 'HAS_PROPERTY'
    | 'IN'
    | 'LT'
    | 'LTE'
    | 'NEQ'
    | 'NOT_CONTAINS_TOKEN'
    | 'NOT_HAS_PROPERTY'
    | 'NOT_IN'
  propertyName: string
  value?: string
  values?: string[]
}
type FilterGroup = { filters: Filter[] }
type PublicObjectSearchRequest = {
  after: string
  filterGroups: FilterGroup[]
  limit: number
  properties: string[]
  query?: string
  sorts: string[]
}
type CollectionResponseWithTotalSimplePublicObject = {
  paging?: Paging
  results: SimplePublicObject[]
  total: number
}
type SimplePublicObjectInput = { properties: { [key: string]: string } }
type CollectionResponseMultiAssociatedObjectWithLabelForwardPaging = {
  paging?: ForwardPaging
  results: MultiAssociatedObjectWithLabel[]
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/crm/associations/2026-09/definitions/configurations/all': {
      $get:
        | {
            input: {}
            output: CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType': {
      $get:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } }
            output: CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/create': {
      $post:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationDefinitionConfigurationCreateRequest
            }
            output: BatchResponsePublicAssociationDefinitionUserConfiguration
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationDefinitionConfigurationCreateRequest
            }
            output: BatchResponsePublicAssociationDefinitionUserConfigurationWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationDefinitionConfigurationCreateRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/purge': {
      $post:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationSpec
            }
            output: BatchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationSpec
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/update': {
      $post:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationDefinitionConfigurationUpdateRequest
            }
            output: BatchResponsePublicAssociationDefinitionConfigurationUpdateResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationDefinitionConfigurationUpdateRequest
            }
            output: BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationDefinitionConfigurationUpdateRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/associations/2026-09/usage/high-usage-report/:userId': {
      $post:
        | {
            input: { param: { userId: unknown } }
            output: ReportCreationResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { userId: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/archive': {
      $post:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationMultiArchive
            }
            output: BatchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationMultiArchive
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/associate/default': {
      $post:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicDefaultAssociationMultiPost
            }
            output: BatchResponsePublicDefaultAssociation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicDefaultAssociationMultiPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/create': {
      $post:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationMultiPost
            }
            output: BatchResponseLabelsBetweenObjectPair
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationMultiPost
            }
            output: BatchResponseLabelsBetweenObjectPairWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationMultiPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/labels/archive': {
      $post:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationMultiPost
            }
            output: BatchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicAssociationMultiPost
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/read': {
      $post:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicFetchAssociationsBatchRequest
            }
            output: BatchResponsePublicAssociationMultiWithLabel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicFetchAssociationsBatchRequest
            }
            output: BatchResponsePublicAssociationMultiWithLabelWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: BatchInputPublicFetchAssociationsBatchRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels': {
      $get:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } }
            output: CollectionResponseAssociationSpecWithLabelNoPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $put:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: PublicAssociationDefinitionUpdateRequest
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: PublicAssociationDefinitionUpdateRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: PublicAssociationDefinitionCreateRequest
            }
            output: CollectionResponseAssociationSpecWithLabelNoPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fromObjectType: string; toObjectType: string } } & {
              json: PublicAssociationDefinitionCreateRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels/:associationTypeId': {
      $delete:
        | {
            input: {
              param: { associationTypeId: unknown; fromObjectType: string; toObjectType: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: { associationTypeId: unknown; fromObjectType: string; toObjectType: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId': {
      $put:
        | {
            input: {
              param: {
                fromObjectId: string
                fromObjectType: string
                toObjectId: string
                toObjectType: string
              }
            }
            output: BatchResponsePublicDefaultAssociation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                fromObjectId: string
                fromObjectType: string
                toObjectId: string
                toObjectType: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType': {
      $get:
        | {
            input: { param: { objectType: string } } & {
              query: {
                after?: string
                archived?: string
                associations?: unknown
                limit?: unknown
                properties?: unknown
                propertiesWithHistory?: unknown
              }
            }
            output: CollectionResponseSimplePublicObjectWithAssociationsForwardPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { objectType: string } } & {
              query: {
                after?: string
                archived?: string
                associations?: unknown
                limit?: unknown
                properties?: unknown
                propertiesWithHistory?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { objectType: string } } & { json: SimplePublicObjectInputForCreate }
            output: SimplePublicObject
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { objectType: string } } & { json: SimplePublicObjectInputForCreate }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType/batch/archive': {
      $post:
        | {
            input: { param: { objectType: string } } & { json: BatchInputSimplePublicObjectId }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { objectType: string } } & { json: BatchInputSimplePublicObjectId }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType/batch/create': {
      $post:
        | {
            input: { param: { objectType: string } } & {
              json: BatchInputSimplePublicObjectBatchInputForCreate
            }
            output: BatchResponseSimplePublicObject
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { objectType: string } } & {
              json: BatchInputSimplePublicObjectBatchInputForCreate
            }
            output: BatchResponseSimplePublicObjectWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { objectType: string } } & {
              json: BatchInputSimplePublicObjectBatchInputForCreate
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType/batch/read': {
      $post:
        | {
            input: { param: { objectType: string } } & { query: { archived?: string } } & {
              json: BatchReadInputSimplePublicObjectId
            }
            output: BatchResponseSimplePublicObject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { objectType: string } } & { query: { archived?: string } } & {
              json: BatchReadInputSimplePublicObjectId
            }
            output: BatchResponseSimplePublicObjectWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { objectType: string } } & { query: { archived?: string } } & {
              json: BatchReadInputSimplePublicObjectId
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType/batch/update': {
      $post:
        | {
            input: { param: { objectType: string } } & {
              json: BatchInputSimplePublicObjectBatchInput
            }
            output: BatchResponseSimplePublicObject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { objectType: string } } & {
              json: BatchInputSimplePublicObjectBatchInput
            }
            output: BatchResponseSimplePublicObjectWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { objectType: string } } & {
              json: BatchInputSimplePublicObjectBatchInput
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType/batch/upsert': {
      $post:
        | {
            input: { param: { objectType: string } } & {
              json: BatchInputSimplePublicObjectBatchInputUpsert
            }
            output: BatchResponseSimplePublicUpsertObject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { objectType: string } } & {
              json: BatchInputSimplePublicObjectBatchInputUpsert
            }
            output: BatchResponseSimplePublicUpsertObjectWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { objectType: string } } & {
              json: BatchInputSimplePublicObjectBatchInputUpsert
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType/gdpr-delete': {
      $post:
        | {
            input: { param: { objectType: string } } & { json: PublicGdprDeleteInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { objectType: string } } & { json: PublicGdprDeleteInput }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType/merge': {
      $post:
        | {
            input: { param: { objectType: string } } & { json: PublicMergeInput }
            output: SimplePublicObject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { objectType: string } } & { json: PublicMergeInput }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType/search': {
      $post:
        | {
            input: { param: { objectType: string } } & { json: PublicObjectSearchRequest }
            output: CollectionResponseWithTotalSimplePublicObject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { objectType: string } } & { json: PublicObjectSearchRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType/:objectId': {
      $get:
        | {
            input: { param: { objectId: string; objectType: string } } & {
              query: {
                archived?: string
                associations?: unknown
                idProperty?: string
                properties?: unknown
                propertiesWithHistory?: unknown
              }
            }
            output: SimplePublicObjectWithAssociations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { objectId: string; objectType: string } } & {
              query: {
                archived?: string
                associations?: unknown
                idProperty?: string
                properties?: unknown
                propertiesWithHistory?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | {
            input: { param: { objectId: string; objectType: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { objectId: string; objectType: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $patch:
        | {
            input: { param: { objectId: string; objectType: string } } & {
              query: { idProperty?: string }
            } & { json: SimplePublicObjectInput }
            output: SimplePublicObject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { objectId: string; objectType: string } } & {
              query: { idProperty?: string }
            } & { json: SimplePublicObjectInput }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType': {
      $get:
        | {
            input: { param: { objectId: string; objectType: string; toObjectType: string } } & {
              query: { after?: string; limit?: unknown }
            }
            output: CollectionResponseMultiAssociatedObjectWithLabelForwardPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { objectId: string; objectType: string; toObjectType: string } } & {
              query: { after?: string; limit?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId': {
      $put:
        | {
            input: {
              param: {
                objectId: string
                objectType: string
                toObjectId: string
                toObjectType: string
              }
            } & { json: AssociationSpec[] }
            output: LabelsBetweenObjectPair
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: {
                objectId: string
                objectType: string
                toObjectId: string
                toObjectType: string
              }
            } & { json: AssociationSpec[] }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | {
            input: {
              param: {
                objectId: string
                objectType: string
                toObjectId: string
                toObjectType: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                objectId: string
                objectType: string
                toObjectId: string
                toObjectType: string
              }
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
