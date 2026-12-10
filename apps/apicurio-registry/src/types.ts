type AuthError = {
  detail?: string
  title: string
  status: number
  name?: string
  type?: string
  instance?: string
}
type Error = { message?: string; error_code?: number; detail?: string; name?: string }
type ArtifactTypeInfo = { name?: string }
type RuleType = 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
type Rule = { config: string; type?: RuleType }
type SystemInfo = { name?: string; description?: string; version?: string; builtOn?: string }
type SortOrder = 'asc' | 'desc'
type SortBy = 'name' | 'createdOn'
type ArtifactId = string
type ArtifactType = string
type ArtifactState = 'ENABLED' | 'DISABLED' | 'DEPRECATED'
type GroupId = string
type SearchedArtifact = {
  id: ArtifactId
  name?: string
  description?: string
  createdOn: string
  createdBy: string
  type: ArtifactType
  labels?: string[]
  state: ArtifactState
  modifiedOn?: string
  modifiedBy?: string
  groupId?: GroupId
}
type ArtifactSearchResults = { artifacts: SearchedArtifact[]; count: number }
type DownloadRef = { downloadId: string; href?: string }
type UpdateState = { state: ArtifactState }
type Version = string
type Properties = { [key: string]: string }
type VersionMetaData = {
  version: string
  name?: string
  description?: string
  createdBy: string
  createdOn: string
  type: ArtifactType
  globalId: bigint
  state?: ArtifactState
  id: ArtifactId
  labels?: string[]
  properties?: Properties
  groupId?: GroupId
  contentId: bigint
}
type EditableMetaData = {
  name?: string
  description?: string
  labels?: string[]
  properties?: Properties
}
type RoleType = 'READ_ONLY' | 'DEVELOPER' | 'ADMIN'
type RoleMapping = { principalId: string; role: RoleType; principalName?: string }
type UpdateRole = { role: RoleType }
type UserInfo = {
  username?: string
  displayName?: string
  admin?: boolean
  developer?: boolean
  viewer?: boolean
}
type ArtifactReference = { groupId: string; artifactId: string; version?: string; name: string }
type ReferenceType = 'OUTBOUND' | 'INBOUND'
type ConfigurationProperty = {
  name: string
  value: string
  type: string
  label: string
  description: string
}
type UpdateConfigurationProperty = { value: string }
type Limits = {
  maxTotalSchemasCount?: bigint
  maxSchemaSizeBytes?: bigint
  maxArtifactsCount?: bigint
  maxVersionsPerArtifactCount?: bigint
  maxArtifactPropertiesCount?: bigint
  maxPropertyKeySizeBytes?: bigint
  maxPropertyValueSizeBytes?: bigint
  maxArtifactLabelsCount?: bigint
  maxLabelSizeBytes?: bigint
  maxArtifactNameLengthChars?: bigint
  maxArtifactDescriptionLengthChars?: bigint
  maxRequestsPerSecondCount?: bigint
}
type ArtifactName = string
type EncodedArtifactName = string
type ArtifactDescription = string
type EncodedArtifactDescription = string
type ArtifactContent = { content: string; references: ArtifactReference[] }
type ArtifactMetaData = {
  name?: string
  description?: string
  createdBy: string
  createdOn: string
  modifiedBy: string
  modifiedOn: string
  id: ArtifactId
  version: string
  type: ArtifactType
  globalId: bigint
  state: ArtifactState
  labels?: string[]
  properties?: Properties
  groupId?: GroupId
  contentId: bigint
  references?: ArtifactReference[]
}
type IfExists = 'FAIL' | 'UPDATE' | 'RETURN' | 'RETURN_OR_UPDATE'
type RuleViolationCause = { description?: string; context?: string }
type RuleViolationError = { causes: RuleViolationCause[] } & Error
type SearchedVersion = {
  name?: string
  description?: string
  createdOn: string
  createdBy: string
  type: ArtifactType
  labels?: string[]
  state: ArtifactState
  globalId: bigint
  version: string
  properties?: Properties
  contentId: bigint
  references: ArtifactReference[]
}
type VersionSearchResults = { count: number; versions: SearchedVersion[] }
type ArtifactOwner = { owner?: string }
type GroupMetaData = {
  id: GroupId
  description: string
  createdBy: string
  createdOn: string
  modifiedBy: string
  modifiedOn: string
  properties: Properties
}
type SearchedGroup = {
  id: GroupId
  description: string
  createdOn: string
  createdBy: string
  modifiedOn: string
  modifiedBy: string
}
type GroupSearchResults = { groups: SearchedGroup[]; count: number }
type CreateGroupMetaData = { description?: string; properties?: Properties; id: string }
type Comment = { value: string; createdOn: string; createdBy: string; commentId: string }
type NewComment = { value: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/ids/globalIds/:globalId': {
      $get:
        | {
            input: { param: { globalId: unknown } } & { query: { dereference?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { globalId: unknown } } & { query: { dereference?: string } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { globalId: unknown } } & { query: { dereference?: string } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { globalId: unknown } } & { query: { dereference?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { globalId: unknown } } & { query: { dereference?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/artifactTypes': {
      $get:
        | { input: {}; output: ArtifactTypeInfo[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 401 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 403 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/rules': {
      $get:
        | { input: {}; output: RuleType[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 401 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 403 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
      $post:
        | { input: { json: Rule }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: Rule }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: Rule }; output: AuthError; outputFormat: 'json'; status: 401 }
        | { input: { json: Rule }; output: AuthError; outputFormat: 'json'; status: 403 }
        | { input: { json: Rule }; output: Error; outputFormat: 'json'; status: 409 }
        | { input: { json: Rule }; output: Error; outputFormat: 'json'; status: 500 }
      $delete:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 401 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 403 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/rules/:rule': {
      $get:
        | { input: { param: { rule: RuleType } }; output: Rule; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { rule: RuleType } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { rule: RuleType } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | { input: { param: { rule: RuleType } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { rule: RuleType } }; output: Error; outputFormat: 'json'; status: 500 }
      $put:
        | {
            input: { param: { rule: RuleType } } & { json: Rule }
            output: Rule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { rule: RuleType } } & { json: Rule }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { rule: RuleType } } & { json: Rule }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { rule: RuleType } } & { json: Rule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { rule: RuleType } } & { json: Rule }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { rule: RuleType } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { rule: RuleType } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { rule: RuleType } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | { input: { param: { rule: RuleType } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { rule: RuleType } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/system/info': {
      $get:
        | { input: {}; output: SystemInfo; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/search/artifacts': {
      $get:
        | {
            input: {
              query: {
                name?: string
                offset?: unknown
                limit?: unknown
                order?: SortOrder
                orderby?: SortBy
                labels?: unknown
                properties?: unknown
                description?: string
                group?: string
                globalId?: unknown
                contentId?: unknown
              }
            }
            output: ArtifactSearchResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                offset?: unknown
                limit?: unknown
                order?: SortOrder
                orderby?: SortBy
                labels?: unknown
                properties?: unknown
                description?: string
                group?: string
                globalId?: unknown
                contentId?: unknown
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                name?: string
                offset?: unknown
                limit?: unknown
                order?: SortOrder
                orderby?: SortBy
                labels?: unknown
                properties?: unknown
                description?: string
                group?: string
                globalId?: unknown
                contentId?: unknown
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                name?: string
                offset?: unknown
                limit?: unknown
                order?: SortOrder
                orderby?: SortBy
                labels?: unknown
                properties?: unknown
                description?: string
                group?: string
                globalId?: unknown
                contentId?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              query: {
                canonical?: string
                artifactType?: ArtifactType
                offset?: unknown
                limit?: unknown
                order?: 'asc' | 'desc'
                orderby?: 'name' | 'createdOn'
              }
            }
            output: ArtifactSearchResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                canonical?: string
                artifactType?: ArtifactType
                offset?: unknown
                limit?: unknown
                order?: 'asc' | 'desc'
                orderby?: 'name' | 'createdOn'
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                canonical?: string
                artifactType?: ArtifactType
                offset?: unknown
                limit?: unknown
                order?: 'asc' | 'desc'
                orderby?: 'name' | 'createdOn'
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                canonical?: string
                artifactType?: ArtifactType
                offset?: unknown
                limit?: unknown
                order?: 'asc' | 'desc'
                orderby?: 'name' | 'createdOn'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/export': {
      $get:
        | {
            input: { query: { forBrowser?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { forBrowser?: string } }
            output: DownloadRef
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { forBrowser?: string } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { forBrowser?: string } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { forBrowser?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/import': {
      $post:
        | {
            input: {
              header: {
                'X-Registry-Preserve-GlobalId'?: string
                'X-Registry-Preserve-ContentId'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: {
              header: {
                'X-Registry-Preserve-GlobalId'?: string
                'X-Registry-Preserve-ContentId'?: string
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              header: {
                'X-Registry-Preserve-GlobalId'?: string
                'X-Registry-Preserve-ContentId'?: string
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              header: {
                'X-Registry-Preserve-GlobalId'?: string
                'X-Registry-Preserve-ContentId'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/state': {
      $put:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: UpdateState }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: UpdateState }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: UpdateState }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: UpdateState }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: UpdateState }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: UpdateState }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/versions/:version/meta': {
      $get:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: VersionMetaData
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: EditableMetaData
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: EditableMetaData
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: EditableMetaData
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: EditableMetaData
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: EditableMetaData
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/versions/:version': {
      $get:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              query: { dereference?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              query: { dereference?: string }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              query: { dereference?: string }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              query: { dereference?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              query: { dereference?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: Error
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/versions/:version/state': {
      $put:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: UpdateState
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: UpdateState
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: UpdateState
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: UpdateState
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: UpdateState
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: UpdateState
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/rules': {
      $get:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: RuleType[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: Rule }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: Rule }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: Rule }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: Rule }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: Rule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: Rule }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/rules/:rule': {
      $get:
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            }
            output: Rule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            } & { json: Rule }
            output: Rule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            } & { json: Rule }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            } & { json: Rule }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            } & { json: Rule }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            } & { json: Rule }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                rule: 'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/roleMappings/:principalId': {
      $get:
        | {
            input: { param: { principalId: string } }
            output: RoleMapping
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { principalId: string } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { principalId: string } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { principalId: string } } & { json: UpdateRole }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { principalId: string } } & { json: UpdateRole }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { principalId: string } } & { json: UpdateRole }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { principalId: string } } & { json: UpdateRole }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { principalId: string } } & { json: UpdateRole }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { principalId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { principalId: string } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { principalId: string } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/roleMappings': {
      $get:
        | { input: {}; output: RoleMapping[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 401 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 403 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
      $post:
        | { input: { json: RoleMapping }; output: {}; outputFormat: string; status: 204 }
        | { input: { json: RoleMapping }; output: AuthError; outputFormat: 'json'; status: 401 }
        | { input: { json: RoleMapping }; output: AuthError; outputFormat: 'json'; status: 403 }
        | { input: { json: RoleMapping }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/users/me': {
      $get:
        | { input: {}; output: UserInfo; outputFormat: 'json'; status: 200 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 401 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 403 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/ids/contentHashes/:contentHash/references': {
      $get:
        | {
            input: { param: { contentHash: string } }
            output: ArtifactReference[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { contentHash: string } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { contentHash: string } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/ids/contentIds/:contentId/references': {
      $get:
        | {
            input: { param: { contentId: unknown } }
            output: ArtifactReference[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { contentId: unknown } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { contentId: unknown } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/ids/globalIds/:globalId/references': {
      $get:
        | {
            input: { param: { globalId: unknown } } & { query: { refType?: ReferenceType } }
            output: ArtifactReference[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { globalId: unknown } } & { query: { refType?: ReferenceType } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { globalId: unknown } } & { query: { refType?: ReferenceType } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/versions/:version/references': {
      $get:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              query: { refType?: ReferenceType }
            }
            output: ArtifactReference[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              query: { refType?: ReferenceType }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              query: { refType?: ReferenceType }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              query: { refType?: ReferenceType }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              query: { refType?: ReferenceType }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/config/properties': {
      $get:
        | { input: {}; output: ConfigurationProperty[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 401 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 403 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/config/properties/:propertyName': {
      $get:
        | {
            input: { param: { propertyName: string } }
            output: ConfigurationProperty
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { propertyName: string } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { propertyName: string } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { propertyName: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { propertyName: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { propertyName: string } } & { json: UpdateConfigurationProperty }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { propertyName: string } } & { json: UpdateConfigurationProperty }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { propertyName: string } } & { json: UpdateConfigurationProperty }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { propertyName: string } } & { json: UpdateConfigurationProperty }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { propertyName: string } } & { json: UpdateConfigurationProperty }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { propertyName: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { propertyName: string } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { propertyName: string } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { propertyName: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { propertyName: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/system/limits': {
      $get:
        | { input: {}; output: Limits; outputFormat: 'json'; status: 200 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 401 }
        | { input: {}; output: AuthError; outputFormat: 'json'; status: 403 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId': {
      $get:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { dereference?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { dereference?: string }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { dereference?: string }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { dereference?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { dereference?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
              }
            } & { json: ArtifactContent }
            output: ArtifactMetaData
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
              }
            } & { json: ArtifactContent }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
              }
            } & { json: ArtifactContent }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
              }
            } & { json: ArtifactContent }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
              }
            } & { json: ArtifactContent }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
              }
            } & { json: ArtifactContent }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts': {
      $get:
        | {
            input: { param: { groupId: GroupId } } & {
              query: { limit?: unknown; offset?: unknown; order?: SortOrder; orderby?: SortBy }
            }
            output: ArtifactSearchResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId } } & {
              query: { limit?: unknown; offset?: unknown; order?: SortOrder; orderby?: SortBy }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId } } & {
              query: { limit?: unknown; offset?: unknown; order?: SortOrder; orderby?: SortBy }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId } } & {
              query: { limit?: unknown; offset?: unknown; order?: SortOrder; orderby?: SortBy }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { groupId: GroupId } } & {
              query: { ifExists?: IfExists; canonical?: string }
            } & {
              header: {
                'X-Registry-ArtifactType'?: ArtifactType
                'X-Registry-ArtifactId'?: string
                'X-Registry-Version'?: Version
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Content-Hash'?: string
                'X-Registry-Hash-Algorithm'?: 'SHA256' | 'MD5'
              }
            } & { json: ArtifactContent }
            output: ArtifactMetaData
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId } } & {
              query: { ifExists?: IfExists; canonical?: string }
            } & {
              header: {
                'X-Registry-ArtifactType'?: ArtifactType
                'X-Registry-ArtifactId'?: string
                'X-Registry-Version'?: Version
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Content-Hash'?: string
                'X-Registry-Hash-Algorithm'?: 'SHA256' | 'MD5'
              }
            } & { json: ArtifactContent }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: GroupId } } & {
              query: { ifExists?: IfExists; canonical?: string }
            } & {
              header: {
                'X-Registry-ArtifactType'?: ArtifactType
                'X-Registry-ArtifactId'?: string
                'X-Registry-Version'?: Version
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Content-Hash'?: string
                'X-Registry-Hash-Algorithm'?: 'SHA256' | 'MD5'
              }
            } & { json: ArtifactContent }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId } } & {
              query: { ifExists?: IfExists; canonical?: string }
            } & {
              header: {
                'X-Registry-ArtifactType'?: ArtifactType
                'X-Registry-ArtifactId'?: string
                'X-Registry-Version'?: Version
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Content-Hash'?: string
                'X-Registry-Hash-Algorithm'?: 'SHA256' | 'MD5'
              }
            } & { json: ArtifactContent }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId } } & {
              query: { ifExists?: IfExists; canonical?: string }
            } & {
              header: {
                'X-Registry-ArtifactType'?: ArtifactType
                'X-Registry-ArtifactId'?: string
                'X-Registry-Version'?: Version
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Content-Hash'?: string
                'X-Registry-Hash-Algorithm'?: 'SHA256' | 'MD5'
              }
            } & { json: ArtifactContent }
            output: RuleViolationError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { groupId: GroupId } } & {
              query: { ifExists?: IfExists; canonical?: string }
            } & {
              header: {
                'X-Registry-ArtifactType'?: ArtifactType
                'X-Registry-ArtifactId'?: string
                'X-Registry-Version'?: Version
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Name-Encoded'?: EncodedArtifactName
                'X-Registry-Content-Hash'?: string
                'X-Registry-Hash-Algorithm'?: 'SHA256' | 'MD5'
              }
            } & { json: ArtifactContent }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { groupId: GroupId } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { groupId: GroupId } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/test': {
      $put:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: RuleViolationError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/versions': {
      $get:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: VersionSearchResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name-Encoded'?: EncodedArtifactName
              }
            } & { json: ArtifactContent }
            output: VersionMetaData
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name-Encoded'?: EncodedArtifactName
              }
            } & { json: ArtifactContent }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name-Encoded'?: EncodedArtifactName
              }
            } & { json: ArtifactContent }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name-Encoded'?: EncodedArtifactName
              }
            } & { json: ArtifactContent }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name-Encoded'?: EncodedArtifactName
              }
            } & { json: ArtifactContent }
            output: RuleViolationError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              header: {
                'X-Registry-Version'?: Version
                'X-Registry-Name'?: ArtifactName
                'X-Registry-Description'?: ArtifactDescription
                'X-Registry-Description-Encoded'?: EncodedArtifactDescription
                'X-Registry-Name-Encoded'?: EncodedArtifactName
              }
            } & { json: ArtifactContent }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/owner': {
      $get:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: ArtifactOwner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: ArtifactOwner }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: ArtifactOwner }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: ArtifactOwner }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: ArtifactOwner }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & { json: ArtifactOwner }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId': {
      $get:
        | {
            input: { param: { groupId: GroupId } }
            output: GroupMetaData
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { groupId: GroupId } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { groupId: GroupId } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups': {
      $get:
        | {
            input: {
              query: { limit?: unknown; offset?: unknown; order?: SortOrder; orderby?: SortBy }
            }
            output: GroupSearchResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { limit?: unknown; offset?: unknown; order?: SortOrder; orderby?: SortBy }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { limit?: unknown; offset?: unknown; order?: SortOrder; orderby?: SortBy }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { limit?: unknown; offset?: unknown; order?: SortOrder; orderby?: SortBy }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: CreateGroupMetaData }
            output: GroupMetaData
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: CreateGroupMetaData }; output: Error; outputFormat: 'json'; status: 400 }
        | {
            input: { json: CreateGroupMetaData }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateGroupMetaData }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | { input: { json: CreateGroupMetaData }; output: Error; outputFormat: 'json'; status: 409 }
        | { input: { json: CreateGroupMetaData }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/meta': {
      $get:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: ArtifactMetaData
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              json: EditableMetaData
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              json: EditableMetaData
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              json: EditableMetaData
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              json: EditableMetaData
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              json: EditableMetaData
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { canonical?: string }
            } & { json: ArtifactContent }
            output: VersionMetaData
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { canonical?: string }
            } & { json: ArtifactContent }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { canonical?: string }
            } & { json: ArtifactContent }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { canonical?: string }
            } & { json: ArtifactContent }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId } } & {
              query: { canonical?: string }
            } & { json: ArtifactContent }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/versions/:version/comments': {
      $get:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: Comment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: NewComment
            }
            output: Comment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: NewComment
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: NewComment
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: NewComment
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: GroupId; artifactId: ArtifactId; version: Version } } & {
              json: NewComment
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/groups/:groupId/artifacts/:artifactId/versions/:version/comments/:commentId': {
      $put:
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                version: Version
                commentId: string
              }
            } & { json: NewComment }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                version: Version
                commentId: string
              }
            } & { json: NewComment }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                version: Version
                commentId: string
              }
            } & { json: NewComment }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                version: Version
                commentId: string
              }
            } & { json: NewComment }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                version: Version
                commentId: string
              }
            } & { json: NewComment }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                version: Version
                commentId: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                version: Version
                commentId: string
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                version: Version
                commentId: string
              }
            }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                version: Version
                commentId: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                groupId: GroupId
                artifactId: ArtifactId
                version: Version
                commentId: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/ids/contentIds/:contentId': {
      $get:
        | {
            input: { param: { contentId: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { contentId: unknown } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { contentId: unknown } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { contentId: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { contentId: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/ids/contentHashes/:contentHash': {
      $get:
        | {
            input: { param: { contentHash: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { contentHash: string } }
            output: AuthError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { contentHash: string } }
            output: AuthError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { contentHash: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { contentHash: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
