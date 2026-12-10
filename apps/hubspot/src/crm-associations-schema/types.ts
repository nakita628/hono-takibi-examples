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
type AssociationSpecWithLabel = {
  category: 'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'
  fromObjectTypeId?: string
  label?: string
  toObjectTypeId?: string
  typeId: number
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
  },
  '/'
>
export default routes
