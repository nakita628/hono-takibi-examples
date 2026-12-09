type SecurablePropertiesMap = { [key: string]: string }
type CreateCatalog = {
  name: string
  comment?: string
  properties?: SecurablePropertiesMap
  storage_root?: string
}
type CatalogInfo = {
  browse_only?: boolean
  name?: string
  comment?: string
  properties?: SecurablePropertiesMap
  owner?: string
  created_at?: bigint
  created_by?: string
  updated_at?: bigint
  updated_by?: string
  id?: string
  storage_root?: string
  storage_location?: string
}
type ListCatalogsResponse = { catalogs?: CatalogInfo[]; next_page_token?: string }
type UpdateCatalog = {
  owner?: string
  comment?: string
  properties?: SecurablePropertiesMap
  new_name?: string
}
type CreateSchema = {
  name: string
  catalog_name: string
  comment?: string
  properties?: SecurablePropertiesMap
  storage_root?: string
}
type SchemaInfo = {
  browse_only?: boolean
  name?: string
  catalog_name?: string
  comment?: string
  properties?: SecurablePropertiesMap
  full_name?: string
  owner?: string
  created_at?: bigint
  created_by?: string
  updated_at?: bigint
  updated_by?: string
  schema_id?: string
  storage_root?: string
  storage_location?: string
}
type ListSchemasResponse = { schemas?: SchemaInfo[]; next_page_token?: string }
type UpdateSchema = {
  owner?: string
  comment?: string
  properties?: SecurablePropertiesMap
  new_name?: string
}
type CreateStagingTable = { name: string; catalog_name: string; schema_name: string }
type StagingTableInfo = {
  name?: string
  catalog_name?: string
  schema_name?: string
  id?: string
  staging_location?: string
}
type TableType =
  | 'MANAGED'
  | 'EXTERNAL'
  | 'STREAMING_TABLE'
  | 'MATERIALIZED_VIEW'
  | 'METRIC_VIEW'
  | 'VIEW'
type DataSourceFormat = 'DELTA' | 'ICEBERG' | 'CSV' | 'JSON' | 'AVRO' | 'PARQUET' | 'ORC' | 'TEXT'
type ColumnTypeName =
  | 'BOOLEAN'
  | 'BYTE'
  | 'SHORT'
  | 'INT'
  | 'LONG'
  | 'FLOAT'
  | 'DOUBLE'
  | 'DATE'
  | 'TIMESTAMP'
  | 'TIMESTAMP_NTZ'
  | 'STRING'
  | 'BINARY'
  | 'DECIMAL'
  | 'INTERVAL'
  | 'ARRAY'
  | 'STRUCT'
  | 'MAP'
  | 'VARIANT'
  | 'CHAR'
  | 'NULL'
  | 'USER_DEFINED_TYPE'
  | 'TABLE_TYPE'
  | 'GEOMETRY'
  | 'GEOGRAPHY'
