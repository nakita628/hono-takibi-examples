type ParameterConstraint = {
  name: string
  required?: boolean
  recopy?: boolean
  mustMatchRegexp?: string
  in?: 'path' | 'query' | 'header'
}
type Binding = {
  type: 'KAFKA' | 'MQTT' | 'WS' | 'AMQP' | 'NATS' | 'GOOGLEPUBSUB'
  keyType?: string
  destinationType?: string
  destinationName: string
  qoS?: string
  persistent?: boolean
  method?: string
}
type Operation = {
  name: string
  method: string
  inputName?: string
  outputName?: string
  dispatcher?: string
  dispatcherRules?: string
  defaultDelay?: number
  resourcePaths?: string[]
  parameterContraints?: ParameterConstraint[]
  bindings?: { [key: string]: Binding }
}
type Metadata = {
  createdOn: number
  lastUpdate: number
  annotations?: { [key: string]: string }
  labels?: { [key: string]: string }
}
type Service = {
  id?: string
  name: string
  version: string
  type: 'REST' | 'SOAP_HTTP' | 'GENERIC_REST' | 'GENERIC_EVENT' | 'EVENT' | 'GRPC' | 'GRAPHQL'
  operations?: Operation[]
  xmlNS?: string
  metadata?: Metadata
}
type TestRunnerType =
  | 'HTTP'
  | 'SOAP_HTTP'
  | 'SOAP_UI'
  | 'POSTMAN'
  | 'OPEN_API_SCHEMA'
  | 'ASYNC_API_SCHEMA'
  | 'GRPC_PROTOBUF'
  | 'GRAPHQL_SCHEMA'
type HeaderDTO = { name: string; values: string }
type OperationHeaders = { [key: string]: HeaderDTO[] }
type TestRequest = {
  serviceId: string
  testEndpoint: string
  runnerType: TestRunnerType
  timeout: number
  filteredOperations?: string[]
  operationHeaders?: OperationHeaders
  secretName?: string
}
type TestStepResult = {
  success: boolean
  elapsedTime?: number
  requestName?: string
  message?: string
  eventMessageName?: string
}
type TestCaseResult = {
  success: boolean
  elapsedTime: number
  operationName: string
  testStepResults?: TestStepResult[]
}
type SecretRef = { secretId: string; name: string }
type TestResult = {
  id: string
  version: number
  testNumber: number
  testDate: bigint
  testedEndpoint: string
  serviceId: string
  elapsedTime?: number
  success: boolean
  inProgress: boolean
  runnerType: TestRunnerType
  testCaseResults?: TestCaseResult[]
  secretRef?: SecretRef
  operationHeaders?: OperationHeaders
  timeout?: number
}
type Counter = { counter?: number }
type ServiceRef = { serviceId: string; name: string; version: string }
type ImportJob = {
  id?: string
  name: string
  repositoryUrl: string
  repositoryDisableSSLValidation?: boolean
  frequency?: string
  createdDate?: string
  lastImportDate?: string
  lastImportError?: string
  active?: boolean
  etag?: string
  serviceRefs?: ServiceRef[]
  metadata?: Metadata
  secretRef?: SecretRef
  mainArtifact?: boolean
}
type Header = { name: string; values: string[] }
type Request = {
  id?: string
  name: string
  content?: string
  operationId: string
  testCaseId?: string
  headers?: Header[]
}
type Response = {
  operationId: string
  content?: string
  id?: string
  name: string
  testCaseId?: string
  headers?: Header[]
}
type AbstractExchange = { type: 'reqRespPair' | 'unidirEvent' }
type RequestResponsePair = { request: Request; response: Response } & AbstractExchange
type EventMessage = {
  id: string
  mediaType: string
  name?: string
  content?: string
  operationId?: string
  testCaseId?: string
  headers?: Header[]
}
type UnidirectionalEvent = { eventMessage: EventMessage } & AbstractExchange
type Exchange = RequestResponsePair | UnidirectionalEvent
type MessageArray = Exchange[]
type ServiceView = { service: Service; messagesMap: { [key: string]: MessageArray } }
type ArtifactUpload = { file: File }
type Secret = {
  id?: string
  name: string
  username?: string
  password?: string
  token?: string
  tokenHeader?: string
  caCertPem?: string
  description: string
}
type TestCaseReturnDTO = { operationName: string }
type KeycloakConfig = {
  realm: string
  'auth-server-url': string
  'public-client': boolean
  'ssl-required': 'none' | 'external'
  resource: string
  enabled: boolean
}
type OperationOverrideDTO = {
  dispatcher?: string
  dispatcherRules?: string
  defaultDelay?: number
  parameterConstraints?: ParameterConstraint[]
}
type StringArray = string[]
type LabelsMap = { [key: string]: StringArray }
type ResourceType =
  | 'WSDL'
  | 'XSD'
  | 'JSON_SCHEMA'
  | 'OPEN_API_SPEC'
  | 'OPEN_API_SCHEMA'
  | 'ASYNC_API_SPEC'
  | 'ASYNC_API_SCHEMA'
  | 'AVRO_SCHEMA'
  | 'PROTOBUF_SCHEMA'
  | 'PROTOBUF_DESCRIPTION'
  | 'GRAPHQL_SCHEMA'
  | 'POSTMAN_COLLECTION'
