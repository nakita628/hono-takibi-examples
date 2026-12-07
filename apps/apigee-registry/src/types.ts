type Api = {
  name?: string
  displayName?: string
  description?: string
  createTime?: string
  updateTime?: string
  availability?: string
  recommendedVersion?: string
  recommendedDeployment?: string
  labels?: { [key: string]: string }
  annotations?: { [key: string]: string }
}
type ListApisResponse = { apis?: Api[]; nextPageToken?: string }
type GoogleProtobufAny = { '@type'?: string }
type Status = { code?: number; message?: string; details?: GoogleProtobufAny[] }
type ApiDeployment = {
  name?: string
  displayName?: string
  description?: string
  revisionId?: string
  createTime?: string
  revisionCreateTime?: string
  revisionUpdateTime?: string
  apiSpecRevision?: string
  endpointUri?: string
  externalChannelUri?: string
  intendedAudience?: string
  accessGuidance?: string
  labels?: { [key: string]: string }
  annotations?: { [key: string]: string }
}
type ListApiDeploymentsResponse = { apiDeployments?: ApiDeployment[]; nextPageToken?: string }
type ListApiDeploymentRevisionsResponse = {
  apiDeployments?: ApiDeployment[]
  nextPageToken?: string
}
type RollbackApiDeploymentRequest = { name: string; revisionId: string }
type TagApiDeploymentRevisionRequest = { name: string; tag: string }
type ApiVersion = {
  name?: string
  displayName?: string
  description?: string
  createTime?: string
  updateTime?: string
  state?: string
  labels?: { [key: string]: string }
  annotations?: { [key: string]: string }
}
type ListApiVersionsResponse = { apiVersions?: ApiVersion[]; nextPageToken?: string }
type ApiSpec = {
  name?: string
  filename?: string
  description?: string
  revisionId?: string
  createTime?: string
  revisionCreateTime?: string
  revisionUpdateTime?: string
  mimeType?: string
  sizeBytes?: number
  hash?: string
  sourceUri?: string
  contents?: string
  labels?: { [key: string]: string }
  annotations?: { [key: string]: string }
}
type ListApiSpecsResponse = { apiSpecs?: ApiSpec[]; nextPageToken?: string }
type ListApiSpecRevisionsResponse = { apiSpecs?: ApiSpec[]; nextPageToken?: string }
type RollbackApiSpecRequest = { name: string; revisionId: string }
type TagApiSpecRevisionRequest = { name: string; tag: string }
type Artifact = {
  name?: string
  createTime?: string
  updateTime?: string
  mimeType?: string
  sizeBytes?: number
  hash?: string
  contents?: string
}
type ListArtifactsResponse = { artifacts?: Artifact[]; nextPageToken?: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v1/projects/:project/locations/:location/apis': {
      $get:
        | {
            input: { param: { project: string; location: string } } & {
              query: { pageSize?: unknown; pageToken?: string; filter?: string }
            }
            output: ListApisResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string } } & {
              query: { pageSize?: unknown; pageToken?: string; filter?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { project: string; location: string } } & {
              query: { apiId?: string }
            } & { json: Api }
            output: Api
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string } } & {
              query: { apiId?: string }
            } & { json: Api }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api': {
      $get:
        | {
            input: { param: { project: string; location: string; api: string } }
            output: Api
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string; api: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { force?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { force?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { updateMask?: string; allowMissing?: string }
            } & { json: Api }
            output: Api
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { updateMask?: string; allowMissing?: string }
            } & { json: Api }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/deployments': {
      $get:
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { pageSize?: unknown; pageToken?: string; filter?: string }
            }
            output: ListApiDeploymentsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { pageSize?: unknown; pageToken?: string; filter?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { apiDeploymentId?: string }
            } & { json: ApiDeployment }
            output: ApiDeployment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { apiDeploymentId?: string }
            } & { json: ApiDeployment }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment': {
      $get:
        | {
            input: { param: { project: string; location: string; api: string; deployment: string } }
            output: ApiDeployment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string; api: string; deployment: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: {
              param: { project: string; location: string; api: string; deployment: string }
            } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { project: string; location: string; api: string; deployment: string }
            } & { query: { force?: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: {
              param: { project: string; location: string; api: string; deployment: string }
            } & { query: { updateMask?: string; allowMissing?: string } } & { json: ApiDeployment }
            output: ApiDeployment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { project: string; location: string; api: string; deployment: string }
            } & { query: { updateMask?: string; allowMissing?: string } } & { json: ApiDeployment }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:deleteRevision': {
      $delete:
        | {
            input: { param: { project: string; location: string; api: string; deployment: string } }
            output: ApiDeployment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string; api: string; deployment: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:listRevisions': {
      $get:
        | {
            input: {
              param: { project: string; location: string; api: string; deployment: string }
            } & { query: { pageSize?: unknown; pageToken?: string } }
            output: ListApiDeploymentRevisionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { project: string; location: string; api: string; deployment: string }
            } & { query: { pageSize?: unknown; pageToken?: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:rollback': {
      $post:
        | {
            input: {
              param: { project: string; location: string; api: string; deployment: string }
            } & { json: RollbackApiDeploymentRequest }
            output: ApiDeployment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { project: string; location: string; api: string; deployment: string }
            } & { json: RollbackApiDeploymentRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:tagRevision': {
      $post:
        | {
            input: {
              param: { project: string; location: string; api: string; deployment: string }
            } & { json: TagApiDeploymentRevisionRequest }
            output: ApiDeployment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { project: string; location: string; api: string; deployment: string }
            } & { json: TagApiDeploymentRevisionRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/versions': {
      $get:
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { pageSize?: unknown; pageToken?: string; filter?: string }
            }
            output: ListApiVersionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { pageSize?: unknown; pageToken?: string; filter?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { apiVersionId?: string }
            } & { json: ApiVersion }
            output: ApiVersion
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string; api: string } } & {
              query: { apiVersionId?: string }
            } & { json: ApiVersion }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version': {
      $get:
        | {
            input: { param: { project: string; location: string; api: string; version: string } }
            output: ApiVersion
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string; api: string; version: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: {
              param: { project: string; location: string; api: string; version: string }
            } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { project: string; location: string; api: string; version: string }
            } & { query: { force?: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: {
              param: { project: string; location: string; api: string; version: string }
            } & { query: { updateMask?: string; allowMissing?: string } } & { json: ApiVersion }
            output: ApiVersion
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { project: string; location: string; api: string; version: string }
            } & { query: { updateMask?: string; allowMissing?: string } } & { json: ApiVersion }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs': {
      $get:
        | {
            input: {
              param: { project: string; location: string; api: string; version: string }
            } & { query: { pageSize?: unknown; pageToken?: string; filter?: string } }
            output: ListApiSpecsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { project: string; location: string; api: string; version: string }
            } & { query: { pageSize?: unknown; pageToken?: string; filter?: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              param: { project: string; location: string; api: string; version: string }
            } & { query: { apiSpecId?: string } } & { json: ApiSpec }
            output: ApiSpec
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { project: string; location: string; api: string; version: string }
            } & { query: { apiSpecId?: string } } & { json: ApiSpec }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec': {
      $get:
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            }
            output: ApiSpec
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            } & { query: { force?: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            } & { query: { updateMask?: string; allowMissing?: string } } & { json: ApiSpec }
            output: ApiSpec
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            } & { query: { updateMask?: string; allowMissing?: string } } & { json: ApiSpec }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:deleteRevision': {
      $delete:
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            }
            output: ApiSpec
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:getContents': {
      $get:
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:listRevisions': {
      $get:
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            } & { query: { pageSize?: unknown; pageToken?: string } }
            output: ListApiSpecRevisionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            } & { query: { pageSize?: unknown; pageToken?: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:rollback': {
      $post:
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            } & { json: RollbackApiSpecRequest }
            output: ApiSpec
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            } & { json: RollbackApiSpecRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:tagRevision': {
      $post:
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            } & { json: TagApiSpecRevisionRequest }
            output: ApiSpec
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                project: string
                location: string
                api: string
                version: string
                spec: string
              }
            } & { json: TagApiSpecRevisionRequest }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/artifacts': {
      $get:
        | {
            input: { param: { project: string; location: string } } & {
              query: { pageSize?: unknown; pageToken?: string; filter?: string }
            }
            output: ListArtifactsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string } } & {
              query: { pageSize?: unknown; pageToken?: string; filter?: string }
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { project: string; location: string } } & {
              query: { artifactId?: string }
            } & { json: Artifact }
            output: Artifact
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string } } & {
              query: { artifactId?: string }
            } & { json: Artifact }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/artifacts/:artifact': {
      $get:
        | {
            input: { param: { project: string; location: string; artifact: string } }
            output: Artifact
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string; artifact: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { project: string; location: string; artifact: string } } & {
              json: Artifact
            }
            output: Artifact
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project: string; location: string; artifact: string } } & {
              json: Artifact
            }
            output: Status
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { project: string; location: string; artifact: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { project: string; location: string; artifact: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/projects/:project/locations/:location/artifacts/:artifact:getContents': {
      $get:
        | {
            input: { param: { project: string; location: string; artifact: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { project: string; location: string; artifact: string } }
            output: Status
            outputFormat: 'json'
            status: 200
          }
    }
  },
  '/'
>
export default routes