type ColumnInfo = {
  name?: string
  type_text?: string
  type_json?: string
  type_name?: ColumnTypeName
  type_precision?: number
  type_scale?: number
  type_interval_type?: string
  position?: number
  comment?: string
  nullable?: boolean
  partition_index?: number
}
type TableDependency = { table_full_name: string }
type FunctionDependency = { function_full_name: string }
type Dependency = { table?: TableDependency; function?: FunctionDependency }
type DependencyList = { dependencies?: Dependency[] }
type CreateTable = {
  name: string
  catalog_name: string
  schema_name: string
  table_type: TableType
  data_source_format?: DataSourceFormat
  columns: ColumnInfo[]
  storage_location?: string
  comment?: string
  properties?: SecurablePropertiesMap
  view_definition?: string
  view_dependencies?: DependencyList
}
type TableInfo = {
  browse_only?: boolean
  name?: string
  catalog_name?: string
  schema_name?: string
  table_type?: TableType
  data_source_format?: DataSourceFormat
  columns?: ColumnInfo[]
  storage_location?: string
  comment?: string
  properties?: SecurablePropertiesMap
  owner?: string
  created_at?: bigint
  created_by?: string
  updated_at?: bigint
  updated_by?: string
  table_id?: string
  view_definition?: string
  view_dependencies?: DependencyList
}
type ListTablesResponse = { tables?: TableInfo[]; next_page_token?: string }
type UpdateTable = {
  new_name?: string
  comment?: string
  properties?: { [key: string]: string }
  columns?: ColumnInfo[]
  view_definition?: string
  view_dependencies?: DependencyList
  owner?: string
}
type VolumeType = 'MANAGED' | 'EXTERNAL'
type CreateVolumeRequestContent = {
  catalog_name: string
  schema_name: string
  name: string
  volume_type: VolumeType
  comment?: string
  storage_location?: string
}
type VolumeInfo = {
  browse_only?: boolean
  catalog_name?: string
  schema_name?: string
  name?: string
  comment?: string
  owner?: string
  created_at?: bigint
  created_by?: string
  updated_at?: bigint
  updated_by?: string
  volume_id?: string
  volume_type?: VolumeType
  storage_location?: string
  full_name?: string
}
type ListVolumesResponseContent = { volumes?: VolumeInfo[]; next_page_token?: string }
type UpdateVolumeRequestContent = { owner?: string; comment?: string; new_name?: string }
type ModelVersionOperation =
  | 'UNKNOWN_MODEL_VERSION_OPERATION'
  | 'READ_MODEL_VERSION'
  | 'READ_WRITE_MODEL_VERSION'
type GenerateTemporaryModelVersionCredential = {
  catalog_name: string
  schema_name: string
  model_name: string
  version: bigint
  operation: ModelVersionOperation
}
type AwsCredentials = { access_key_id?: string; secret_access_key?: string; session_token?: string }
type S3CompatibleSettings = { endpoint?: string; region?: string; path_style_access?: boolean }
type ExternalLocationSettings = { s3_compatible?: S3CompatibleSettings }
type AzureUserDelegationSAS = { sas_token?: string }
type GcpOauthToken = { oauth_token?: string }
type TemporaryCredentials = {
  aws_temp_credentials?: AwsCredentials
  external_location_settings?: ExternalLocationSettings
  azure_user_delegation_sas?: AzureUserDelegationSAS
  gcp_oauth_token?: GcpOauthToken
  expiration_time?: bigint
  url?: string
}
type TableOperation = 'UNKNOWN_TABLE_OPERATION' | 'READ' | 'READ_WRITE'
type GenerateTemporaryTableCredential = { table_id: string; operation: TableOperation }
type VolumeOperation = 'UNKNOWN_VOLUME_OPERATION' | 'READ_VOLUME' | 'WRITE_VOLUME'
type GenerateTemporaryVolumeCredential = { volume_id: string; operation: VolumeOperation }
type FunctionParameterMode = 'IN'
type FunctionParameterType = 'PARAM' | 'COLUMN'
type FunctionParameterInfo = {
  name: string
  type_text: string
  type_json: string
  type_name: ColumnTypeName
  type_precision?: number
  type_scale?: number
  type_interval_type?: string
  position: number
  parameter_mode?: FunctionParameterMode
  parameter_type?: FunctionParameterType
  parameter_default?: string
  comment?: string
}
type FunctionParameterInfos = { parameters?: FunctionParameterInfo[] }
type CreateFunction = {
  name: string
  catalog_name: string
  schema_name: string
  input_params: FunctionParameterInfos
  data_type: ColumnTypeName
  full_data_type: string
  return_params?: FunctionParameterInfos
  routine_body: 'SQL' | 'EXTERNAL'
  routine_definition: string
  routine_dependencies?: DependencyList
  parameter_style: 'S'
  is_deterministic: boolean
  sql_data_access: 'CONTAINS_SQL' | 'READS_SQL_DATA' | 'NO_SQL'
  is_null_call: boolean
  security_type: 'DEFINER'
  specific_name: string
  comment?: string
  properties?: string
  external_language?: string
}
type CreateFunctionRequest = { function_info: CreateFunction }
type FunctionInfo = {
  browse_only?: boolean
  name?: string
  catalog_name?: string
  schema_name?: string
  input_params?: FunctionParameterInfos
  data_type?: ColumnTypeName
  full_data_type?: string
  return_params?: FunctionParameterInfos
  routine_body?: 'SQL' | 'EXTERNAL'
  routine_definition?: string
  routine_dependencies?: DependencyList
  parameter_style?: 'S'
  is_deterministic?: boolean
  sql_data_access?: 'CONTAINS_SQL' | 'READS_SQL_DATA' | 'NO_SQL'
  is_null_call?: boolean
  security_type?: 'DEFINER'
  specific_name?: string
  comment?: string
  properties?: string
  full_name?: string
  owner?: string
  created_at?: bigint
  created_by?: string
  updated_at?: bigint
  updated_by?: string
  function_id?: string
  external_language?: string
}
type ListFunctionsResponse = { functions?: FunctionInfo[]; next_page_token?: string }
type UpdateFunction = { owner: string }
type CreateRegisteredModel = {
  name: string
  catalog_name: string
  schema_name: string
  comment?: string
}
type RegisteredModelInfo = {
  browse_only?: boolean
  name?: string
  catalog_name?: string
  schema_name?: string
  storage_location?: string
  full_name?: string
  comment?: string
  owner?: string
  created_at?: bigint
  created_by?: string
  updated_at?: bigint
  updated_by?: string
  id?: string
}
type ListRegisteredModelsResponse = {
  registered_models?: RegisteredModelInfo[]
  next_page_token?: string
}
type UpdateRegisteredModel = { owner?: string; comment?: string; new_name?: string }
type CreateModelVersion = {
  model_name: string
  catalog_name: string
  schema_name: string
  source: string
  run_id?: string
  comment?: string
}
type ModelVersionStatus =
  | 'MODEL_VERSION_STATUS_UNKNOWN'
  | 'PENDING_REGISTRATION'
  | 'FAILED_REGISTRATION'
  | 'READY'