type Resource = {
  id: string
  name: string
  content: string
  type: ResourceType
  serviceId: string
  path?: string
  sourceArtifact?: string
}
type SnapshotUpload = { file: File }
type DailyInvocationStatistic = {
  id: string
  day: string
  serviceName: string
  serviceVersion: string
  dailyCount: number
  hourlyCount?: { [key: string]: unknown }
  minuteCount?: { [key: string]: unknown }
}
type WeightedMetricValue = { name: string; weight: number; value: number }
type Trend = 'DOWN' | 'LOW_DOWN' | 'STABLE' | 'LOW_UP' | 'UP'
type TestConformanceMetric = {
  id: string
  serviceId: string
  aggregationLabelValue?: string
  maxPossibleScore: number
  currentScore: number
  lastUpdateDay?: string
  latestTrend?: Trend
  latestScores?: { [key: string]: number }
}
type CounterMap = { [key: string]: number }
type TestResultSummary = { id: string; testDate: bigint; serviceId: string; success: boolean }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/services': {
      $get: {
        input: { query: { page?: unknown; size?: unknown } }
        output: Service
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tests': {
      $post: { input: { json: TestRequest }; output: TestResult; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/services/count': { $get: { input: {}; output: Counter; outputFormat: 'json'; status: 200 } }
  } & {
    '/jobs': {
      $get: {
        input: { query: { page?: unknown; size?: unknown; name?: string } }
        output: ImportJob[]
        outputFormat: 'json'
        status: 200
      }
      $post: { input: { json: ImportJob }; output: ImportJob; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/jobs/:id': {
      $get: {
        input: { param: { id: string } }
        output: ImportJob
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { id: string } } & { json: ImportJob }
        output: ImportJob
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/jobs/:id/activate': {
      $put: {
        input: { param: { id: string } }
        output: ImportJob
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/jobs/:id/start': {
      $put: {
        input: { param: { id: string } }
        output: ImportJob
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/jobs/:id/stop': {
      $put: {
        input: { param: { id: string } }
        output: ImportJob
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/services/:id': {
      $get: {
        input: { param: { id: string } } & { query: { messages?: string } }
        output: Service | ServiceView
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/artifact/upload': {
      $post:
        | {
            input: { query: { mainArtifact: string } } & { form: ArtifactUpload }
            output: string
            outputFormat: 'text'
            status: 201
          }
        | {
            input: { query: { mainArtifact: string } } & { form: ArtifactUpload }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { query: { mainArtifact: string } } & { form: ArtifactUpload }
            output: string
            outputFormat: 'text'
            status: 400
          }
    }
  } & {
    '/jobs/count': { $get: { input: {}; output: Counter; outputFormat: 'json'; status: 200 } }
  } & {
    '/secrets': {
      $get: {
        input: { query: { page?: unknown; size?: unknown } }
        output: Secret[]
        outputFormat: 'json'
        status: 200
      }
      $post: { input: { json: Secret }; output: Secret; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/secrets/:id': {
      $get: { input: { param: { id: string } }; output: Secret; outputFormat: 'json'; status: 200 }
      $put: { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
      $delete: { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/secrets/count': { $get: { input: {}; output: Counter; outputFormat: 'json'; status: 200 } }
  } & {
    '/tests/service/:serviceId': {
      $get: {
        input: { param: { serviceId: string } }
        output: TestResult[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tests/service/:serviceId/count': {
      $get: {
        input: { param: { serviceId: string } }
        output: Counter
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tests/:id': {
      $get: {
        input: { param: { id: string } }
        output: TestResult
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tests/:id/messages/:testCaseId': {
      $get: {
        input: { param: { id: string; testCaseId: string } }
        output: RequestResponsePair[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tests/:id/testCaseResult': {
      $post: {
        input: { param: { id: string } } & { json: TestCaseReturnDTO }
        output: TestCaseResult
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/keycloak/config': {
      $get: { input: {}; output: KeycloakConfig; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/:id/operation': {
      $put:
        | {
            input: { param: { id: string } } & { query: { operationName: string } } & {
              json: OperationOverrideDTO
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { operationName: string } } & {
              json: OperationOverrideDTO
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/services/:id/metadata': {
      $put:
        | {
            input: { param: { id: string } } & { json: Metadata }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: Metadata }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/services/labels': {
      $get: { input: {}; output: LabelsMap; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/services/search': {
      $get: {
        input: { query: { queryMap: { [key: string]: string } } }
        output: Service[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tests/:id/events/:testCaseId': {
      $get: {
        input: { param: { id: string; testCaseId: string } }
        output: UnidirectionalEvent[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/resources/:name': {
      $get: {
        input: { param: { name: string } }
        output: Resource
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/resources/service/:serviceId': {
      $get: {
        input: { param: { serviceId: string } }
        output: Resource[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/features/config': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } }
  } & {
    '/import': {
      $post: { input: { form: SnapshotUpload }; output: {}; outputFormat: string; status: 201 }
    }
  } & {
    '/export': {
      $get: {
        input: { query: { serviceIds: unknown } }
        output: File
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/metrics/invocations/global': {
      $get: {
        input: { query: { day?: string } }
        output: DailyInvocationStatistic
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/metrics/conformance/aggregate': {
      $get: { input: {}; output: WeightedMetricValue[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/metrics/conformance/service/:serviceId': {
      $get: {
        input: { param: { serviceId: string } }
        output: TestConformanceMetric
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/metrics/invocations/top': {
      $get: {
        input: { query: { day?: string; limit?: unknown } }
        output: DailyInvocationStatistic[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/metrics/invocations/:serviceName/:serviceVersion': {
      $get: {
        input: { param: { serviceName: string; serviceVersion: string } } & {
          query: { day?: string }
        }
        output: DailyInvocationStatistic
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/metrics/invocations/global/latest': {
      $get: {
        input: { query: { limit?: unknown } }
        output: CounterMap
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/metrics/tests/latest': {
      $get: {
        input: { query: { limit?: unknown } }
        output: TestResultSummary[]
        outputFormat: 'json'
        status: 200
      }
    }
  },
  '/'
>
export default routes
