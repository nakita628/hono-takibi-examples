type GraphQLRequest = {
  query: string
  operationName?: string
  variables?: { [key: string]: unknown } | null
}
type GraphQLResponse = { data?: { [key: string]: unknown }; errors?: { [key: string]: unknown }[] }
type CollectionMetadata = { count?: number; limit?: number; offset?: number }
type CollectionLinks = { first?: string; last?: string; next?: string; prev?: string }
type ID = string
type ServiceCredentialType = {
  archived_at?: string
  created_at?: string
  description?: string
  id?: ID
  kind?: string
  last_seen_at?: string
  name?: string
  namespace?: string
  refresh_state_part_id?: ID
  source_created_at?: string
  source_deleted_at?: string
  source_id?: ID
  source_ref?: string
  updated_at?: string
}
type ServiceCredentialTypesCollection = {
  meta?: CollectionMetadata
  links?: CollectionLinks
  data?: ServiceCredentialType[]
}
type ErrorNotFound = { errors?: { status?: string; detail?: string }[] }
type ServiceCredential = {
  archived_at?: string
  created_at?: string
  description?: string
  id?: ID
  last_seen_at?: string
  name?: string
  refresh_state_part_id?: ID
  service_credential_type_id?: ID
  source_created_at?: string
  source_id?: ID
  source_ref?: string
  source_updated_at?: string
  type_name?: string
  updated_at?: string
}
type ServiceCredentialsCollection = {
  meta?: CollectionMetadata
  links?: CollectionLinks
  data?: ServiceCredential[]
}
type ServiceInstance = {
  archived_at?: string
  created_at?: string
  external_url?: string
  extra?: { [key: string]: unknown }
  id?: ID
  last_seen_at?: string
  name?: string
  refresh_state_part_id?: ID
  root_service_instance_id?: ID
  service_inventory_id?: ID
  service_offering_id?: ID
  service_plan_id?: ID
  source_created_at?: string
  source_deleted_at?: string
  source_id?: ID
  source_ref?: string
  updated_at?: string
}
type ServiceInstancesCollection = {
  meta?: CollectionMetadata
  links?: CollectionLinks
  data?: ServiceInstance[]
}
type ServiceInventory = {
  archived_at?: string
  created_at?: string
  description?: string
  extra?: { [key: string]: unknown }
  id?: ID
  last_seen_at?: string
  name?: string
  refresh_state_part_id?: ID
  source_created_at?: string
  source_id?: ID
  source_ref?: string
  source_updated_at?: string
  updated_at?: string
}
type ServiceInventoriesCollection = {
  meta?: CollectionMetadata
  links?: CollectionLinks
  data?: ServiceInventory[]
}
type Tag = { tag?: string }
type TagsCollection = { meta?: CollectionMetadata; links?: CollectionLinks; data?: Tag[] }
type ServiceOfferingNode = {
  archived_at?: string
  created_at?: string
  extra?: { [key: string]: unknown }
  id?: ID
  last_seen_at?: string
  name?: string
  refresh_state_part_id?: ID
  root_service_offering_id?: ID
  service_inventory_id?: ID
  service_offering_id?: ID
  source_created_at?: string
  source_id?: ID
  source_ref?: string
  source_updated_at?: string
  updated_at?: string
}
type ServiceOfferingNodesCollection = {
  meta?: CollectionMetadata
  links?: CollectionLinks
  data?: ServiceOfferingNode[]
}
type ServiceOffering = {
  archived_at?: string
  created_at?: string
  description?: string
  display_name?: string
  distributor?: string
  documentation_url?: string
  extra?: { [key: string]: unknown }
  id?: ID
  last_seen_at?: string
  long_description?: string
  name?: string
  refresh_state_part_id?: ID
  service_inventory_id?: ID
  source_created_at?: string
  source_deleted_at?: string
  source_id?: ID
  source_ref?: string
  support_url?: string
  updated_at?: string
}
type ServiceOfferingsCollection = {
  meta?: CollectionMetadata
  links?: CollectionLinks
  data?: ServiceOffering[]
}
type AppliedInventoriesParametersServicePlan = { service_parameters?: { [key: string]: unknown } }
type OrderParametersServiceOffering = {
  service_parameters?: { [key: string]: unknown }
  provider_control_parameters?: { [key: string]: unknown }
  service_plan_id?: ID
}
type ServicePlan = {
  archived_at?: string
  create_json_schema?: { [key: string]: unknown }
  created_at?: string
  description?: string
  extra?: { [key: string]: unknown }
  id?: ID
  last_seen_at?: string
  name?: string
  refresh_state_part_id?: ID
  resource_version?: string
  service_offering_id?: ID
  source_created_at?: string
  source_deleted_at?: string
  source_id?: ID
  source_ref?: string
  update_json_schema?: string
  updated_at?: string
}
type ServicePlansCollection = {
  meta?: CollectionMetadata
  links?: CollectionLinks
  data?: ServicePlan[]
}
type Source = {
  archived_at?: string
  created_at?: string
  id?: ID
  info?: { [key: string]: unknown }
  name?: string
  cloud_connector_id?: string
  enabled?: boolean
  refresh_state?: string
  refresh_started_at?: string
  refresh_finished_at?: string
  last_refresh_message?: string
  refresh_task_id?: string
  availability_status?: string
  availability_message?: string
  last_successful_refresh_at?: string
  last_checked_at?: string
  last_available_at?: string
  previous_sha?: string
  previous_size?: number
  uid?: string
  updated_at?: string
}
type SourcesCollection = { meta?: CollectionMetadata; links?: CollectionLinks; data?: Source[] }
type UUID = string
type Task = {
  archived_at?: string
  completed_at?: string
  input?: { [key: string]: unknown }
  output?: { [key: string]: unknown }
  created_at?: string
  id?: UUID
  name?: string
  source_id?: ID
  state?: 'pending' | 'queued' | 'running' | 'timedout' | 'completed'
  status?: 'ok' | 'warn' | 'unchanged' | 'error'
  type?: string
  message?: string
  controller_message_id?: string
  child_task_id?: string
  target_source_ref?: string
  target_type?: string
  updated_at?: string
  owner?: string
}
type TasksCollection = { meta?: CollectionMetadata; links?: CollectionLinks; data?: Task[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/graphql': {
      $post: {
        input: { json: GraphQLRequest }
        output: GraphQLResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/openapi.json': {
      $get: { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/service_credential_types': {
      $get: {
        input: {
          query: {
            limit?: unknown
            offset?: unknown
            filter?: { [key: string]: unknown }
            sort_by?: { [key: string]: unknown }
          }
        }
        output: ServiceCredentialTypesCollection
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/service_credential_types/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: ServiceCredentialType
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/service_credentials': {
      $get: {
        input: {
          query: {
            limit?: unknown
            offset?: unknown
            filter?: { [key: string]: unknown }
            sort_by?: { [key: string]: unknown }
          }
        }
        output: ServiceCredentialsCollection
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/service_credentials/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: ServiceCredential
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/service_instances': {
      $get: {
        input: {
          query: {
            limit?: unknown
            offset?: unknown
            filter?: { [key: string]: unknown }
            sort_by?: { [key: string]: unknown }
          }
        }
        output: ServiceInstancesCollection
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/service_instances/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: ServiceInstance
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/service_inventories': {
      $get: {
        input: {
          query: {
            limit?: unknown
            offset?: unknown
            filter?: { [key: string]: unknown }
            sort_by?: { [key: string]: unknown }
          }
        }
        output: ServiceInventoriesCollection
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/service_inventories/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: ServiceInventory
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/service_inventories/:id/tag': {
      $post:
        | {
            input: { param: { id: string } } & { json: Tag[] }
            output: Tag[]
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: string } } & { json: Tag[] }
            output: {}
            outputFormat: string
            status: 304
          }
    }
  } & {
    '/service_inventories/:id/tags': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: TagsCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/service_inventories/:id/untag': {
      $post: {
        input: { param: { id: string } } & { json: Tag[] }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/service_offering_nodes': {
      $get: {
        input: {
          query: {
            limit?: unknown
            offset?: unknown
            filter?: { [key: string]: unknown }
            sort_by?: { [key: string]: unknown }
          }
        }
        output: ServiceOfferingNodesCollection
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/service_offering_nodes/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: ServiceOfferingNode
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/service_offerings': {
      $get: {
        input: {
          query: {
            limit?: unknown
            offset?: unknown
            filter?: { [key: string]: unknown }
            sort_by?: { [key: string]: unknown }
          }
        }
        output: ServiceOfferingsCollection
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/service_offerings/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: ServiceOffering
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/service_offerings/:id/applied_inventories_tags': {
      $post:
        | {
            input: { param: { id: string } } & { json: AppliedInventoriesParametersServicePlan }
            output: Tag[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: AppliedInventoriesParametersServicePlan }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/service_offerings/:id/order': {
      $post:
        | {
            input: { param: { id: string } } & { json: OrderParametersServiceOffering }
            output: { task_id?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: OrderParametersServiceOffering }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/service_offerings/:id/service_instances': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ServiceInstancesCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/service_offerings/:id/service_offering_nodes': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ServiceOfferingNodesCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/service_offerings/:id/service_plans': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ServicePlansCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/service_plans': {
      $get: {
        input: {
          query: {
            limit?: unknown
            offset?: unknown
            filter?: { [key: string]: unknown }
            sort_by?: { [key: string]: unknown }
          }
        }
        output: ServicePlansCollection
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/service_plans/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: ServicePlan
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/sources': {
      $get: {
        input: {
          query: {
            limit?: unknown
            offset?: unknown
            filter?: { [key: string]: unknown }
            sort_by?: { [key: string]: unknown }
          }
        }
        output: SourcesCollection
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/sources/:id': {
      $get:
        | { input: { param: { id: string } }; output: Source; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/sources/:id/refresh': {
      $patch:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/sources/:id/incremental_refresh': {
      $patch:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 429 }
    }
  } & {
    '/sources/:id/service_instances': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ServiceInstancesCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/sources/:id/service_inventories': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ServiceInventoriesCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/sources/:id/service_offering_nodes': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ServiceOfferingNodesCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/sources/:id/service_offerings': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ServiceOfferingsCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/sources/:id/service_plans': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ServicePlansCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/sources/:id/tasks': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: TasksCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                filter?: { [key: string]: unknown }
                sort_by?: { [key: string]: unknown }
              }
            }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tags': {
      $get: {
        input: {
          query: {
            limit?: unknown
            offset?: unknown
            filter?: { [key: string]: unknown }
            sort_by?: { [key: string]: unknown }
          }
        }
        output: TagsCollection
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tasks': {
      $get: {
        input: {
          query: {
            limit?: unknown
            offset?: unknown
            filter?: { [key: string]: unknown }
            sort_by?: { [key: string]: unknown }
          }
        }
        output: TasksCollection
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tasks/:id': {
      $get:
        | { input: { param: { id: string } }; output: Task; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: string } } & { json: Task }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { json: Task }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: Task }
            output: ErrorNotFound
            outputFormat: 'json'
            status: 404
          }
    }
  },
  '/'
>
export default routes