type ModelVersionInfo = {
  model_name?: string
  catalog_name?: string
  schema_name?: string
  version?: bigint
  source?: string
  run_id?: string
  status?: ModelVersionStatus
  storage_location?: string
  comment?: string
  created_at?: bigint
  created_by?: string
  updated_at?: bigint
  updated_by?: string
  id?: string
}
type ListModelVersionsResponse = { model_versions?: ModelVersionInfo[]; next_page_token?: string }
type UpdateModelVersion = { comment?: string }
type FinalizeModelVersion = { full_name: string; version: bigint }
type PathOperation =
  | 'UNKNOWN_PATH_OPERATION'
  | 'PATH_READ'
  | 'PATH_READ_WRITE'
  | 'PATH_CREATE_TABLE'
type GenerateTemporaryPathCredential = { url: string; operation: PathOperation }
type SecurableType =
  | 'metastore'
  | 'catalog'
  | 'schema'
  | 'table'
  | 'function'
  | 'volume'
  | 'registered_model'
  | 'external_location'
  | 'credential'
type Privilege =
  | 'CREATE CATALOG'
  | 'USE CATALOG'
  | 'CREATE SCHEMA'
  | 'USE SCHEMA'
  | 'CREATE TABLE'
  | 'SELECT'
  | 'MODIFY'
  | 'CREATE FUNCTION'
  | 'EXECUTE'
  | 'CREATE VOLUME'
  | 'READ VOLUME'
  | 'CREATE MODEL'
  | 'CREATE EXTERNAL LOCATION'
  | 'READ FILES'
  | 'WRITE FILES'
  | 'CREATE EXTERNAL TABLE'
  | 'CREATE EXTERNAL VOLUME'
  | 'CREATE MANAGED STORAGE'
  | 'CREATE STORAGE CREDENTIAL'
  | 'BROWSE'
  | 'MANAGE'
  | 'WRITE VOLUME'
  | 'CREATE MODEL VERSION'
  | 'READ METADATA'
