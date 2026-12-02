type Application = { name: string; url?: string }
type ApplicationOutput = {
  data: {
    name: string
    url: string
    _id: string
    status: 'development' | 'published'
    createdAt: string
    updatedAt: string
    version: string
    tenantId?: string
    lockedBy?: { [key: string]: unknown }
  }
}
type DeploymentOutput = { data: { _id: string; status: 'SUCCESS' | 'FAILURE'; appUrl: string } }
type AppExport = { encryptPassword: string; excludeRows: boolean }
type NameSearch = { name: string }
type ApplicationSearch = {
  data: {
    name: string
    url: string
    _id: string
    status: 'development' | 'published'
    createdAt: string
    updatedAt: string
    version: string
    tenantId?: string
    lockedBy?: { [key: string]: unknown }
  }[]
}
type ExecuteQuery = {
  parameters?: { [key: string]: any }
  pagination?: { page?: string; limit?: number }
}
type ExecuteQueryOutput = {
  data: { [key: string]: unknown }[]
  extra?: { headers?: { [key: string]: unknown }; raw?: string }
  pagination?: { [key: string]: unknown }
}
type QuerySearch = {
  data: {
    _id: string
    datasourceId?: string
    parameters?: string[]
    fields?: { [key: string]: unknown }
    queryVerb?: 'create' | 'read' | 'update' | 'delete'
    name: string
    schema: { [key: string]: unknown }
    transformer?: string
    readable?: boolean
  }[]
}
type RolesAssign = {
  appBuilder?: { appId: string }
  builder?: boolean
  admin?: boolean
  role?: { roleId: string; appId: string }
  userIds: string[]
}
type RolesOutput = { data: { userIds: string[] } }
type RolesUnAssign = {
  appBuilder?: { appId: string }
  builder?: boolean
  admin?: boolean
  role?: { roleId: string; appId: string }
  userIds: string[]
}
type Row = { [key: string]: any }
type RowOutput = { data: { _id: string; tableId: string } }
type RowSearch = {
  query: {
    allOr?: boolean
    string?: { [key: string]: string }
    fuzzy?: { [key: string]: unknown }
    range?: { [key: string]: unknown }
    equal?: { [key: string]: unknown }
    notEqual?: { [key: string]: unknown }
    empty?: { [key: string]: unknown }
    notEmpty?: { [key: string]: unknown }
    oneOf?: { [key: string]: unknown }
    contains?: { [key: string]: unknown }
    notContains?: { [key: string]: unknown }
    containsAny?: { [key: string]: unknown }
  }
  paginate?: boolean
  bookmark?: string | number
  limit?: number
  sort?: { order?: 'ascending' | 'descending'; column?: string; type?: 'string' | 'number' }
}
type SearchOutput = {
  data: { [key: string]: unknown }[]
  bookmark?: string | number
  hasNextPage?: boolean
}
type Table = {
  name: string
  primaryDisplay?: string
  schema: {
    [key: string]:
      | {
          type?: 'link'
          constraints?: {
            type?: string
            presence?: boolean | { allowEmpty?: boolean }
            inclusion?: any[]
          }
          name?: string
          autocolumn?: boolean
          width?: number
          fieldName?: string
          tableId?: string
          relationshipType?: 'one-to-many' | 'many-to-one' | 'many-to-many'
          through?: string
          foreignKey?: string
          throughFrom?: string
          throughTo?: string
        }
      | {
          type?: 'formula'
          constraints?: {
            type?: string
            presence?: boolean | { allowEmpty?: boolean }
            inclusion?: any[]
          }
          name?: string
          autocolumn?: boolean
          width?: number
          formula?: string
          formulaType?: 'static' | 'dynamic'
        }
      | {
          type?:
            | 'string'
            | 'longform'
            | 'options'
            | 'number'
            | 'boolean'
            | 'array'
            | 'datetime'
            | 'attachment'
            | 'attachment_single'
            | 'auto'
            | 'ai'
            | 'json'
            | 'internal'
            | 'barcodeqr'
            | 'signature_single'
            | 'bigint'
            | 'bb_reference'
            | 'bb_reference_single'
          constraints?: {
            type?: string
            presence?: boolean | { allowEmpty?: boolean }
            inclusion?: any[]
          }
          name?: string
          autocolumn?: boolean
          width?: number
        }
  }
}
type TableOutput = {
  data: {
    name: string
    primaryDisplay?: string
    schema: {
      [key: string]:
        | {
            type?: 'link'
            constraints?: {
              type?: string
              presence?: boolean | { allowEmpty?: boolean }
              inclusion?: any[]
            }
            name?: string
            autocolumn?: boolean
            width?: number
            fieldName?: string
            tableId?: string
            relationshipType?: 'one-to-many' | 'many-to-one' | 'many-to-many'
            through?: string
            foreignKey?: string
            throughFrom?: string
            throughTo?: string
          }
        | {
            type?: 'formula'
            constraints?: {
              type?: string
              presence?: boolean | { allowEmpty?: boolean }
              inclusion?: any[]
            }
            name?: string
            autocolumn?: boolean
            width?: number
            formula?: string
            formulaType?: 'static' | 'dynamic'
          }
        | {
            type?:
              | 'string'
              | 'longform'
              | 'options'
              | 'number'
              | 'boolean'
              | 'array'
              | 'datetime'
              | 'attachment'
              | 'attachment_single'
              | 'auto'
              | 'ai'
              | 'json'
              | 'internal'
              | 'barcodeqr'
              | 'signature_single'
              | 'bigint'
              | 'bb_reference'
              | 'bb_reference_single'
            constraints?: {
              type?: string
              presence?: boolean | { allowEmpty?: boolean }
              inclusion?: any[]
            }
            name?: string
            autocolumn?: boolean
            width?: number
          }
    }
    _id: string
  }
}
type TableSearch = {
  data: {
    name: string
    primaryDisplay?: string
    schema: {
      [key: string]:
        | {
            type?: 'link'
            constraints?: {
              type?: string
              presence?: boolean | { allowEmpty?: boolean }
              inclusion?: any[]
            }
            name?: string
            autocolumn?: boolean
            width?: number
            fieldName?: string
            tableId?: string
            relationshipType?: 'one-to-many' | 'many-to-one' | 'many-to-many'
            through?: string
            foreignKey?: string
            throughFrom?: string
            throughTo?: string
          }
        | {
            type?: 'formula'
            constraints?: {
              type?: string
              presence?: boolean | { allowEmpty?: boolean }
              inclusion?: any[]
            }
            name?: string
            autocolumn?: boolean
            width?: number
            formula?: string
            formulaType?: 'static' | 'dynamic'
          }
        | {
            type?:
              | 'string'
              | 'longform'
              | 'options'
              | 'number'
              | 'boolean'
              | 'array'
              | 'datetime'
              | 'attachment'
              | 'attachment_single'
              | 'auto'
              | 'ai'
              | 'json'
              | 'internal'
              | 'barcodeqr'
              | 'signature_single'
              | 'bigint'
              | 'bb_reference'
              | 'bb_reference_single'
            constraints?: {
              type?: string
              presence?: boolean | { allowEmpty?: boolean }
              inclusion?: any[]
            }
            name?: string
            autocolumn?: boolean
            width?: number
          }
    }
    _id: string
  }[]
}
type User = {
  email: string
  password?: string
  status?: 'active'
  firstName?: string
  lastName?: string
  forceResetPassword?: boolean
  builder?: { global?: boolean }
  admin?: { global?: boolean }
  roles?: { [key: string]: string }
  userGroups?: string[]
}
type UserOutput = {
  data: {
    email: string
    password?: string
    status?: 'active'
    firstName?: string
    lastName?: string
    forceResetPassword?: boolean
    builder?: { global?: boolean }
    admin?: { global?: boolean }
    roles?: { [key: string]: string }
    userGroups?: string[]
    _id: string
  }
}
type UserSearch = {
  data: {
    email: string
    password?: string
    status?: 'active'
    firstName?: string
    lastName?: string
    forceResetPassword?: boolean
    builder?: { global?: boolean }
    admin?: { global?: boolean }
    roles?: { [key: string]: string }
    userGroups?: string[]
    _id: string
  }[]
}
type View = {
  name: string
  tableId: string
  type?: 'calculation'
  primaryDisplay?: string
  query?: {
    logicalOperator?: 'all' | 'any'
    onEmptyFilter?: 'all' | 'none'
    groups?: {
      logicalOperator?: 'all' | 'any'
      filters?: {
        operator?:
          | 'equal'
          | 'notEqual'
          | 'empty'
          | 'notEmpty'
          | 'fuzzy'
          | 'string'
          | 'contains'
          | 'notContains'
          | 'containsAny'
          | 'oneOf'
          | 'notOneOf'
          | 'range'
        field?: string
        value?: string | number | boolean | { [key: string]: unknown } | any[]
      }[]
      groups?: {
        logicalOperator?: 'all' | 'any'
        filters?: {
          operator?:
            | 'equal'
            | 'notEqual'
            | 'empty'
            | 'notEmpty'
            | 'fuzzy'
            | 'string'
            | 'contains'
            | 'notContains'
            | 'containsAny'
            | 'oneOf'
            | 'notOneOf'
            | 'range'
          field?: string
          value?: string | number | boolean | { [key: string]: unknown } | any[]
        }[]
      }[]
    }[]
  }
  sort?:
    | { field: string; order?: 'ascending' | 'descending'; type?: 'string' | 'number' }
    | { field: string; order?: 'ascending' | 'descending'; type?: 'string' | 'number' }[]
  schema: {
    [key: string]:
      | {
          visible?: boolean
          readonly?: boolean
          order?: number
          width?: number
          column?: { readonly?: boolean }[]
        }
      | {
          calculationType?: 'sum' | 'avg' | 'count' | 'min' | 'max'
          field?: string
          distinct?: boolean
        }
  }
}
type ViewOutput = {
  data: {
    name: string
    tableId: string
    type?: 'calculation'
    primaryDisplay?: string
    query?: {
      logicalOperator?: 'all' | 'any'
      onEmptyFilter?: 'all' | 'none'
      groups?: {
        logicalOperator?: 'all' | 'any'
        filters?: {
          operator?:
            | 'equal'
            | 'notEqual'
            | 'empty'
            | 'notEmpty'
            | 'fuzzy'
            | 'string'
            | 'contains'
            | 'notContains'
            | 'containsAny'
            | 'oneOf'
            | 'notOneOf'
            | 'range'
          field?: string
          value?: string | number | boolean | { [key: string]: unknown } | any[]
        }[]
        groups?: {
          logicalOperator?: 'all' | 'any'
          filters?: {
            operator?:
              | 'equal'
              | 'notEqual'
              | 'empty'
              | 'notEmpty'
              | 'fuzzy'
              | 'string'
              | 'contains'
              | 'notContains'
              | 'containsAny'
              | 'oneOf'
              | 'notOneOf'
              | 'range'
            field?: string
            value?: string | number | boolean | { [key: string]: unknown } | any[]
          }[]
        }[]
      }[]
    }
    sort?:
      | { field: string; order?: 'ascending' | 'descending'; type?: 'string' | 'number' }
      | { field: string; order?: 'ascending' | 'descending'; type?: 'string' | 'number' }[]
    schema: {
      [key: string]:
        | {
            visible?: boolean
            readonly?: boolean
            order?: number
            width?: number
            column?: { readonly?: boolean }[]
          }
        | {
            calculationType?: 'sum' | 'avg' | 'count' | 'min' | 'max'
            field?: string
            distinct?: boolean
          }
    }
    id: string
  }
}
type ViewSearch = {
  data: {
    name: string
    tableId: string
    type?: 'calculation'
    primaryDisplay?: string
    query?: {
      logicalOperator?: 'all' | 'any'
      onEmptyFilter?: 'all' | 'none'
      groups?: {
        logicalOperator?: 'all' | 'any'
        filters?: {
          operator?:
            | 'equal'
            | 'notEqual'
            | 'empty'
            | 'notEmpty'
            | 'fuzzy'
            | 'string'
            | 'contains'
            | 'notContains'
            | 'containsAny'
            | 'oneOf'
            | 'notOneOf'
            | 'range'
          field?: string
          value?: string | number | boolean | { [key: string]: unknown } | any[]
        }[]
        groups?: {
          logicalOperator?: 'all' | 'any'
          filters?: {
            operator?:
              | 'equal'
              | 'notEqual'
              | 'empty'
              | 'notEmpty'
              | 'fuzzy'
              | 'string'
              | 'contains'
              | 'notContains'
              | 'containsAny'
              | 'oneOf'
              | 'notOneOf'
              | 'range'
            field?: string
            value?: string | number | boolean | { [key: string]: unknown } | any[]
          }[]
        }[]
      }[]
    }
    sort?:
      | { field: string; order?: 'ascending' | 'descending'; type?: 'string' | 'number' }
      | { field: string; order?: 'ascending' | 'descending'; type?: 'string' | 'number' }[]
    schema: {
      [key: string]:
        | {
            visible?: boolean
            readonly?: boolean
            order?: number
            width?: number
            column?: { readonly?: boolean }[]
          }
        | {
            calculationType?: 'sum' | 'avg' | 'count' | 'min' | 'max'
            field?: string
            distinct?: boolean
          }
    }
    id: string
  }[]
}
type Workspace = { name: string; url?: string }
type WorkspaceOutput = {
  data: {
    name: string
    url: string
    _id: string
    status: 'development' | 'published'
    createdAt: string
    updatedAt: string
    version: string
    tenantId?: string
    lockedBy?: { [key: string]: unknown }
  }
}
type WorkspaceExport = { encryptPassword: string; excludeRows: boolean }
type UserGroupList = {
  data: { _id: string; name: string; isDefault: boolean; managedByScim: boolean }[]
}
type WorkspaceSearch = {
  data: {
    name: string
    url: string
    _id: string
    status: 'development' | 'published'
    createdAt: string
    updatedAt: string
    version: string
    tenantId?: string
    lockedBy?: { [key: string]: unknown }
  }[]
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/applications': {
      $post: {
        input: { header: { 'x-budibase-app-id': string } } & { json: Application }
        output: ApplicationOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/applications/:appId': {
      $put: {
        input: { param: { appId: string } } & { json: Application }
        output: ApplicationOutput
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { appId: string } }
        output: ApplicationOutput
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { appId: string } }
        output: ApplicationOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/applications/:appId/unpublish': {
      $post: { input: { param: { appId: string } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/applications/:appId/publish': {
      $post: {
        input: { param: { appId: string } }
        output: DeploymentOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/applications/:appId/import': {
      $post: {
        input: { param: { appId: string } } & {
          form: { encryptedPassword?: string; appExport: File }
        }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/applications/:appId/export': {
      $post: {
        input: { param: { appId: string } } & { json: AppExport }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/applications/search': {
      $post: {
        input: { json: NameSearch }
        output: ApplicationSearch
        outputFormat: 'json'
        status: 200
      }
    }
  } & { '/metrics': { $get: { input: {}; output: string; outputFormat: 'text'; status: 200 } } } & {
    '/queries/:queryId': {
      $post: {
        input: { param: { queryId: string } } & { header: { 'x-budibase-app-id': string } } & {
          json: ExecuteQuery
        }
        output: ExecuteQueryOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/queries/search': {
      $post: {
        input: { header: { 'x-budibase-app-id': string } } & { json: NameSearch }
        output: QuerySearch
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/roles/assign': {
      $post: {
        input: { json: RolesAssign }
        output: RolesOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/roles/unassign': {
      $post: {
        input: { json: RolesUnAssign }
        output: RolesOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tables/:tableId/rows': {
      $post: {
        input: { param: { tableId: string } } & { header: { 'x-budibase-app-id': string } } & {
          json: Row
        }
        output: RowOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tables/:tableId/rows/:rowId': {
      $put: {
        input: { param: { tableId: string; rowId: string } } & {
          header: { 'x-budibase-app-id': string }
        } & { json: Row }
        output: RowOutput
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { tableId: string; rowId: string } } & {
          header: { 'x-budibase-app-id': string }
        }
        output: RowOutput
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { tableId: string; rowId: string } } & {
          header: { 'x-budibase-app-id': string }
        }
        output: RowOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tables/:tableId/rows/search': {
      $post: {
        input: { param: { tableId: string } } & { header: { 'x-budibase-app-id': string } } & {
          json: RowSearch
        }
        output: SearchOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tables': {
      $post: {
        input: { header: { 'x-budibase-app-id': string } } & { json: Table }
        output: TableOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tables/:tableId': {
      $put: {
        input: { param: { tableId: string } } & { header: { 'x-budibase-app-id': string } } & {
          json: Table
        }
        output: TableOutput
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { tableId: string } } & { header: { 'x-budibase-app-id': string } }
        output: TableOutput
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { tableId: string } } & { header: { 'x-budibase-app-id': string } }
        output: TableOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tables/search': {
      $post: {
        input: { header: { 'x-budibase-app-id': string } } & { json: NameSearch }
        output: TableSearch
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/users': {
      $post: { input: { json: User }; output: UserOutput; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/users/:userId': {
      $put: {
        input: { param: { userId: string } } & { json: User }
        output: UserOutput
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { userId: string } }
        output: UserOutput
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { userId: string } }
        output: UserOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/users/search': {
      $post: { input: { json: NameSearch }; output: UserSearch; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/views': {
      $post: {
        input: { header: { 'x-budibase-app-id': string } } & { json: View }
        output: ViewOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/views/:viewId': {
      $put: {
        input: { param: { viewId: string } } & { header: { 'x-budibase-app-id': string } } & {
          json: View
        }
        output: ViewOutput
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { viewId: string } } & { header: { 'x-budibase-app-id': string } }
        output: ViewOutput
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { viewId: string } } & { header: { 'x-budibase-app-id': string } }
        output: ViewOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/views/search': {
      $post: {
        input: { header: { 'x-budibase-app-id': string } } & { json: NameSearch }
        output: ViewSearch
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/views/:viewId/rows/search': {
      $post: {
        input: { param: { viewId: string } } & { header: { 'x-budibase-app-id': string } } & {
          json: RowSearch
        }
        output: SearchOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/workspaces': {
      $post: {
        input: { json: Workspace }
        output: WorkspaceOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/workspaces/:workspaceId': {
      $put: {
        input: { param: { workspaceId: string } } & { json: Workspace }
        output: WorkspaceOutput
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { workspaceId: string } }
        output: WorkspaceOutput
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { workspaceId: string } }
        output: WorkspaceOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/workspaces/:workspaceId/publish': {
      $post: {
        input: { param: { workspaceId: string } }
        output: DeploymentOutput
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/workspaces/:workspaceId/unpublish': {
      $post: {
        input: { param: { workspaceId: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/workspaces/:workspaceId/import': {
      $post: {
        input: { param: { workspaceId: string } } & {
          form: { encryptedPassword?: string; file: File }
        }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/workspaces/:workspaceId/export': {
      $post: {
        input: { param: { workspaceId: string } } & { json: WorkspaceExport }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/workspaces/:workspaceId/groups': {
      $get: {
        input: { param: { workspaceId: string } }
        output: UserGroupList
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/workspaces/search': {
      $post: {
        input: { json: NameSearch }
        output: WorkspaceSearch
        outputFormat: 'json'
        status: 200
      }
    }
  },
  '/'
>
export default routes