type PrivilegeAssignment = { principal: string; privileges: Privilege[] }
type PermissionsList = { privilege_assignments: PrivilegeAssignment[] }
type PermissionsChange = { principal: string; add: Privilege[]; remove: Privilege[] }
type UpdatePermissions = { changes: PermissionsChange[] }
type GetMetastoreSummaryResponse = { metastore_id?: string }
type AwsIamRoleArn = string
type AwsIamRoleRequest = { role_arn: AwsIamRoleArn }
type S3CompatibleStsEndpoint = string
type S3CompatibleRoleArn = string
type S3CompatibleAccessKeyRequest = {
  access_key_id: string
  secret_access_key: string
  sts_endpoint?: S3CompatibleStsEndpoint
  role_arn?: S3CompatibleRoleArn
}
type GcpServiceAccountEmail = string
type GcpPrivateKeyId = string
type GcpServiceAccountKeyRequest = {
  email: GcpServiceAccountEmail
  private_key_id: GcpPrivateKeyId
  private_key: string
}
type CredentialPurpose = 'STORAGE'
type CreateCredentialRequest = {
  name: string
  comment?: string
  aws_iam_role?: AwsIamRoleRequest
  s3_compatible_access_key?: S3CompatibleAccessKeyRequest
  gcp_service_account_key?: GcpServiceAccountKeyRequest
  purpose: CredentialPurpose
}
type AwsIamRoleResponse = {
  role_arn: AwsIamRoleArn
  unity_catalog_iam_arn?: string
  external_id?: string
}
type S3CompatibleAccessKeyResponse = {
  access_key_id: string
  sts_endpoint?: S3CompatibleStsEndpoint
  role_arn?: S3CompatibleRoleArn
}
type GcpServiceAccountKeyResponse = {
  email: GcpServiceAccountEmail
  private_key_id: GcpPrivateKeyId
}
type CredentialInfo = {
  name?: string
  aws_iam_role?: AwsIamRoleResponse
  s3_compatible_access_key?: S3CompatibleAccessKeyResponse
  gcp_service_account_key?: GcpServiceAccountKeyResponse
  comment?: string
  owner?: string
  full_name?: string
  id?: string
  created_at?: bigint
  created_by?: string
  updated_at?: bigint
  updated_by?: string
  purpose?: CredentialPurpose
}
type ListCredentialsResponse = { credentials?: CredentialInfo[]; next_page_token?: string }
type UpdateCredentialRequest = {
  comment?: string
  owner?: string
  aws_iam_role?: AwsIamRoleRequest
  s3_compatible_access_key?: S3CompatibleAccessKeyRequest
  new_name?: string
}
type S3CompatibleEndpoint = string
type S3PathStyleAccess = boolean
type CreateExternalLocation = {
  name: string
  url: string
  credential_name: string
  endpoint?: S3CompatibleEndpoint
  path_style_access?: S3PathStyleAccess
  comment?: string
}
type ExternalLocationInfo = {
  browse_only?: boolean
  name?: string
  id?: string
  url?: string
  credential_name?: string
  comment?: string
  owner?: string
  credential_id?: string
  endpoint?: S3CompatibleEndpoint
  path_style_access?: S3PathStyleAccess
  created_at?: bigint
  created_by?: string
  updated_at?: bigint
  updated_by?: string
}
type ListExternalLocationsResponse = {
  external_locations?: ExternalLocationInfo[]
  next_page_token?: string
}
type UpdateExternalLocation = {
  url?: string
  credential_name?: string
  endpoint?: S3CompatibleEndpoint
  path_style_access?: boolean
  comment?: string
  owner?: string
  new_name?: string
  force?: boolean
}
type DeltaGetCommits = {
  table_id: string
  table_uri: string
  start_version: bigint
  end_version?: bigint
}
type DeltaCommitInfo = {
  version: bigint
  timestamp: bigint
  file_name: string
  file_size: bigint
  file_modification_timestamp: bigint
}
type DeltaGetCommitsResponse = { commits: DeltaCommitInfo[]; latest_table_version: bigint }
type ColumnInfos = { columns?: ColumnInfo[] }
type DeltaCommitMetadataProperties = { properties?: SecurablePropertiesMap }
type DeltaMetadata = {
  description?: string
  schema?: ColumnInfos
  properties?: DeltaCommitMetadataProperties
}
type DeltaUniformIceberg = {
  metadata_location: string
  converted_delta_version: bigint
  converted_delta_timestamp: string
  base_converted_delta_version?: bigint
}
type DeltaUniform = { iceberg: DeltaUniformIceberg }
type DeltaCommit = {
  table_id: string
  table_uri: string
  commit_info?: DeltaCommitInfo
  latest_backfilled_version?: bigint
  metadata?: DeltaMetadata
  uniform?: DeltaUniform
}
type DeltaCommitResponse = { [key: string]: unknown }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/catalogs': {
      $post: {
        input: { json: CreateCatalog }
        output: CatalogInfo
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { query: { page_token?: string; max_results?: unknown; include_browse?: string } }
        output: ListCatalogsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/catalogs/:name': {
      $get: {
        input: { param: { name: string } } & { query: { include_browse?: string } }
        output: CatalogInfo
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { name: string } } & { json: UpdateCatalog }
        output: CatalogInfo
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { name: string } } & { query: { force?: string } }
        output: any
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/schemas': {
      $post: {
        input: { json: CreateSchema }
        output: SchemaInfo
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: {
          query: {
            catalog_name: string
            max_results?: unknown
            page_token?: string
            include_browse?: string
          }
        }
        output: ListSchemasResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/schemas/:full_name': {
      $get: {
        input: { param: { full_name: string } } & { query: { include_browse?: string } }
        output: SchemaInfo
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { full_name: string } } & { json: UpdateSchema }
        output: SchemaInfo
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { full_name: string } } & { query: { force?: string } }
        output: any
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/staging-tables': {
      $post: {
        input: { json: CreateStagingTable }
        output: StagingTableInfo
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tables': {
      $post: { input: { json: CreateTable }; output: TableInfo; outputFormat: 'json'; status: 200 }
      $get: {
        input: {
          query: {
            catalog_name: string
            schema_name: string
            max_results?: unknown
            page_token?: string
            include_browse?: string
          }
        }
        output: ListTablesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tables/:full_name': {
      $get: {
        input: { param: { full_name: string } } & {
          query: {
            read_streaming_table_as_managed?: string
            read_materialized_view_as_managed?: string
            include_browse?: string
          }
        }
        output: TableInfo
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { full_name: string } } & { json: UpdateTable }
        output: TableInfo
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { full_name: string } }
        output: any
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/volumes': {
      $post: {
        input: { json: CreateVolumeRequestContent }
        output: VolumeInfo
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: {
          query: {
            catalog_name: string
            schema_name: string
            max_results?: unknown
            page_token?: string
            include_browse?: string
          }
        }
        output: ListVolumesResponseContent
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/volumes/:name': {
      $get: {
        input: { param: { name: string } } & { query: { include_browse?: string } }
        output: VolumeInfo
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { name: string } } & { json: UpdateVolumeRequestContent }
        output: VolumeInfo
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { name: string } }
        output: any
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/temporary-model-version-credentials': {
      $post: {
        input: { json: GenerateTemporaryModelVersionCredential }
        output: TemporaryCredentials
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/temporary-table-credentials': {
      $post: {
        input: { json: GenerateTemporaryTableCredential }
        output: TemporaryCredentials
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/temporary-volume-credentials': {
      $post: {
        input: { json: GenerateTemporaryVolumeCredential }
        output: TemporaryCredentials
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/functions': {
      $post: {
        input: { json: CreateFunctionRequest }
        output: FunctionInfo
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: {
          query: {
            catalog_name: string
            schema_name: string
            max_results?: unknown
            page_token?: string
            include_browse?: string
          }
        }
        output: ListFunctionsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/functions/:name': {
      $get: {
        input: { param: { name: string } } & { query: { include_browse?: string } }
        output: FunctionInfo
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { name: string } } & { json: UpdateFunction }
        output: FunctionInfo
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { name: string } }
        output: any
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/models': {
      $post: {
        input: { json: CreateRegisteredModel }
        output: RegisteredModelInfo
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: {
          query: {
            catalog_name?: string
            schema_name?: string
            max_results?: unknown
            page_token?: string
            include_browse?: string
          }
        }
        output: ListRegisteredModelsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/models/:full_name': {
      $get: {
        input: { param: { full_name: string } } & { query: { include_browse?: string } }
        output: RegisteredModelInfo
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { full_name: string } } & { json: UpdateRegisteredModel }
        output: RegisteredModelInfo
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { full_name: string } } & { query: { force?: string } }
        output: any
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/models/versions': {
      $post: {
        input: { json: CreateModelVersion }
        output: ModelVersionInfo
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/models/:full_name/versions': {
      $get: {
        input: { param: { full_name: string } } & {
          query: { max_results?: unknown; page_token?: string }
        }
        output: ListModelVersionsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/models/:full_name/versions/:version': {
      $get: {
        input: { param: { full_name: string; version: unknown } }
        output: ModelVersionInfo
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { full_name: string; version: unknown } } & { json: UpdateModelVersion }
        output: ModelVersionInfo
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { full_name: string; version: unknown } }
        output: any
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/models/:full_name/versions/:version/finalize': {
      $patch: {
        input: { param: { full_name: string; version: unknown } } & { json: FinalizeModelVersion }
        output: ModelVersionInfo
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/temporary-path-credentials': {
      $post: {
        input: { json: GenerateTemporaryPathCredential }
        output: TemporaryCredentials
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/permissions/:securable_type/:full_name': {
      $get: {
        input: { param: { securable_type: SecurableType; full_name: string } } & {
          query: { principal?: string }
        }
        output: PermissionsList
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { securable_type: SecurableType; full_name: string } } & {
          json: UpdatePermissions
        }
        output: PermissionsList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/metastore_summary': {
      $get: { input: {}; output: GetMetastoreSummaryResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/credentials': {
      $post: {
        input: { json: CreateCredentialRequest }
        output: CredentialInfo
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: {
          query: { max_results?: unknown; page_token?: string; purpose?: CredentialPurpose }
        }
        output: ListCredentialsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/credentials/:name': {
      $get: {
        input: { param: { name: string } }
        output: CredentialInfo
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { name: string } } & { json: UpdateCredentialRequest }
        output: CredentialInfo
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { name: string } } & { query: { force?: string } }
        output: any
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/external-locations': {
      $post: {
        input: { json: CreateExternalLocation }
        output: ExternalLocationInfo
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { query: { max_results?: unknown; page_token?: string; include_browse?: string } }
        output: ListExternalLocationsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/external-locations/:name': {
      $get: {
        input: { param: { name: string } } & { query: { include_browse?: string } }
        output: ExternalLocationInfo
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { name: string } } & { query: { force?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
      $patch: {
        input: { param: { name: string } } & { json: UpdateExternalLocation }
        output: ExternalLocationInfo
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/delta/preview/commits': {
      $get:
        | {
            input: { json: DeltaGetCommits }
            output: DeltaGetCommitsResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: DeltaGetCommits }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: DeltaGetCommits }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: DeltaGetCommits }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: DeltaGetCommits }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: DeltaGetCommits }; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: { json: DeltaCommit }
            output: DeltaCommitResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: DeltaCommit }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: DeltaCommit }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: DeltaCommit }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: DeltaCommit }; output: {}; outputFormat: string; status: 404 }
        | { input: { json: DeltaCommit }; output: {}; outputFormat: string; status: 409 }
        | { input: { json: DeltaCommit }; output: {}; outputFormat: string; status: 429 }
        | { input: { json: DeltaCommit }; output: {}; outputFormat: string; status: 500 }
        | { input: { json: DeltaCommit }; output: {}; outputFormat: string; status: 501 }
    }
  },
  '/'
>
export default routes
