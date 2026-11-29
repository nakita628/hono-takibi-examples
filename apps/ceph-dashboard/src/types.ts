declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/api/auth': {
      $post:
        | {
            input: { json: { password: string; ttl?: number; username: string } }
            output: {
              permissions: { cephfs: string[] }
              pwdExpirationDate: string
              pwdUpdateRequired: boolean
              sso: boolean
              token: string
              username: string
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { password: string; ttl?: number; username: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { password: string; ttl?: number; username: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { password: string; ttl?: number; username: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { password: string; ttl?: number; username: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { password: string; ttl?: number; username: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/auth/check': {
      $post:
        | {
            input: { query: { token: string } } & { json: { token: string } }
            output: {
              permissions: { cephfs: string[] }
              pwdUpdateRequired: boolean
              sso: boolean
              username: string
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { token: string } } & { json: { token: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { query: { token: string } } & { json: { token: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { token: string } } & { json: { token: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { token: string } } & { json: { token: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { token: string } } & { json: { token: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/auth/logout': {
      $post:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 201 }
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 202 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/block/image': {
      $get:
        | {
            input: {
              query: {
                pool_name?: string
                namespace?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
              }
            }
            output: { pool_name?: string | undefined; value?: string[] | undefined }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                pool_name?: string
                namespace?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                pool_name?: string
                namespace?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                pool_name?: string
                namespace?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                pool_name?: string
                namespace?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                mirror_mode?: string
                name: string
                namespace?: string
                obj_size?: number
                pool_name: string
                schedule_interval?: string
                size: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                mirror_mode?: string
                name: string
                namespace?: string
                obj_size?: number
                pool_name: string
                schedule_interval?: string
                size: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                mirror_mode?: string
                name: string
                namespace?: string
                obj_size?: number
                pool_name: string
                schedule_interval?: string
                size: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                mirror_mode?: string
                name: string
                namespace?: string
                obj_size?: number
                pool_name: string
                schedule_interval?: string
                size: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                mirror_mode?: string
                name: string
                namespace?: string
                obj_size?: number
                pool_name: string
                schedule_interval?: string
                size: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                mirror_mode?: string
                name: string
                namespace?: string
                obj_size?: number
                pool_name: string
                schedule_interval?: string
                size: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/clone_format_version': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/block/image/default_features': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/block/image/trash': {
      $get:
        | {
            input: { query: { pool_name?: string } }
            output: {
              pool_name?: string | undefined
              status?: number | undefined
              value?: string[] | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { pool_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { pool_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { pool_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { pool_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/trash/purge': {
      $post:
        | {
            input: { query: { pool_name?: string } } & { json: { pool_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { pool_name?: string } } & { json: { pool_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { query: { pool_name?: string } } & { json: { pool_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { pool_name?: string } } & { json: { pool_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { pool_name?: string } } & { json: { pool_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { pool_name?: string } } & { json: { pool_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/trash/:image_id_spec': {
      $delete:
        | {
            input: { param: { image_id_spec: string } } & { query: { force?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_id_spec: string } } & { query: { force?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { image_id_spec: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_id_spec: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_id_spec: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_id_spec: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/trash/:image_id_spec/restore': {
      $post:
        | {
            input: { param: { image_id_spec: string } } & { json: { new_image_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { image_id_spec: string } } & { json: { new_image_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_id_spec: string } } & { json: { new_image_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_id_spec: string } } & { json: { new_image_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_id_spec: string } } & { json: { new_image_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_id_spec: string } } & { json: { new_image_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/:image_spec': {
      $delete:
        | {
            input: { param: { image_spec: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_spec: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { image_spec: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_spec: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_spec: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_spec: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { image_spec: string } } & { query: { omit_usage?: string } }
            output: { pool_name?: string | undefined; value?: string[] | undefined }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { image_spec: string } } & { query: { omit_usage?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_spec: string } } & { query: { omit_usage?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_spec: string } } & { query: { omit_usage?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_spec: string } } & { query: { omit_usage?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                enable_mirror?: string
                features?: string
                force?: boolean
                image_mirror_mode?: string
                metadata?: string
                mirror_mode?: string
                name?: string
                primary?: string
                remove_scheduling?: boolean
                resync?: boolean
                schedule_interval?: string
                schedule_level?: string
                size?: number
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                enable_mirror?: string
                features?: string
                force?: boolean
                image_mirror_mode?: string
                metadata?: string
                mirror_mode?: string
                name?: string
                primary?: string
                remove_scheduling?: boolean
                resync?: boolean
                schedule_interval?: string
                schedule_level?: string
                size?: number
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                enable_mirror?: string
                features?: string
                force?: boolean
                image_mirror_mode?: string
                metadata?: string
                mirror_mode?: string
                name?: string
                primary?: string
                remove_scheduling?: boolean
                resync?: boolean
                schedule_interval?: string
                schedule_level?: string
                size?: number
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                enable_mirror?: string
                features?: string
                force?: boolean
                image_mirror_mode?: string
                metadata?: string
                mirror_mode?: string
                name?: string
                primary?: string
                remove_scheduling?: boolean
                resync?: boolean
                schedule_interval?: string
                schedule_level?: string
                size?: number
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                enable_mirror?: string
                features?: string
                force?: boolean
                image_mirror_mode?: string
                metadata?: string
                mirror_mode?: string
                name?: string
                primary?: string
                remove_scheduling?: boolean
                resync?: boolean
                schedule_interval?: string
                schedule_level?: string
                size?: number
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                enable_mirror?: string
                features?: string
                force?: boolean
                image_mirror_mode?: string
                metadata?: string
                mirror_mode?: string
                name?: string
                primary?: string
                remove_scheduling?: boolean
                resync?: boolean
                schedule_interval?: string
                schedule_level?: string
                size?: number
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/:image_spec/copy': {
      $post:
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                data_pool?: string
                dest_image_name: string
                dest_namespace: string
                dest_pool_name: string
                features?: string
                metadata?: string
                obj_size?: number
                snapshot_name?: string
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                data_pool?: string
                dest_image_name: string
                dest_namespace: string
                dest_pool_name: string
                features?: string
                metadata?: string
                obj_size?: number
                snapshot_name?: string
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                data_pool?: string
                dest_image_name: string
                dest_namespace: string
                dest_pool_name: string
                features?: string
                metadata?: string
                obj_size?: number
                snapshot_name?: string
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                data_pool?: string
                dest_image_name: string
                dest_namespace: string
                dest_pool_name: string
                features?: string
                metadata?: string
                obj_size?: number
                snapshot_name?: string
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                data_pool?: string
                dest_image_name: string
                dest_namespace: string
                dest_pool_name: string
                features?: string
                metadata?: string
                obj_size?: number
                snapshot_name?: string
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_spec: string } } & {
              json: {
                configuration?: string
                data_pool?: string
                dest_image_name: string
                dest_namespace: string
                dest_pool_name: string
                features?: string
                metadata?: string
                obj_size?: number
                snapshot_name?: string
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/:image_spec/flatten': {
      $post:
        | {
            input: { param: { image_spec: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { image_spec: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_spec: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_spec: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_spec: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_spec: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/:image_spec/move_trash': {
      $post:
        | {
            input: { param: { image_spec: string } } & { json: { delay?: number } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { image_spec: string } } & { json: { delay?: number } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_spec: string } } & { json: { delay?: number } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_spec: string } } & { json: { delay?: number } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_spec: string } } & { json: { delay?: number } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_spec: string } } & { json: { delay?: number } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/:image_spec/snap': {
      $post:
        | {
            input: { param: { image_spec: string } } & {
              json: { mirrorImageSnapshot: string; snapshot_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { image_spec: string } } & {
              json: { mirrorImageSnapshot: string; snapshot_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_spec: string } } & {
              json: { mirrorImageSnapshot: string; snapshot_name: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_spec: string } } & {
              json: { mirrorImageSnapshot: string; snapshot_name: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_spec: string } } & {
              json: { mirrorImageSnapshot: string; snapshot_name: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_spec: string } } & {
              json: { mirrorImageSnapshot: string; snapshot_name: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/:image_spec/snap/:snapshot_name': {
      $delete:
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: { is_protected?: boolean; new_snap_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: { is_protected?: boolean; new_snap_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: { is_protected?: boolean; new_snap_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: { is_protected?: boolean; new_snap_name?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: { is_protected?: boolean; new_snap_name?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: { is_protected?: boolean; new_snap_name?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/:image_spec/snap/:snapshot_name/clone': {
      $post:
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: {
                child_image_name: string
                child_namespace?: string
                child_pool_name: string
                clone_by_snap_id?: boolean
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                obj_size?: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: {
                child_image_name: string
                child_namespace?: string
                child_pool_name: string
                clone_by_snap_id?: boolean
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                obj_size?: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: {
                child_image_name: string
                child_namespace?: string
                child_pool_name: string
                clone_by_snap_id?: boolean
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                obj_size?: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: {
                child_image_name: string
                child_namespace?: string
                child_pool_name: string
                clone_by_snap_id?: boolean
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                obj_size?: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: {
                child_image_name: string
                child_namespace?: string
                child_pool_name: string
                clone_by_snap_id?: boolean
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                obj_size?: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } } & {
              json: {
                child_image_name: string
                child_namespace?: string
                child_pool_name: string
                clone_by_snap_id?: boolean
                configuration?: string
                data_pool?: string
                features?: string
                metadata?: string
                obj_size?: number
                stripe_count?: number
                stripe_unit?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/image/:image_spec/snap/:snapshot_name/rollback': {
      $post:
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { image_spec: string; snapshot_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/mirroring/pool/:pool_name': {
      $get:
        | {
            input: { param: { pool_name: string } }
            output: { mirror_mode: string }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: { param: { pool_name: string } } & { json: { mirror_mode?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string } } & { json: { mirror_mode?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string } } & { json: { mirror_mode?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string } } & { json: { mirror_mode?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string } } & { json: { mirror_mode?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string } } & { json: { mirror_mode?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/mirroring/pool/:pool_name/bootstrap/peer': {
      $post:
        | {
            input: { param: { pool_name: string } } & { json: { direction: string; token: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { pool_name: string } } & { json: { direction: string; token: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string } } & { json: { direction: string; token: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string } } & { json: { direction: string; token: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string } } & { json: { direction: string; token: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string } } & { json: { direction: string; token: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/mirroring/pool/:pool_name/bootstrap/token': {
      $post:
        | {
            input: { param: { pool_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { pool_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/block/mirroring/pool/:pool_name/peer': {
      $get:
        | {
            input: { param: { pool_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: { param: { pool_name: string } } & {
              json: { client_id: string; cluster_name: string; key?: string; mon_host?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { pool_name: string } } & {
              json: { client_id: string; cluster_name: string; key?: string; mon_host?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string } } & {
              json: { client_id: string; cluster_name: string; key?: string; mon_host?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string } } & {
              json: { client_id: string; cluster_name: string; key?: string; mon_host?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string } } & {
              json: { client_id: string; cluster_name: string; key?: string; mon_host?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string } } & {
              json: { client_id: string; cluster_name: string; key?: string; mon_host?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid': {
      $delete:
        | {
            input: { param: { pool_name: string; peer_uuid: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { pool_name: string; peer_uuid: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { pool_name: string; peer_uuid: string } } & {
              json: { client_id?: string; cluster_name?: string; key?: string; mon_host?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } } & {
              json: { client_id?: string; cluster_name?: string; key?: string; mon_host?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } } & {
              json: { client_id?: string; cluster_name?: string; key?: string; mon_host?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } } & {
              json: { client_id?: string; cluster_name?: string; key?: string; mon_host?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } } & {
              json: { client_id?: string; cluster_name?: string; key?: string; mon_host?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; peer_uuid: string } } & {
              json: { client_id?: string; cluster_name?: string; key?: string; mon_host?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/mirroring/site_name': {
      $get:
        | { input: {}; output: { site_name: string }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: { json: { site_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { site_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { site_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { site_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { site_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { site_name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/block/mirroring/summary': {
      $get:
        | {
            input: {}
            output: {
              content_data: {
                daemons: string[]
                image_error: string[]
                image_ready: string[]
                image_syncing: string[]
                pools: {
                  health: string
                  health_color: string
                  mirror_mode: string
                  name: string
                  peer_uuids: string[]
                }[]
              }
              site_name: string
              status: number
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/block/mirroring/:pool_name/:image_name/summary': {
      $get:
        | {
            input: { param: { pool_name: string; image_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string; image_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; image_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; image_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; image_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/pool/:pool_name/group': {
      $get:
        | {
            input: { param: { pool_name: string } } & { query: { namespace?: string } }
            output: { group?: string | undefined; num_images?: number | undefined }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string } } & { query: { namespace?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string } } & { query: { namespace?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string } } & { query: { namespace?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string } } & { query: { namespace?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { pool_name: string } } & { json: { name: string; namespace?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { pool_name: string } } & { json: { name: string; namespace?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string } } & { json: { name: string; namespace?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string } } & { json: { name: string; namespace?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string } } & { json: { name: string; namespace?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string } } & { json: { name: string; namespace?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/pool/:pool_name/group/:group_name': {
      $delete:
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: { images: { [key: string]: unknown }[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { namespace?: string; new_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { namespace?: string; new_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { namespace?: string; new_name: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { namespace?: string; new_name: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { namespace?: string; new_name: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { namespace?: string; new_name: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/pool/:pool_name/group/:group_name/image': {
      $delete:
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { image_name: string; namespace?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { image_name: string; namespace?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { image_name: string; namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { image_name: string; namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { image_name: string; namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { image_name: string; namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { image_name: string; namespace?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { image_name: string; namespace?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { image_name: string; namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { image_name: string; namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { image_name: string; namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { image_name: string; namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/pool/:pool_name/group/:group_name/snap': {
      $get:
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {
              id?: string | undefined
              name?: string | undefined
              namespace_type?: number | undefined
              state?: number | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { flags?: number; namespace?: string; snapshot_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { flags?: number; namespace?: string; snapshot_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { flags?: number; namespace?: string; snapshot_name: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { flags?: number; namespace?: string; snapshot_name: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { flags?: number; namespace?: string; snapshot_name: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; group_name: string } } & {
              json: { flags?: number; namespace?: string; snapshot_name: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name': {
      $delete:
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              query: { namespace?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              query: { namespace?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              query: { namespace?: string }
            }
            output: {
              id: string
              image_snap_name: string
              image_snaps: { [key: string]: unknown }[]
              name: string
              namespace_type: number
              state: number
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              query: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string; new_snap_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string; new_snap_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string; new_snap_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string; new_snap_name?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string; new_snap_name?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string; new_snap_name?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback': {
      $post:
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; group_name: string; snapshot_name: string } } & {
              json: { namespace?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/pool/:pool_name/namespace': {
      $get:
        | {
            input: { param: { pool_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: { param: { pool_name: string } } & { json: { namespace: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { pool_name: string } } & { json: { namespace: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string } } & { json: { namespace: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string } } & { json: { namespace: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string } } & { json: { namespace: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string } } & { json: { namespace: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/block/pool/:pool_name/namespace/:namespace': {
      $delete:
        | {
            input: { param: { pool_name: string; namespace: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string; namespace: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { pool_name: string; namespace: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string; namespace: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string; namespace: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string; namespace: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: {
              json: {
                data_pool?: string
                metadata_pool?: string
                name: string
                service_spec: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                data_pool?: string
                metadata_pool?: string
                name: string
                service_spec: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                data_pool?: string
                metadata_pool?: string
                name: string
                service_spec: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                data_pool?: string
                metadata_pool?: string
                name: string
                service_spec: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                data_pool?: string
                metadata_pool?: string
                name: string
                service_spec: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                data_pool?: string
                metadata_pool?: string
                name: string
                service_spec: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/auth': {
      $put:
        | {
            input: {
              json: { caps: string; client_id: string; fs_name: string; root_squash: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: { caps: string; client_id: string; fs_name: string; root_squash: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: { caps: string; client_id: string; fs_name: string; root_squash: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: { caps: string; client_id: string; fs_name: string; root_squash: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: { caps: string; client_id: string; fs_name: string; root_squash: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: { caps: string; client_id: string; fs_name: string; root_squash: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/mirror': {
      $post:
        | {
            input: { json: { fs_name: string; token: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { fs_name: string; token: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { fs_name: string; token: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { fs_name: string; token: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { fs_name: string; token: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { fs_name: string; token: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/mirror/daemon/status': {
      $get:
        | {
            input: {}
            output: {
              daemon_id?: number | undefined
              filesystems?:
                | {
                    directory_count: number
                    filesystem_id: number
                    name: string
                    peers: {
                      remote: { client_name: string; cluster_name: string; fs_name: string }
                      stats: { failure_count: number; recovery_count: number }
                      uuid: string
                    }[]
                  }[]
                | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cephfs/mirror/directory': {
      $delete:
        | {
            input: { query: { fs_name: string; path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { query: { fs_name: string; path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { query: { fs_name: string; path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { fs_name: string; path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { fs_name: string; path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { fs_name: string; path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { json: { fs_name: string; path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { fs_name: string; path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { fs_name: string; path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { fs_name: string; path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { fs_name: string; path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { fs_name: string; path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/mirror/directory/:fs_name': {
      $get:
        | {
            input: { param: { fs_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { fs_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { fs_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { fs_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { fs_name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cephfs/mirror/disable': {
      $post:
        | {
            input: { json: { fs_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { fs_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { fs_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { fs_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { fs_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { fs_name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cephfs/mirror/enable': {
      $post:
        | {
            input: { json: { fs_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { fs_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { fs_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { fs_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { fs_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { fs_name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cephfs/mirror/token': {
      $post:
        | {
            input: { json: { client_name: string; fs_name: string; site_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { client_name: string; fs_name: string; site_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { client_name: string; fs_name: string; site_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { client_name: string; fs_name: string; site_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { client_name: string; fs_name: string; site_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { client_name: string; fs_name: string; site_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/mirror/:fs_name': {
      $get:
        | {
            input: { param: { fs_name: string } }
            output: {
              uuid?: { client_name: string; fs_name: string; site_name: string } | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { fs_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { fs_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { fs_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { fs_name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cephfs/mirror/:fs_name/checkpoint': {
      $delete:
        | {
            input: { param: { fs_name: string } } & { query: { path: string; snap_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_name: string } } & { query: { path: string; snap_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fs_name: string } } & { query: { path: string; snap_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_name: string } } & { query: { path: string; snap_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_name: string } } & { query: { path: string; snap_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_name: string } } & { query: { path: string; snap_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { fs_name: string } } & { query: { path: string } }
            output: {
              checkpoints: {
                created_at: string
                error_msg: string
                snap_id: number
                snap_name: string
                status: string
                updated_at: string
              }[]
              dir_root: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fs_name: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_name: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_name: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_name: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { fs_name: string } } & { json: { path: string; snap_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { fs_name: string } } & { json: { path: string; snap_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_name: string } } & { json: { path: string; snap_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_name: string } } & { json: { path: string; snap_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_name: string } } & { json: { path: string; snap_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_name: string } } & { json: { path: string; snap_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/mirror/:fs_name/checkpoint/now': {
      $post:
        | {
            input: { param: { fs_name: string } } & { json: { path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { fs_name: string } } & { json: { path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_name: string } } & { json: { path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_name: string } } & { json: { path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_name: string } } & { json: { path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_name: string } } & { json: { path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/mirror/:fs_name/status': {
      $get:
        | {
            input: { param: { fs_name: string } } & { query: { path?: string; peer_id?: string } }
            output: {
              metrics: {
                '/dir_path': {
                  peer: {
                    peer_uuid: {
                      current_syncing_snap: {
                        avg_read_throughput_bytes: string
                        avg_write_throughput_bytes: string
                        bytes: { sync_bytes: string; sync_percent: string; total_bytes: string }
                        crawl: { duration: string; state: string }
                        datasync_queue_wait: { duration: string; state: string }
                        eta: string
                        files: { sync_files: string; sync_percent: string; total_files: string }
                        id: number
                        name: string
                        'sync-mode': string
                      }
                      failure_reason: string
                      last_synced_snap: {
                        crawl_duration: string
                        datasync_queue_wait_duration: string
                        id: number
                        name: string
                        sync_bytes: string
                        sync_duration: string
                        sync_files: number
                        sync_time_stamp: string
                      }
                      metrics_updated_at: number
                      snaps_deleted: number
                      snaps_renamed: number
                      snaps_synced: number
                      state: string
                    }
                  }
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fs_name: string } } & { query: { path?: string; peer_id?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_name: string } } & { query: { path?: string; peer_id?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_name: string } } & { query: { path?: string; peer_id?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_name: string } } & { query: { path?: string; peer_id?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/mirror/:fs_name/:peer_uuid': {
      $delete:
        | {
            input: { param: { fs_name: string; peer_uuid: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_name: string; peer_uuid: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fs_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_name: string; peer_uuid: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/remove/:name': {
      $delete:
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cephfs/rename': {
      $put:
        | {
            input: { json: { name: string; new_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { name: string; new_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { name: string; new_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { name: string; new_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { name: string; new_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { name: string; new_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/snapshot/schedule': {
      $post:
        | {
            input: {
              json: {
                fs: string
                group?: string
                path: string
                retention_policy?: string
                snap_schedule: string
                start: string
                subvol?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                fs: string
                group?: string
                path: string
                retention_policy?: string
                snap_schedule: string
                start: string
                subvol?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                fs: string
                group?: string
                path: string
                retention_policy?: string
                snap_schedule: string
                start: string
                subvol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                fs: string
                group?: string
                path: string
                retention_policy?: string
                snap_schedule: string
                start: string
                subvol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                fs: string
                group?: string
                path: string
                retention_policy?: string
                snap_schedule: string
                start: string
                subvol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                fs: string
                group?: string
                path: string
                retention_policy?: string
                snap_schedule: string
                start: string
                subvol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/snapshot/schedule/:fs': {
      $get:
        | {
            input: { param: { fs: string } } & { query: { path?: string; recursive?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fs: string } } & { query: { path?: string; recursive?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs: string } } & { query: { path?: string; recursive?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs: string } } & { query: { path?: string; recursive?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs: string } } & { query: { path?: string; recursive?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/snapshot/schedule/:fs/:path': {
      $put:
        | {
            input: { param: { fs: string; path: string } } & {
              json: {
                group?: string
                retention_to_add?: string
                retention_to_remove?: string
                subvol?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: {
                group?: string
                retention_to_add?: string
                retention_to_remove?: string
                subvol?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: {
                group?: string
                retention_to_add?: string
                retention_to_remove?: string
                subvol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: {
                group?: string
                retention_to_add?: string
                retention_to_remove?: string
                subvol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: {
                group?: string
                retention_to_add?: string
                retention_to_remove?: string
                subvol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: {
                group?: string
                retention_to_add?: string
                retention_to_remove?: string
                subvol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/snapshot/schedule/:fs/:path/activate': {
      $post:
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/snapshot/schedule/:fs/:path/deactivate': {
      $post:
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs: string; path: string } } & {
              json: { group?: string; schedule: string; start: string; subvol?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot': {
      $delete:
        | {
            input: { param: { fs: string; path: string } } & {
              query: {
                schedule: string
                start: string
                retention_policy?: string
                subvol?: string
                group?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs: string; path: string } } & {
              query: {
                schedule: string
                start: string
                retention_policy?: string
                subvol?: string
                group?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fs: string; path: string } } & {
              query: {
                schedule: string
                start: string
                retention_policy?: string
                subvol?: string
                group?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs: string; path: string } } & {
              query: {
                schedule: string
                start: string
                retention_policy?: string
                subvol?: string
                group?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs: string; path: string } } & {
              query: {
                schedule: string
                start: string
                retention_policy?: string
                subvol?: string
                group?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs: string; path: string } } & {
              query: {
                schedule: string
                start: string
                retention_policy?: string
                subvol?: string
                group?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume': {
      $post:
        | {
            input: { json: { subvol_name: string; vol_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { subvol_name: string; vol_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { subvol_name: string; vol_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { subvol_name: string; vol_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { subvol_name: string; vol_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { subvol_name: string; vol_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume/group': {
      $post:
        | {
            input: { json: { group_name: string; vol_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { group_name: string; vol_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { group_name: string; vol_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { group_name: string; vol_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { group_name: string; vol_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { group_name: string; vol_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume/group/:vol_name': {
      $delete:
        | {
            input: { param: { vol_name: string } } & { query: { group_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { vol_name: string } } & { query: { info?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vol_name: string } } & { query: { info?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string } } & { query: { info?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string } } & { query: { info?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string } } & { query: { info?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { vol_name: string } } & { json: { group_name: string; size: number } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vol_name: string } } & { json: { group_name: string; size: number } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { vol_name: string } } & { json: { group_name: string; size: number } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string } } & { json: { group_name: string; size: number } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string } } & { json: { group_name: string; size: number } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string } } & { json: { group_name: string; size: number } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume/group/:vol_name/info': {
      $get:
        | {
            input: { param: { vol_name: string } } & { query: { group_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume/snapshot': {
      $post:
        | {
            input: {
              json: {
                group_name?: string
                snap_name: string
                subvol_name: string
                vol_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                group_name?: string
                snap_name: string
                subvol_name: string
                vol_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                group_name?: string
                snap_name: string
                subvol_name: string
                vol_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                group_name?: string
                snap_name: string
                subvol_name: string
                vol_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                group_name?: string
                snap_name: string
                subvol_name: string
                vol_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                group_name?: string
                snap_name: string
                subvol_name: string
                vol_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume/snapshot/clone': {
      $post:
        | {
            input: {
              json: {
                clone_name: string
                group_name?: string
                snap_name: string
                subvol_name: string
                target_group_name?: string
                vol_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                clone_name: string
                group_name?: string
                snap_name: string
                subvol_name: string
                target_group_name?: string
                vol_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                clone_name: string
                group_name?: string
                snap_name: string
                subvol_name: string
                target_group_name?: string
                vol_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                clone_name: string
                group_name?: string
                snap_name: string
                subvol_name: string
                target_group_name?: string
                vol_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                clone_name: string
                group_name?: string
                snap_name: string
                subvol_name: string
                target_group_name?: string
                vol_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                clone_name: string
                group_name?: string
                snap_name: string
                subvol_name: string
                target_group_name?: string
                vol_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name': {
      $delete:
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { snap_name: string; group_name?: string; force?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { snap_name: string; group_name?: string; force?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { snap_name: string; group_name?: string; force?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { snap_name: string; group_name?: string; force?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { snap_name: string; group_name?: string; force?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { snap_name: string; group_name?: string; force?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { group_name?: string; info?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { group_name?: string; info?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { group_name?: string; info?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { group_name?: string; info?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { group_name?: string; info?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info': {
      $get:
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { snap_name: string; group_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { snap_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { snap_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { snap_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string; subvol_name: string } } & {
              query: { snap_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume/:vol_name': {
      $delete:
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string; retain_snapshots?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string; retain_snapshots?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string; retain_snapshots?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string; retain_snapshots?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string; retain_snapshots?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string; retain_snapshots?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { vol_name: string } } & {
              query: { group_name?: string; info?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { group_name?: string; info?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { group_name?: string; info?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { group_name?: string; info?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { group_name?: string; info?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; size: number; subvol_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; size: number; subvol_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; size: number; subvol_name: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; size: number; subvol_name: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; size: number; subvol_name: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; size: number; subvol_name: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume/:vol_name/exists': {
      $get:
        | {
            input: { param: { vol_name: string } } & { query: { group_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string } } & { query: { group_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume/:vol_name/info': {
      $get:
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility': {
      $get:
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string } } & {
              query: { subvol_name: string; group_name?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; subvol_name: string; value: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; subvol_name: string; value: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; subvol_name: string; value: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; subvol_name: string; value: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; subvol_name: string; value: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { vol_name: string } } & {
              json: { group_name?: string; subvol_name: string; value: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/:fs_id': {
      $get:
        | {
            input: { param: { fs_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cephfs/:fs_id/client/:client_id': {
      $delete:
        | {
            input: { param: { fs_id: string; client_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_id: string; client_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fs_id: string; client_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string; client_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string; client_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string; client_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/:fs_id/clients': {
      $get:
        | {
            input: { param: { fs_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cephfs/:fs_id/get_root_directory': {
      $get:
        | {
            input: { param: { fs_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { fs_id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cephfs/:fs_id/ls_dir': {
      $get:
        | {
            input: { param: { fs_id: string } } & { query: { path?: string; depth?: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fs_id: string } } & { query: { path?: string; depth?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & { query: { path?: string; depth?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & { query: { path?: string; depth?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & { query: { path?: string; depth?: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/:fs_id/mds_counters': {
      $get:
        | {
            input: { param: { fs_id: string } } & { query: { counters?: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fs_id: string } } & { query: { counters?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & { query: { counters?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & { query: { counters?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & { query: { counters?: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/:fs_id/quota': {
      $get:
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: { max_bytes: number; max_files: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { fs_id: string } } & {
              json: { max_bytes?: string; max_files?: string; path: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fs_id: string } } & {
              json: { max_bytes?: string; max_files?: string; path: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_id: string } } & {
              json: { max_bytes?: string; max_files?: string; path: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & {
              json: { max_bytes?: string; max_files?: string; path: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & {
              json: { max_bytes?: string; max_files?: string; path: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & {
              json: { max_bytes?: string; max_files?: string; path: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/:fs_id/rename-path': {
      $put:
        | {
            input: { param: { fs_id: string } } & { json: { dst_path: string; src_path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fs_id: string } } & { json: { dst_path: string; src_path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_id: string } } & { json: { dst_path: string; src_path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & { json: { dst_path: string; src_path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & { json: { dst_path: string; src_path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & { json: { dst_path: string; src_path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/:fs_id/snapshot': {
      $delete:
        | {
            input: { param: { fs_id: string } } & { query: { path: string; name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string; name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string; name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string; name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string; name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string; name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { fs_id: string } } & { json: { name?: string; path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { fs_id: string } } & { json: { name?: string; path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_id: string } } & { json: { name?: string; path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & { json: { name?: string; path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & { json: { name?: string; path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & { json: { name?: string; path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/:fs_id/statfs': {
      $get:
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: { bytes: number; files: number; subdirs: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/:fs_id/tree': {
      $delete:
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { fs_id: string } } & { json: { path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { fs_id: string } } & { json: { path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_id: string } } & { json: { path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & { json: { path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & { json: { path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & { json: { path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/:fs_id/unlink': {
      $delete:
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cephfs/:fs_id/write_to_file': {
      $post:
        | {
            input: { param: { fs_id: string } } & { json: { buf: string; path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { fs_id: string } } & { json: { buf: string; path: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { fs_id: string } } & { json: { buf: string; path: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { fs_id: string } } & { json: { buf: string; path: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { fs_id: string } } & { json: { buf: string; path: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fs_id: string } } & { json: { buf: string; path: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cluster': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: { json: { status: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { status: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { status: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { status: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { status: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { status: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cluster/upgrade': {
      $get:
        | {
            input: { query: { tags?: string; image?: string; show_all_versions?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { tags?: string; image?: string; show_all_versions?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { tags?: string; image?: string; show_all_versions?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { tags?: string; image?: string; show_all_versions?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { tags?: string; image?: string; show_all_versions?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cluster/upgrade/pause': {
      $put:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 202 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cluster/upgrade/resume': {
      $put:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 202 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cluster/upgrade/start': {
      $post:
        | {
            input: {
              json: {
                daemon_types?: string
                host_placement?: string
                image?: string
                limit?: string
                services?: string
                version?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                daemon_types?: string
                host_placement?: string
                image?: string
                limit?: string
                services?: string
                version?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                daemon_types?: string
                host_placement?: string
                image?: string
                limit?: string
                services?: string
                version?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                daemon_types?: string
                host_placement?: string
                image?: string
                limit?: string
                services?: string
                version?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                daemon_types?: string
                host_placement?: string
                image?: string
                limit?: string
                services?: string
                version?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                daemon_types?: string
                host_placement?: string
                image?: string
                limit?: string
                services?: string
                version?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cluster/upgrade/status': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cluster/upgrade/stop': {
      $put:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 202 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cluster/user': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: {
              json: {
                capabilities?: { cap: string; entity: string }[]
                import_data?: string
                user_entity?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                capabilities?: { cap: string; entity: string }[]
                import_data?: string
                user_entity?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                capabilities?: { cap: string; entity: string }[]
                import_data?: string
                user_entity?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                capabilities?: { cap: string; entity: string }[]
                import_data?: string
                user_entity?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                capabilities?: { cap: string; entity: string }[]
                import_data?: string
                user_entity?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                capabilities?: { cap: string; entity: string }[]
                import_data?: string
                user_entity?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: {
              json: { capabilities?: { cap: string; entity: string }[]; user_entity?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: { capabilities?: { cap: string; entity: string }[]; user_entity?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: { capabilities?: { cap: string; entity: string }[]; user_entity?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: { capabilities?: { cap: string; entity: string }[]; user_entity?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: { capabilities?: { cap: string; entity: string }[]; user_entity?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: { capabilities?: { cap: string; entity: string }[]; user_entity?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cluster/user/export': {
      $post:
        | {
            input: { json: { entities: string[] } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { entities: string[] } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { entities: string[] } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { entities: string[] } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { entities: string[] } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { entities: string[] } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cluster/user/:user_entities': {
      $delete:
        | {
            input: { param: { user_entities: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { user_entities: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { user_entities: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { user_entities: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { user_entities: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { user_entities: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/cluster_conf': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: {
              json: {
                force_update?: boolean
                name: string
                value: { section: string; value: string }[]
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                force_update?: boolean
                name: string
                value: { section: string; value: string }[]
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                force_update?: boolean
                name: string
                value: { section: string; value: string }[]
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                force_update?: boolean
                name: string
                value: { section: string; value: string }[]
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                force_update?: boolean
                name: string
                value: { section: string; value: string }[]
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                force_update?: boolean
                name: string
                value: { section: string; value: string }[]
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { json: { options: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { options: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { options: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { options: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { options: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { options: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cluster_conf/filter': {
      $get:
        | {
            input: { query: { names?: string } }
            output: {
              can_update_at_runtime?: boolean | undefined
              daemon_default?: string | undefined
              default?: string | undefined
              desc?: string | undefined
              enum_values?: string[] | undefined
              flags?: string[] | undefined
              level?: string | undefined
              long_desc?: string | undefined
              max?: string | undefined
              min?: string | undefined
              name?: string | undefined
              see_also?: string[] | undefined
              services?: string[] | undefined
              tags?: string[] | undefined
              type?: string | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { names?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { names?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { names?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { names?: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/cluster_conf/:name': {
      $delete:
        | {
            input: { param: { name: string } } & { query: { section: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & { query: { section: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { name: string } } & { query: { section: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { name: string } } & { query: { section: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { name: string } } & { query: { section: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { name: string } } & { query: { section: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/crush_rule': {
      $get:
        | {
            input: {}
            output: {
              max_size: number
              min_size: number
              rule_id: number
              rule_name: string
              ruleset: number
              steps: { [key: string]: unknown }[]
              type: number
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: {
              json: {
                device_class?: string
                failure_domain: string
                name: string
                pool_type?: string
                profile?: string
                root?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                device_class?: string
                failure_domain: string
                name: string
                pool_type?: string
                profile?: string
                root?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                device_class?: string
                failure_domain: string
                name: string
                pool_type?: string
                profile?: string
                root?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                device_class?: string
                failure_domain: string
                name: string
                pool_type?: string
                profile?: string
                root?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                device_class?: string
                failure_domain: string
                name: string
                pool_type?: string
                profile?: string
                root?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                device_class?: string
                failure_domain: string
                name: string
                pool_type?: string
                profile?: string
                root?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/crush_rule/:name': {
      $delete:
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 500 }
      $get:
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/daemon': {
      $get:
        | {
            input: { query: { daemon_types?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { daemon_types?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { daemon_types?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { daemon_types?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { daemon_types?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/daemon/:daemon_name': {
      $put:
        | {
            input: { param: { daemon_name: string } } & {
              json: { action?: string; container_image?: string; force?: boolean }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { daemon_name: string } } & {
              json: { action?: string; container_image?: string; force?: boolean }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { daemon_name: string } } & {
              json: { action?: string; container_image?: string; force?: boolean }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { daemon_name: string } } & {
              json: { action?: string; container_image?: string; force?: boolean }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { daemon_name: string } } & {
              json: { action?: string; container_image?: string; force?: boolean }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { daemon_name: string } } & {
              json: { action?: string; container_image?: string; force?: boolean }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/erasure_code_profile': {
      $get:
        | {
            input: {}
            output: {
              'crush-failure-domain'?: string | undefined
              k?: number | undefined
              m?: number | undefined
              name?: string | undefined
              plugin?: string | undefined
              technique?: string | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: { json: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/erasure_code_profile/:name': {
      $delete:
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 500 }
      $get:
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/feature_toggles': {
      $get:
        | {
            input: {}
            output: {
              cephfs: boolean
              iscsi: boolean
              mirroring: boolean
              nfs: boolean
              rbd: boolean
              rgw: boolean
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/feedback': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: {
              json: {
                api_key?: string
                description: string
                project: string
                subject: string
                tracker: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                api_key?: string
                description: string
                project: string
                subject: string
                tracker: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                api_key?: string
                description: string
                project: string
                subject: string
                tracker: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                api_key?: string
                description: string
                project: string
                subject: string
                tracker: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                api_key?: string
                description: string
                project: string
                subject: string
                tracker: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                api_key?: string
                description: string
                project: string
                subject: string
                tracker: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/feedback/api_key': {
      $delete:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 202 }
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: { json: { api_key: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { api_key: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { api_key: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { api_key: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { api_key: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { api_key: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/grafana/dashboards': {
      $post:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 201 }
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 202 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/grafana/url': {
      $get:
        | { input: {}; output: { instance: string }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/grafana/validation/:params': {
      $get:
        | {
            input: { param: { params: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { params: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { params: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { params: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { params: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/hardware/compression': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/hardware/hosts': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown; sort?: string; search?: string } }
            output: {
              compression?:
                | {
                    compression_ratio: number
                    efficiency_percent: number
                    fcm_drive_count: number
                    log_util_percent: number
                    phy_util_percent: number
                    savings_bytes: number
                  }
                | undefined
              firmware?: { [key: string]: unknown }[] | undefined
              health?: string | undefined
              hostname?: string | undefined
              sn?: string | undefined
              status?:
                | {
                    fans: {
                      components: {
                        chassis_id: string
                        health: string
                        id: string
                        state: string
                      }[]
                      critical: number
                      health: string
                      ok: number
                      total: number
                      unknown: number
                      warning: number
                    }
                    memory: {
                      components: {
                        chassis_id: string
                        health: string
                        id: string
                        state: string
                      }[]
                      critical: number
                      health: string
                      ok: number
                      total: number
                      unknown: number
                      warning: number
                    }
                    network: {
                      components: {
                        chassis_id: string
                        health: string
                        id: string
                        state: string
                      }[]
                      critical: number
                      health: string
                      ok: number
                      total: number
                      unknown: number
                      warning: number
                    }
                    power: {
                      components: {
                        chassis_id: string
                        health: string
                        id: string
                        state: string
                      }[]
                      critical: number
                      health: string
                      ok: number
                      total: number
                      unknown: number
                      warning: number
                    }
                    processors: {
                      components: {
                        chassis_id: string
                        health: string
                        id: string
                        state: string
                      }[]
                      critical: number
                      health: string
                      ok: number
                      total: number
                      unknown: number
                      warning: number
                    }
                    storage: {
                      components: {
                        chassis_id: string
                        health: string
                        id: string
                        state: string
                      }[]
                      critical: number
                      health: string
                      ok: number
                      total: number
                      unknown: number
                      warning: number
                    }
                    temperatures: {
                      components: {
                        chassis_id: string
                        health: string
                        id: string
                        state: string
                      }[]
                      critical: number
                      health: string
                      ok: number
                      total: number
                      unknown: number
                      warning: number
                    }
                  }
                | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; sort?: string; search?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; sort?: string; search?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; sort?: string; search?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; sort?: string; search?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/hardware/hosts/:hostname': {
      $get:
        | {
            input: { param: { hostname: string } }
            output: {
              compression: {
                compression_ratio: number
                efficiency_percent: number
                fcm_drive_count: number
                log_util_percent: number
                phy_util_percent: number
                savings_bytes: number
              }
              firmware: { [key: string]: unknown }[]
              health: string
              hostname: string
              sn: string
              status: {
                fans: {
                  components: { chassis_id: string; health: string; id: string; state: string }[]
                  critical: number
                  health: string
                  ok: number
                  total: number
                  unknown: number
                  warning: number
                }
                memory: {
                  components: { chassis_id: string; health: string; id: string; state: string }[]
                  critical: number
                  health: string
                  ok: number
                  total: number
                  unknown: number
                  warning: number
                }
                network: {
                  components: { chassis_id: string; health: string; id: string; state: string }[]
                  critical: number
                  health: string
                  ok: number
                  total: number
                  unknown: number
                  warning: number
                }
                power: {
                  components: { chassis_id: string; health: string; id: string; state: string }[]
                  critical: number
                  health: string
                  ok: number
                  total: number
                  unknown: number
                  warning: number
                }
                processors: {
                  components: { chassis_id: string; health: string; id: string; state: string }[]
                  critical: number
                  health: string
                  ok: number
                  total: number
                  unknown: number
                  warning: number
                }
                storage: {
                  components: { chassis_id: string; health: string; id: string; state: string }[]
                  critical: number
                  health: string
                  ok: number
                  total: number
                  unknown: number
                  warning: number
                }
                temperatures: {
                  components: { chassis_id: string; health: string; id: string; state: string }[]
                  critical: number
                  health: string
                  ok: number
                  total: number
                  unknown: number
                  warning: number
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/hardware/summary': {
      $get:
        | {
            input: { query: { categories?: string; hostname?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { categories?: string; hostname?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { categories?: string; hostname?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { categories?: string; hostname?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { categories?: string; hostname?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/health/full': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/health/get_cluster_capacity': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/health/get_cluster_fsid': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/health/get_telemetry_status': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/health/minimal': {
      $get:
        | {
            input: {}
            output: {
              client_perf: {
                read_bytes_sec: number
                read_op_per_sec: number
                recovering_bytes_per_sec: number
                write_bytes_sec: number
                write_op_per_sec: number
              }
              df: {
                stats: {
                  total_avail_bytes: number
                  total_bytes: number
                  total_used_raw_bytes: number
                }
              }
              fs_map: {
                filesystems: {
                  mdsmap: {
                    balancer: string
                    btime: string
                    compat: { compat: string; incompat: string; ro_compat: string }
                    created: string
                    damaged: number[]
                    data_pools: number[]
                    enabled: boolean
                    epoch: number
                    ever_allowed_features: number
                    explicitly_allowed_features: number
                    failed: number[]
                    flags: number
                    fs_name: string
                    in: number[]
                    info: string
                    last_failure: number
                    last_failure_osd_epoch: number
                    max_file_size: number
                    max_mds: number
                    metadata_pool: number
                    modified: string
                    required_client_features: string
                    root: number
                    session_autoclose: number
                    session_timeout: number
                    standby_count_wanted: number
                    stopped: number[]
                    tableserver: number
                    up: string
                  }
                  standbys: string
                }[]
              }
              health: { checks: string; mutes: string; status: string }
              hosts: number
              iscsi_daemons: { down: number; up: number }
              mgr_map: { active_name: string; standbys: string }
              mon_status: { monmap: { mons: string }; quorum: number[] }
              osd_map: { osds: { in: number; up: number }[] }
              pg_info: {
                object_stats: {
                  num_object_copies: number
                  num_objects: number
                  num_objects_degraded: number
                  num_objects_misplaced: number
                  num_objects_unfound: number
                }
                pgs_per_osd: number
                statuses: string
              }
              pools: string
              rgw: number
              scrub_status: string
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/health/snapshot': {
      $get:
        | {
            input: {}
            output: {
              fsid: string
              fsmap: { num_active: number; num_standbys: number }
              health: {
                checks: {
                  '<check_name>': {
                    muted: boolean
                    severity: string
                    summary: { count: number; message: string }
                  }
                }
                mutes: string[]
                status: string
              }
              mgrmap: { num_active: number; num_standbys: number }
              monmap: { num_mons: number; quorum: number[] }
              num_hosts: number
              num_hosts_available: number
              num_iscsi_gateways: { down: number; up: number }
              num_rgw_gateways: number
              osdmap: { in: number; num_osds: number; up: number }
              pgmap: {
                bytes_total: number
                bytes_used: number
                num_pgs: number
                num_pools: number
                pgs_by_state: { count: number; state_name: string }[]
                recovering_bytes_per_sec: number
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/host': {
      $get:
        | {
            input: {
              query: {
                sources?: string
                facts?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
                include_service_instances?: string
              }
            }
            output: {
              addr: string
              ceph_version: string
              hostname: string
              labels: string[]
              service_instances: { count: number; type: string }[]
              service_type: string
              services: { id: string; type: string }[]
              sources: { ceph: boolean; orchestrator: boolean }
              status: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                sources?: string
                facts?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
                include_service_instances?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                sources?: string
                facts?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
                include_service_instances?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                sources?: string
                facts?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
                include_service_instances?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                sources?: string
                facts?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
                include_service_instances?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { json: { addr?: string; hostname: string; labels?: string[]; status?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { addr?: string; hostname: string; labels?: string[]; status?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { addr?: string; hostname: string; labels?: string[]; status?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { addr?: string; hostname: string; labels?: string[]; status?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { addr?: string; hostname: string; labels?: string[]; status?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { addr?: string; hostname: string; labels?: string[]; status?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/host/:hostname': {
      $delete:
        | {
            input: { param: { hostname: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { hostname: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 500 }
      $get:
        | {
            input: { param: { hostname: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: { param: { hostname: string } } & {
              json: {
                drain?: boolean
                force?: boolean
                labels?: string[]
                maintenance?: boolean
                update_labels?: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { hostname: string } } & {
              json: {
                drain?: boolean
                force?: boolean
                labels?: string[]
                maintenance?: boolean
                update_labels?: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { hostname: string } } & {
              json: {
                drain?: boolean
                force?: boolean
                labels?: string[]
                maintenance?: boolean
                update_labels?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { hostname: string } } & {
              json: {
                drain?: boolean
                force?: boolean
                labels?: string[]
                maintenance?: boolean
                update_labels?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { hostname: string } } & {
              json: {
                drain?: boolean
                force?: boolean
                labels?: string[]
                maintenance?: boolean
                update_labels?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { hostname: string } } & {
              json: {
                drain?: boolean
                force?: boolean
                labels?: string[]
                maintenance?: boolean
                update_labels?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/host/:hostname/daemons': {
      $get:
        | {
            input: { param: { hostname: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/host/:hostname/devices': {
      $get:
        | {
            input: { param: { hostname: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/host/:hostname/identify_device': {
      $post:
        | {
            input: { param: { hostname: string } } & { json: { device: string; duration: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { hostname: string } } & { json: { device: string; duration: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { hostname: string } } & { json: { device: string; duration: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { hostname: string } } & { json: { device: string; duration: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { hostname: string } } & { json: { device: string; duration: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { hostname: string } } & { json: { device: string; duration: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/host/:hostname/inventory': {
      $get:
        | {
            input: { param: { hostname: string } } & { query: { refresh?: string } }
            output: {
              addr: string
              devices: {
                available: boolean
                device_id: string
                human_readable_type: string
                lsm_data: {
                  errors: string[]
                  health: string
                  ledSupport: {
                    FAILstatus: string
                    FAILsupport: string
                    IDENTstatus: string
                    IDENTsupport: string
                  }
                  linkSpeed: string
                  mediaType: string
                  rpm: string
                  serialNum: string
                  transport: string
                }
                lvs: {
                  block_uuid: string
                  cluster_fsid: string
                  cluster_name: string
                  name: string
                  osd_fsid: string
                  osd_id: string
                  osdspec_affinity: string
                  type: string
                }[]
                osd_ids: number[]
                path: string
                rejected_reasons: string[]
                sys_api: {
                  human_readable_size: string
                  locked: number
                  model: string
                  nr_requests: string
                  partitions: {
                    partition_name: {
                      holders: string[]
                      human_readable_size: string
                      sectors: string
                      sectorsize: number
                      size: number
                      start: string
                    }
                  }
                  path: string
                  removable: string
                  rev: string
                  ro: string
                  rotational: string
                  sas_address: string
                  sas_device_handle: string
                  scheduler_mode: string
                  sectors: number
                  sectorsize: string
                  size: number
                  support_discard: string
                  vendor: string
                }
              }[]
              labels: string[]
              name: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { hostname: string } } & { query: { refresh?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { hostname: string } } & { query: { refresh?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { hostname: string } } & { query: { refresh?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { hostname: string } } & { query: { refresh?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/host/:hostname/smart': {
      $get:
        | {
            input: { param: { hostname: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { hostname: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/iscsi/discoveryauth': {
      $get:
        | {
            input: {}
            output: {
              mutual_password?: string | undefined
              mutual_user?: string | undefined
              password?: string | undefined
              user?: string | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: {
              query: {
                user: string
                password: string
                mutual_user: string
                mutual_password: string
              }
            } & {
              json: { mutual_password: string; mutual_user: string; password: string; user: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                user: string
                password: string
                mutual_user: string
                mutual_password: string
              }
            } & {
              json: { mutual_password: string; mutual_user: string; password: string; user: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                user: string
                password: string
                mutual_user: string
                mutual_password: string
              }
            } & {
              json: { mutual_password: string; mutual_user: string; password: string; user: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                user: string
                password: string
                mutual_user: string
                mutual_password: string
              }
            } & {
              json: { mutual_password: string; mutual_user: string; password: string; user: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                user: string
                password: string
                mutual_user: string
                mutual_password: string
              }
            } & {
              json: { mutual_password: string; mutual_user: string; password: string; user: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                user: string
                password: string
                mutual_user: string
                mutual_password: string
              }
            } & {
              json: { mutual_password: string; mutual_user: string; password: string; user: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/iscsi/target': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                portals?: string
                target_controls?: string
                target_iqn?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                portals?: string
                target_controls?: string
                target_iqn?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                portals?: string
                target_controls?: string
                target_iqn?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                portals?: string
                target_controls?: string
                target_iqn?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                portals?: string
                target_controls?: string
                target_iqn?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                portals?: string
                target_controls?: string
                target_iqn?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/iscsi/target/:target_iqn': {
      $delete:
        | {
            input: { param: { target_iqn: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { target_iqn: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { target_iqn: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { target_iqn: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { target_iqn: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { target_iqn: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { target_iqn: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { target_iqn: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { target_iqn: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { target_iqn: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { target_iqn: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { target_iqn: string } } & {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                new_target_iqn?: string
                portals?: string
                target_controls?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { target_iqn: string } } & {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                new_target_iqn?: string
                portals?: string
                target_controls?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { target_iqn: string } } & {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                new_target_iqn?: string
                portals?: string
                target_controls?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { target_iqn: string } } & {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                new_target_iqn?: string
                portals?: string
                target_controls?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { target_iqn: string } } & {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                new_target_iqn?: string
                portals?: string
                target_controls?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { target_iqn: string } } & {
              json: {
                acl_enabled?: string
                auth?: string
                clients?: string
                disks?: string
                groups?: string
                new_target_iqn?: string
                portals?: string
                target_controls?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/logs/all': {
      $get:
        | {
            input: {}
            output: {
              audit_log: {
                addrs: { addrvec: { addr: string; nonce: number; type: string }[] }
                channel: string
                message: string
                name: string
                priority: string
                rank: string
                seq: number
                stamp: string
              }[]
              clog: string[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/loki/label/:name/values': {
      $get:
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/loki/labels': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/loki/query': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/loki/query_range': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/mgr/module': {
      $get:
        | {
            input: {}
            output: {
              always_on?: boolean | undefined
              enabled?: boolean | undefined
              name?: string | undefined
              options?:
                | {
                    Option_name: {
                      default_value: number
                      desc: string
                      enum_allowed: string[]
                      flags: number
                      level: string
                      long_desc: string
                      max: string
                      min: string
                      name: string
                      see_also: string[]
                      tags: string[]
                      type: string
                    }
                  }
                | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/mgr/module/:module_name': {
      $get:
        | {
            input: { param: { module_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { module_name: string } } & { json: { config: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { module_name: string } } & { json: { config: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { module_name: string } } & { json: { config: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { module_name: string } } & { json: { config: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { module_name: string } } & { json: { config: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { module_name: string } } & { json: { config: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/mgr/module/:module_name/disable': {
      $post:
        | {
            input: { param: { module_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { module_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/mgr/module/:module_name/enable': {
      $post:
        | {
            input: { param: { module_name: string } } & { json: { force?: boolean } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { module_name: string } } & { json: { force?: boolean } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { module_name: string } } & { json: { force?: boolean } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { module_name: string } } & { json: { force?: boolean } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { module_name: string } } & { json: { force?: boolean } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { module_name: string } } & { json: { force?: boolean } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/mgr/module/:module_name/options': {
      $get:
        | {
            input: { param: { module_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { module_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/monitor': {
      $get:
        | {
            input: {}
            output: {
              in_quorum: {
                addr: string
                name: string
                priority: number
                public_addr: string
                public_addrs: { addrvec: { addr: string; nonce: number; type: string }[] }
                rank: number
                stats: { num_sessions: number[] }
                weight: number
              }[]
              mon_status: {
                election_epoch: number
                extra_probe_peers: string[]
                feature_map: {
                  client: { features: string; num: number; release: string }[]
                  mds: { features: string; num: number; release: string }[]
                  mgr: { features: string; num: number; release: string }[]
                  mon: { features: string; num: number; release: string }[]
                }
                features: {
                  quorum_con: string
                  quorum_mon: string[]
                  required_con: string
                  required_mon: number[]
                }
                monmap: {
                  created: string
                  epoch: number
                  features: { optional: string[]; persistent: string[] }
                  fsid: string
                  min_mon_release: number
                  min_mon_release_name: string
                  modified: string
                  mons: {
                    addr: string
                    name: string
                    priority: number
                    public_addr: string
                    public_addrs: { addrvec: { addr: string; nonce: number; type: string }[] }
                    rank: number
                    stats: { num_sessions: number[] }
                    weight: number
                  }[]
                }
                name: string
                outside_quorum: string[]
                quorum: number[]
                quorum_age: number
                rank: number
                state: string
                sync_provider: string[]
              }
              out_quorum: number[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/motd': {
      $post:
        | {
            input: { json: { expires: string; message: string; severity: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { expires: string; message: string; severity: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { expires: string; message: string; severity: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { expires: string; message: string; severity: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { expires: string; message: string; severity: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { expires: string; message: string; severity: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/motd/clear': {
      $delete:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 202 }
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 204 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/multi-cluster/auth': {
      $post:
        | {
            input: {
              json: {
                cluster_alias: string
                hub_url?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                cluster_alias: string
                hub_url?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                cluster_alias: string
                hub_url?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                cluster_alias: string
                hub_url?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                cluster_alias: string
                hub_url?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                cluster_alias: string
                hub_url?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/multi-cluster/check_token_status': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/multi-cluster/delete_cluster/:cluster_name/:cluster_user': {
      $delete:
        | {
            input: { param: { cluster_name: string; cluster_user: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { cluster_name: string; cluster_user: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { cluster_name: string; cluster_user: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { cluster_name: string; cluster_user: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { cluster_name: string; cluster_user: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { cluster_name: string; cluster_user: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/multi-cluster/edit_cluster': {
      $put:
        | {
            input: {
              json: {
                cluster_alias: string
                name: string
                ssl_certificate?: string
                url: string
                username: string
                verify?: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                cluster_alias: string
                name: string
                ssl_certificate?: string
                url: string
                username: string
                verify?: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                cluster_alias: string
                name: string
                ssl_certificate?: string
                url: string
                username: string
                verify?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                cluster_alias: string
                name: string
                ssl_certificate?: string
                url: string
                username: string
                verify?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                cluster_alias: string
                name: string
                ssl_certificate?: string
                url: string
                username: string
                verify?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                cluster_alias: string
                name: string
                ssl_certificate?: string
                url: string
                username: string
                verify?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/multi-cluster/get_config': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/multi-cluster/get_prometheus_api_url': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/multi-cluster/reconnect_cluster': {
      $put:
        | {
            input: {
              json: {
                cluster_token?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                cluster_token?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                cluster_token?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                cluster_token?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                cluster_token?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                cluster_token?: string
                password?: string
                ssl_certificate?: string
                ssl_verify?: boolean
                ttl?: string
                url: string
                username?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/multi-cluster/security_config': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/multi-cluster/set_config': {
      $put:
        | {
            input: { json: { config: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { config: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { config: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { config: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { config: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { config: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/nfs-ganesha/cluster': {
      $get:
        | {
            input: { query: { info?: string } }
            output: {
              backend?:
                | {
                    hostname: string
                    ip: string
                    port?: number | undefined
                    status?: string | undefined
                  }[]
                | undefined
              deployment_type?: string | undefined
              enable_nfsv3?: boolean | undefined
              enable_rdma?: boolean | undefined
              error?: string | undefined
              ingress_mode?: string | undefined
              monitor_port?: number | undefined
              name?: string | undefined
              placement?:
                | {
                    count?: number | undefined
                    hosts?: string[] | undefined
                    label?: string | undefined
                  }
                | undefined
              port?: number | undefined
              virtual_ip?: string | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { info?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { info?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { info?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { info?: string } }; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: {
              json: {
                bind_addrs?: { [key: string]: unknown }[]
                cluster_id: string
                enable_nfsv3?: boolean
                enable_rdma?: boolean
                ingress?: boolean
                ingress_mode?: string
                ingress_placement?: string
                monitoring_addrs?: { [key: string]: unknown }[]
                monitoring_port?: number
                networks?: string[]
                placement?: string
                port?: number
                rdma_port?: number
                virtual_ip?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                bind_addrs?: { [key: string]: unknown }[]
                cluster_id: string
                enable_nfsv3?: boolean
                enable_rdma?: boolean
                ingress?: boolean
                ingress_mode?: string
                ingress_placement?: string
                monitoring_addrs?: { [key: string]: unknown }[]
                monitoring_port?: number
                networks?: string[]
                placement?: string
                port?: number
                rdma_port?: number
                virtual_ip?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                bind_addrs?: { [key: string]: unknown }[]
                cluster_id: string
                enable_nfsv3?: boolean
                enable_rdma?: boolean
                ingress?: boolean
                ingress_mode?: string
                ingress_placement?: string
                monitoring_addrs?: { [key: string]: unknown }[]
                monitoring_port?: number
                networks?: string[]
                placement?: string
                port?: number
                rdma_port?: number
                virtual_ip?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                bind_addrs?: { [key: string]: unknown }[]
                cluster_id: string
                enable_nfsv3?: boolean
                enable_rdma?: boolean
                ingress?: boolean
                ingress_mode?: string
                ingress_placement?: string
                monitoring_addrs?: { [key: string]: unknown }[]
                monitoring_port?: number
                networks?: string[]
                placement?: string
                port?: number
                rdma_port?: number
                virtual_ip?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                bind_addrs?: { [key: string]: unknown }[]
                cluster_id: string
                enable_nfsv3?: boolean
                enable_rdma?: boolean
                ingress?: boolean
                ingress_mode?: string
                ingress_placement?: string
                monitoring_addrs?: { [key: string]: unknown }[]
                monitoring_port?: number
                networks?: string[]
                placement?: string
                port?: number
                rdma_port?: number
                virtual_ip?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                bind_addrs?: { [key: string]: unknown }[]
                cluster_id: string
                enable_nfsv3?: boolean
                enable_rdma?: boolean
                ingress?: boolean
                ingress_mode?: string
                ingress_placement?: string
                monitoring_addrs?: { [key: string]: unknown }[]
                monitoring_port?: number
                networks?: string[]
                placement?: string
                port?: number
                rdma_port?: number
                virtual_ip?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nfs-ganesha/cluster/:cluster_id': {
      $delete:
        | {
            input: { param: { cluster_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { cluster_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { cluster_id: string } }
            output: {
              backend: {
                hostname: string
                ip: string
                port?: number | undefined
                status?: string | undefined
              }[]
              deployment_type?: string | undefined
              enable_nfsv3?: boolean | undefined
              enable_rdma?: boolean | undefined
              error?: string | undefined
              ingress_mode?: string | undefined
              monitor_port?: number | undefined
              name: string
              placement: {
                count?: number | undefined
                hosts?: string[] | undefined
                label?: string | undefined
              }
              port?: number | undefined
              virtual_ip?: string | undefined
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nfs-ganesha/export': {
      $get:
        | {
            input: { query: { cluster_id?: string } }
            output: {
              access_type?: string | undefined
              clients?: { access_type: string; addresses: string[]; squash: string }[] | undefined
              cluster_id?: string | undefined
              export_id?: number | undefined
              fsal?:
                | {
                    fs_name?: string | undefined
                    name: string
                    sec_label_xattr?: string | undefined
                    user_id?: string | undefined
                  }
                | undefined
              path?: string | undefined
              protocols?: number[] | undefined
              pseudo?: string | undefined
              security_label?: string | undefined
              squash?: string | undefined
              transports?: string[] | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { cluster_id?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { cluster_id?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { cluster_id?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { cluster_id?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                cluster_id: string
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: {
              access_type: string
              clients: { access_type: string; addresses: string[]; squash: string }[]
              cluster_id: string
              export_id: number
              fsal: {
                fs_name?: string | undefined
                name: string
                sec_label_xattr?: string | undefined
                user_id?: string | undefined
              }
              path: string
              protocols: number[]
              pseudo: string
              security_label: string
              squash: string
              transports: string[]
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                cluster_id: string
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                cluster_id: string
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                cluster_id: string
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                cluster_id: string
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                cluster_id: string
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nfs-ganesha/export/:cluster_id/:export_id': {
      $delete:
        | {
            input: { param: { cluster_id: string; export_id: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { cluster_id: string; export_id: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { cluster_id: string; export_id: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { cluster_id: string; export_id: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { cluster_id: string; export_id: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { cluster_id: string; export_id: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { cluster_id: string; export_id: string } }
            output: {
              access_type: string
              clients: { access_type: string; addresses: string[]; squash: string }[]
              cluster_id: string
              export_id: number
              fsal: {
                fs_name?: string | undefined
                name: string
                sec_label_xattr?: string | undefined
                user_id?: string | undefined
              }
              path: string
              protocols: number[]
              pseudo: string
              security_label: string
              squash: string
              transports: string[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { cluster_id: string; export_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { cluster_id: string; export_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { cluster_id: string; export_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { cluster_id: string; export_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { cluster_id: string; export_id: unknown } } & {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: {
              access_type: string
              clients: { access_type: string; addresses: string[]; squash: string }[]
              cluster_id: string
              export_id: number
              fsal: {
                fs_name?: string | undefined
                name: string
                sec_label_xattr?: string | undefined
                user_id?: string | undefined
              }
              path: string
              protocols: number[]
              pseudo: string
              security_label: string
              squash: string
              transports: string[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { cluster_id: string; export_id: unknown } } & {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { cluster_id: string; export_id: unknown } } & {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { cluster_id: string; export_id: unknown } } & {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { cluster_id: string; export_id: unknown } } & {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { cluster_id: string; export_id: unknown } } & {
              json: {
                access_type: string
                clients: { access_type: string; addresses: string[]; squash: string }[]
                fsal: { fs_name?: string; name: string; sec_label_xattr?: string }
                path: string
                protocols: number[]
                pseudo: string
                security_label: string
                squash: string
                transports: string[]
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/gateway': {
      $get:
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/gateway/group': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/nvmeof/gateway/io_stats': {
      $put:
        | {
            input: {
              json: {
                enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/gateway/listener_info/:nqn': {
      $get:
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/gateway/log_level': {
      $get:
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: {
              json: {
                gw_group?: string
                log_level: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                gw_group?: string
                log_level: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                gw_group?: string
                log_level: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                gw_group?: string
                log_level: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                gw_group?: string
                log_level: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                gw_group?: string
                log_level: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/gateway/refresh_network': {
      $put:
        | {
            input: {
              json: { gw_group?: string; nqn?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: { gw_group?: string; nqn?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: { gw_group?: string; nqn?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: { gw_group?: string; nqn?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: { gw_group?: string; nqn?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: { gw_group?: string; nqn?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/gateway/stats': {
      $get:
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/gateway/thread_stats': {
      $get:
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/gateway/version': {
      $get:
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { gw_group?: string; server_address?: string; traddr?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/spdk/log_level': {
      $get:
        | {
            input: {
              query: {
                all_log_flags?: unknown
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                all_log_flags?: unknown
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                all_log_flags?: unknown
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                all_log_flags?: unknown
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                all_log_flags?: unknown
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                log_level?: string
                print_level?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                log_level?: string
                print_level?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                log_level?: string
                print_level?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                log_level?: string
                print_level?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                log_level?: string
                print_level?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                log_level?: string
                print_level?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/spdk/log_level/disable': {
      $put:
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                extra_log_flags?: string[]
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem': {
      $get:
        | {
            input: {
              query: {
                nqn?: string
                serial_number?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                nqn?: string
                serial_number?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                nqn?: string
                serial_number?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                nqn?: string
                serial_number?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                nqn?: string
                serial_number?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                dhchap_key?: string
                gw_group?: string
                max_namespaces?: number
                model_name?: string
                network_mask?: string[]
                no_group_append?: boolean
                nqn: string
                port?: number
                secure_listeners?: boolean
                serial_number?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks?: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                dhchap_key?: string
                gw_group?: string
                max_namespaces?: number
                model_name?: string
                network_mask?: string[]
                no_group_append?: boolean
                nqn: string
                port?: number
                secure_listeners?: boolean
                serial_number?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks?: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                dhchap_key?: string
                gw_group?: string
                max_namespaces?: number
                model_name?: string
                network_mask?: string[]
                no_group_append?: boolean
                nqn: string
                port?: number
                secure_listeners?: boolean
                serial_number?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                dhchap_key?: string
                gw_group?: string
                max_namespaces?: number
                model_name?: string
                network_mask?: string[]
                no_group_append?: boolean
                nqn: string
                port?: number
                secure_listeners?: boolean
                serial_number?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                dhchap_key?: string
                gw_group?: string
                max_namespaces?: number
                model_name?: string
                network_mask?: string[]
                no_group_append?: boolean
                nqn: string
                port?: number
                secure_listeners?: boolean
                serial_number?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                dhchap_key?: string
                gw_group?: string
                max_namespaces?: number
                model_name?: string
                network_mask?: string[]
                no_group_append?: boolean
                nqn: string
                port?: number
                secure_listeners?: boolean
                serial_number?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn': {
      $delete:
        | {
            input: { param: { nqn: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { nqn: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/change_key': {
      $put:
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/connection': {
      $get:
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/host': {
      $get:
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_controller_key?: string
                dhchap_key?: string
                gw_group?: string
                host_nqn: string
                psk?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_controller_key?: string
                dhchap_key?: string
                gw_group?: string
                host_nqn: string
                psk?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_controller_key?: string
                dhchap_key?: string
                gw_group?: string
                host_nqn: string
                psk?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_controller_key?: string
                dhchap_key?: string
                gw_group?: string
                host_nqn: string
                psk?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_controller_key?: string
                dhchap_key?: string
                gw_group?: string
                host_nqn: string
                psk?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                dhchap_controller_key?: string
                dhchap_key?: string
                gw_group?: string
                host_nqn: string
                psk?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn': {
      $delete:
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              query: {
                force?: string
                gw_group?: string
                server_address?: string
                traddr?: string
                keep_connections?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              query: {
                force?: string
                gw_group?: string
                server_address?: string
                traddr?: string
                keep_connections?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              query: {
                force?: string
                gw_group?: string
                server_address?: string
                traddr?: string
                keep_connections?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              query: {
                force?: string
                gw_group?: string
                server_address?: string
                traddr?: string
                keep_connections?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              query: {
                force?: string
                gw_group?: string
                server_address?: string
                traddr?: string
                keep_connections?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              query: {
                force?: string
                gw_group?: string
                server_address?: string
                traddr?: string
                keep_connections?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_controller_key': {
      $put:
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_controller_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_controller_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_controller_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_controller_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_controller_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_controller_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_key': {
      $put:
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: {
                dhchap_key: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_controller_key': {
      $put:
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_key': {
      $put:
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; host_nqn: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/listener': {
      $get:
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { nqn: string } } & {
              json: {
                adrfam?: number
                force?: boolean
                gw_group?: string
                host_name: string
                secure?: boolean
                server_address?: string
                traddr: string
                trsvcid?: number
                verify_host_name?: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                adrfam?: number
                force?: boolean
                gw_group?: string
                host_name: string
                secure?: boolean
                server_address?: string
                traddr: string
                trsvcid?: number
                verify_host_name?: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                adrfam?: number
                force?: boolean
                gw_group?: string
                host_name: string
                secure?: boolean
                server_address?: string
                traddr: string
                trsvcid?: number
                verify_host_name?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                adrfam?: number
                force?: boolean
                gw_group?: string
                host_name: string
                secure?: boolean
                server_address?: string
                traddr: string
                trsvcid?: number
                verify_host_name?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                adrfam?: number
                force?: boolean
                gw_group?: string
                host_name: string
                secure?: boolean
                server_address?: string
                traddr: string
                trsvcid?: number
                verify_host_name?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                adrfam?: number
                force?: boolean
                gw_group?: string
                host_name: string
                secure?: boolean
                server_address?: string
                traddr: string
                trsvcid?: number
                verify_host_name?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/listener/:host_name/:traddr/:trsvcid': {
      $delete:
        | {
            input: {
              param: { nqn: string; host_name: string; traddr: string; trsvcid: unknown }
            } & {
              query: {
                adrfam?: unknown
                force?: string
                gw_group?: string
                server_address?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              param: { nqn: string; host_name: string; traddr: string; trsvcid: unknown }
            } & {
              query: {
                adrfam?: unknown
                force?: string
                gw_group?: string
                server_address?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: {
              param: { nqn: string; host_name: string; traddr: string; trsvcid: unknown }
            } & {
              query: {
                adrfam?: unknown
                force?: string
                gw_group?: string
                server_address?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              param: { nqn: string; host_name: string; traddr: string; trsvcid: unknown }
            } & {
              query: {
                adrfam?: unknown
                force?: string
                gw_group?: string
                server_address?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              param: { nqn: string; host_name: string; traddr: string; trsvcid: unknown }
            } & {
              query: {
                adrfam?: unknown
                force?: string
                gw_group?: string
                server_address?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              param: { nqn: string; host_name: string; traddr: string; trsvcid: unknown }
            } & {
              query: {
                adrfam?: unknown
                force?: string
                gw_group?: string
                server_address?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace': {
      $get:
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { nqn: string } } & {
              json: {
                block_size?: number
                create_image?: boolean
                disable_auto_resize?: string
                encryption_algorithm?: string
                encryption_format?: string[]
                force?: boolean
                gw_group?: string
                key_id?: string[]
                load_balancing_group?: number
                location?: string
                no_auto_visible?: boolean
                nsid?: string
                rados_namespace?: string
                rbd_data_pool?: string
                rbd_image_name: string
                rbd_image_size?: number
                rbd_pool?: string
                read_only?: string
                server_address?: string
                size?: number
                traddr?: string
                trash_image?: boolean
                uuid?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                block_size?: number
                create_image?: boolean
                disable_auto_resize?: string
                encryption_algorithm?: string
                encryption_format?: string[]
                force?: boolean
                gw_group?: string
                key_id?: string[]
                load_balancing_group?: number
                location?: string
                no_auto_visible?: boolean
                nsid?: string
                rados_namespace?: string
                rbd_data_pool?: string
                rbd_image_name: string
                rbd_image_size?: number
                rbd_pool?: string
                read_only?: string
                server_address?: string
                size?: number
                traddr?: string
                trash_image?: boolean
                uuid?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                block_size?: number
                create_image?: boolean
                disable_auto_resize?: string
                encryption_algorithm?: string
                encryption_format?: string[]
                force?: boolean
                gw_group?: string
                key_id?: string[]
                load_balancing_group?: number
                location?: string
                no_auto_visible?: boolean
                nsid?: string
                rados_namespace?: string
                rbd_data_pool?: string
                rbd_image_name: string
                rbd_image_size?: number
                rbd_pool?: string
                read_only?: string
                server_address?: string
                size?: number
                traddr?: string
                trash_image?: boolean
                uuid?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                block_size?: number
                create_image?: boolean
                disable_auto_resize?: string
                encryption_algorithm?: string
                encryption_format?: string[]
                force?: boolean
                gw_group?: string
                key_id?: string[]
                load_balancing_group?: number
                location?: string
                no_auto_visible?: boolean
                nsid?: string
                rados_namespace?: string
                rbd_data_pool?: string
                rbd_image_name: string
                rbd_image_size?: number
                rbd_pool?: string
                read_only?: string
                server_address?: string
                size?: number
                traddr?: string
                trash_image?: boolean
                uuid?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                block_size?: number
                create_image?: boolean
                disable_auto_resize?: string
                encryption_algorithm?: string
                encryption_format?: string[]
                force?: boolean
                gw_group?: string
                key_id?: string[]
                load_balancing_group?: number
                location?: string
                no_auto_visible?: boolean
                nsid?: string
                rados_namespace?: string
                rbd_data_pool?: string
                rbd_image_name: string
                rbd_image_size?: number
                rbd_pool?: string
                read_only?: string
                server_address?: string
                size?: number
                traddr?: string
                trash_image?: boolean
                uuid?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                block_size?: number
                create_image?: boolean
                disable_auto_resize?: string
                encryption_algorithm?: string
                encryption_format?: string[]
                force?: boolean
                gw_group?: string
                key_id?: string[]
                load_balancing_group?: number
                location?: string
                no_auto_visible?: boolean
                nsid?: string
                rados_namespace?: string
                rbd_data_pool?: string
                rbd_image_name: string
                rbd_image_size?: number
                rbd_pool?: string
                read_only?: string
                server_address?: string
                size?: number
                traddr?: string
                trash_image?: boolean
                uuid?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/list_hosts': {
      $get:
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/list_locations': {
      $get:
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              query: {
                nsid?: string
                uuid?: string
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid': {
      $delete:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { force?: string; gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $patch:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                load_balancing_group?: number
                location?: string
                r_mbytes_per_second?: number
                rbd_image_size?: number
                rw_ios_per_second?: number
                rw_mbytes_per_second?: number
                server_address?: string
                traddr?: string
                trash_image?: boolean
                w_mbytes_per_second?: number
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                load_balancing_group?: number
                location?: string
                r_mbytes_per_second?: number
                rbd_image_size?: number
                rw_ios_per_second?: number
                rw_mbytes_per_second?: number
                server_address?: string
                traddr?: string
                trash_image?: boolean
                w_mbytes_per_second?: number
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                load_balancing_group?: number
                location?: string
                r_mbytes_per_second?: number
                rbd_image_size?: number
                rw_ios_per_second?: number
                rw_mbytes_per_second?: number
                server_address?: string
                traddr?: string
                trash_image?: boolean
                w_mbytes_per_second?: number
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                load_balancing_group?: number
                location?: string
                r_mbytes_per_second?: number
                rbd_image_size?: number
                rw_ios_per_second?: number
                rw_mbytes_per_second?: number
                server_address?: string
                traddr?: string
                trash_image?: boolean
                w_mbytes_per_second?: number
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                load_balancing_group?: number
                location?: string
                r_mbytes_per_second?: number
                rbd_image_size?: number
                rw_ios_per_second?: number
                rw_mbytes_per_second?: number
                server_address?: string
                traddr?: string
                trash_image?: boolean
                w_mbytes_per_second?: number
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/add_host': {
      $put:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_load_balancing_group': {
      $put:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                load_balancing_group?: number
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                load_balancing_group?: number
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                load_balancing_group?: number
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                load_balancing_group?: number
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                load_balancing_group?: number
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                load_balancing_group?: number
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_location': {
      $put:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                location: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                location: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                location: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                location: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                location: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                location: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_visibility': {
      $put:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_visible: boolean
                force?: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_visible: boolean
                force?: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_visible: boolean
                force?: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_visible: boolean
                force?: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_visible: boolean
                force?: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_visible: boolean
                force?: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/del_host': {
      $put:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                host_nqn: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats': {
      $get:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              query: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size': {
      $put:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/resize': {
      $put:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_image_size: number
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_image_size: number
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_image_size: number
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_image_size: number
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_image_size: number
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_image_size: number
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_auto_resize': {
      $put:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_resize_enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_resize_enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_resize_enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_resize_enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_resize_enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                auto_resize_enabled: boolean
                gw_group?: string
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_qos': {
      $put:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                r_mbytes_per_second?: number
                rw_ios_per_second?: number
                rw_mbytes_per_second?: number
                server_address?: string
                traddr?: string
                w_mbytes_per_second?: number
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                r_mbytes_per_second?: number
                rw_ios_per_second?: number
                rw_mbytes_per_second?: number
                server_address?: string
                traddr?: string
                w_mbytes_per_second?: number
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                r_mbytes_per_second?: number
                rw_ios_per_second?: number
                rw_mbytes_per_second?: number
                server_address?: string
                traddr?: string
                w_mbytes_per_second?: number
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                r_mbytes_per_second?: number
                rw_ios_per_second?: number
                rw_mbytes_per_second?: number
                server_address?: string
                traddr?: string
                w_mbytes_per_second?: number
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                r_mbytes_per_second?: number
                rw_ios_per_second?: number
                rw_mbytes_per_second?: number
                server_address?: string
                traddr?: string
                w_mbytes_per_second?: number
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                force?: boolean
                gw_group?: string
                r_mbytes_per_second?: number
                rw_ios_per_second?: number
                rw_mbytes_per_second?: number
                server_address?: string
                traddr?: string
                w_mbytes_per_second?: number
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_rbd_trash_image': {
      $put:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_trash_image_on_delete: boolean
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_trash_image_on_delete: boolean
                server_address?: string
                traddr?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_trash_image_on_delete: boolean
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_trash_image_on_delete: boolean
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_trash_image_on_delete: boolean
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: {
                gw_group?: string
                rbd_trash_image_on_delete: boolean
                server_address?: string
                traddr?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/unpin': {
      $put:
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string; nsid: string } } & {
              json: { gw_group?: string; server_address?: string; traddr?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/nvmeof/subsystem/:nqn/use_group_config_network_masks': {
      $put:
        | {
            input: { param: { nqn: string } } & {
              json: {
                gw_group?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                gw_group?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                gw_group?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                gw_group?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                gw_group?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { nqn: string } } & {
              json: {
                gw_group?: string
                server_address?: string
                traddr?: string
                use_group_config_network_masks: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/osd': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown; search?: string; sort?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; search?: string; sort?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; search?: string; sort?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; search?: string; sort?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; search?: string; sort?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { json: { data: string; method: string; tracking_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { data: string; method: string; tracking_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { data: string; method: string; tracking_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { data: string; method: string; tracking_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { data: string; method: string; tracking_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { data: string; method: string; tracking_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/osd/flags': {
      $get:
        | { input: {}; output: { list_of_flags: string[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: { json: { flags: string[] } }
            output: { list_of_flags: string[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { flags: string[] } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { flags: string[] } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { flags: string[] } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { flags: string[] } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { flags: string[] } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/osd/flags/individual': {
      $get:
        | { input: {}; output: { flags: string[]; osd: number }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: {
              json: {
                flags: { nodown?: boolean; noin?: boolean; noout?: boolean; noup?: boolean }
                ids: number[]
              }
            }
            output: { added: string[]; ids: number[]; removed: string[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                flags: { nodown?: boolean; noin?: boolean; noout?: boolean; noup?: boolean }
                ids: number[]
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                flags: { nodown?: boolean; noin?: boolean; noout?: boolean; noup?: boolean }
                ids: number[]
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                flags: { nodown?: boolean; noin?: boolean; noout?: boolean; noup?: boolean }
                ids: number[]
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                flags: { nodown?: boolean; noin?: boolean; noout?: boolean; noup?: boolean }
                ids: number[]
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                flags: { nodown?: boolean; noin?: boolean; noout?: boolean; noup?: boolean }
                ids: number[]
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/osd/safe_to_delete': {
      $get:
        | {
            input: { query: { svc_ids: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { svc_ids: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { svc_ids: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { svc_ids: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { svc_ids: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/osd/safe_to_destroy': {
      $get:
        | {
            input: { query: { ids: string } }
            output: {
              active: number[]
              is_safe_to_destroy: boolean
              missing_stats: string[]
              safe_to_destroy: string[]
              stored_pgs: string[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { ids: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { ids: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { ids: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { ids: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/osd/settings': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/osd/:svc_id': {
      $delete:
        | {
            input: { param: { svc_id: string } } & {
              query: { preserve_id?: string; force?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { svc_id: string } } & {
              query: { preserve_id?: string; force?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { svc_id: string } } & {
              query: { preserve_id?: string; force?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { svc_id: string } } & {
              query: { preserve_id?: string; force?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { svc_id: string } } & {
              query: { preserve_id?: string; force?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { svc_id: string } } & {
              query: { preserve_id?: string; force?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { svc_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: { param: { svc_id: string } } & { json: { device_class: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { svc_id: string } } & { json: { device_class: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { svc_id: string } } & { json: { device_class: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { svc_id: string } } & { json: { device_class: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { svc_id: string } } & { json: { device_class: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { svc_id: string } } & { json: { device_class: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/osd/:svc_id/destroy': {
      $post:
        | {
            input: { param: { svc_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { svc_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/osd/:svc_id/devices': {
      $get:
        | {
            input: { param: { svc_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/osd/:svc_id/histogram': {
      $get:
        | {
            input: { param: { svc_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/osd/:svc_id/mark': {
      $put:
        | {
            input: { param: { svc_id: string } } & { json: { action: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { svc_id: string } } & { json: { action: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { svc_id: string } } & { json: { action: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { svc_id: string } } & { json: { action: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { svc_id: string } } & { json: { action: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { svc_id: string } } & { json: { action: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/osd/:svc_id/purge': {
      $post:
        | {
            input: { param: { svc_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { svc_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/osd/:svc_id/reweight': {
      $post:
        | {
            input: { param: { svc_id: string } } & { json: { weight: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { svc_id: string } } & { json: { weight: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { svc_id: string } } & { json: { weight: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { svc_id: string } } & { json: { weight: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { svc_id: string } } & { json: { weight: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { svc_id: string } } & { json: { weight: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/osd/:svc_id/scrub': {
      $post:
        | {
            input: { param: { svc_id: string } } & { query: { deep?: string } } & {
              json: { deep?: boolean }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { svc_id: string } } & { query: { deep?: string } } & {
              json: { deep?: boolean }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { svc_id: string } } & { query: { deep?: string } } & {
              json: { deep?: boolean }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { svc_id: string } } & { query: { deep?: string } } & {
              json: { deep?: boolean }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { svc_id: string } } & { query: { deep?: string } } & {
              json: { deep?: boolean }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { svc_id: string } } & { query: { deep?: string } } & {
              json: { deep?: boolean }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/osd/:svc_id/smart': {
      $get:
        | {
            input: { param: { svc_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/perf_counters': {
      $get:
        | {
            input: {}
            output: {
              'mon.a': {
                '.cache_bytes': {
                  description: string
                  nick: string
                  priority: number
                  type: number
                  units: number
                  value: number
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/perf_counters/mds/:service_id': {
      $get:
        | {
            input: { param: { service_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/perf_counters/mgr/:service_id': {
      $get:
        | {
            input: { param: { service_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/perf_counters/mon/:service_id': {
      $get:
        | {
            input: { param: { service_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/perf_counters/osd/:service_id': {
      $get:
        | {
            input: { param: { service_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/perf_counters/rbd-mirror/:service_id': {
      $get:
        | {
            input: { param: { service_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/perf_counters/rgw/:service_id': {
      $get:
        | {
            input: { param: { service_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/perf_counters/tcmu-runner/:service_id': {
      $get:
        | {
            input: { param: { service_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/pool': {
      $get:
        | {
            input: { query: { attrs?: string; stats?: string } }
            output: {
              application_metadata?: string[] | undefined
              auid?: number | undefined
              cache_min_evict_age?: number | undefined
              cache_min_flush_age?: number | undefined
              cache_mode?: string | undefined
              cache_target_dirty_high_ratio_micro?: number | undefined
              cache_target_dirty_ratio_micro?: number | undefined
              cache_target_full_ratio_micro?: number | undefined
              create_time?: string | undefined
              crush_rule?: string | undefined
              erasure_code_profile?: string | undefined
              expected_num_objects?: number | undefined
              fast_read?: boolean | undefined
              flags?: number | undefined
              flags_names?: string | undefined
              grade_table?: string[] | undefined
              hit_set_count?: number | undefined
              hit_set_grade_decay_rate?: number | undefined
              hit_set_params?: { type: string } | undefined
              hit_set_period?: number | undefined
              hit_set_search_last_n?: number | undefined
              last_change?: string | undefined
              last_force_op_resend?: string | undefined
              last_force_op_resend_preluminous?: string | undefined
              last_force_op_resend_prenautilus?: string | undefined
              last_pg_merge_meta?:
                | {
                    last_epoch_clean: number
                    last_epoch_started: number
                    ready_epoch: number
                    source_pgid: string
                    source_version: string
                    target_version: string
                  }
                | undefined
              min_read_recency_for_promote?: number | undefined
              min_size?: number | undefined
              min_write_recency_for_promote?: number | undefined
              object_hash?: number | undefined
              options?: { pg_num_max: number; pg_num_min: number } | undefined
              pg_autoscale_mode?: string | undefined
              pg_num?: number | undefined
              pg_num_pending?: number | undefined
              pg_num_target?: number | undefined
              pg_placement_num?: number | undefined
              pg_placement_num_target?: number | undefined
              pool?: number | undefined
              pool_name?: string | undefined
              pool_snaps?: string[] | undefined
              quota_max_bytes?: number | undefined
              quota_max_objects?: number | undefined
              read_tier?: number | undefined
              removed_snaps?: string[] | undefined
              size?: number | undefined
              snap_epoch?: number | undefined
              snap_mode?: string | undefined
              snap_seq?: number | undefined
              stripe_width?: number | undefined
              target_max_bytes?: number | undefined
              target_max_objects?: number | undefined
              tier_of?: number | undefined
              tiers?: string[] | undefined
              type?: string | undefined
              use_gmt_hitset?: boolean | undefined
              write_tier?: number | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { attrs?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { attrs?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { attrs?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { attrs?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { json: { pool?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { pool?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { pool?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { pool?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { pool?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { pool?: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/pool/:pool_name': {
      $delete:
        | {
            input: { param: { pool_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 500 }
      $get:
        | {
            input: { param: { pool_name: string } } & { query: { attrs?: string; stats?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string } } & { query: { attrs?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string } } & { query: { attrs?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string } } & { query: { attrs?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string } } & { query: { attrs?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { pool_name: string } } & {
              json: {
                application_metadata?: string
                configuration?: string
                flags?: string
                rbd_mirroring?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string } } & {
              json: {
                application_metadata?: string
                configuration?: string
                flags?: string
                rbd_mirroring?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string } } & {
              json: {
                application_metadata?: string
                configuration?: string
                flags?: string
                rbd_mirroring?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string } } & {
              json: {
                application_metadata?: string
                configuration?: string
                flags?: string
                rbd_mirroring?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string } } & {
              json: {
                application_metadata?: string
                configuration?: string
                flags?: string
                rbd_mirroring?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string } } & {
              json: {
                application_metadata?: string
                configuration?: string
                flags?: string
                rbd_mirroring?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/pool/:pool_name/configuration': {
      $get:
        | {
            input: { param: { pool_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/pool/:pool_name/migrate': {
      $post:
        | {
            input: { param: { pool_name: string } } & {
              json: {
                autoscale_mode?: string
                bulk?: string
                crimson?: string
                enable_ec_optimizations?: string
                erasure_code_profile?: string
                expected_num_objects?: number
                force_pg_limit?: string
                pg_num?: number
                pg_num_max?: number
                pg_num_min?: number
                pgp_num?: number
                pool_type?: string
                rule?: string
                size?: number
                target_size_bytes?: number
                target_size_ratio?: number
                yes_i_really_mean_it?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { pool_name: string } } & {
              json: {
                autoscale_mode?: string
                bulk?: string
                crimson?: string
                enable_ec_optimizations?: string
                erasure_code_profile?: string
                expected_num_objects?: number
                force_pg_limit?: string
                pg_num?: number
                pg_num_max?: number
                pg_num_min?: number
                pgp_num?: number
                pool_type?: string
                rule?: string
                size?: number
                target_size_bytes?: number
                target_size_ratio?: number
                yes_i_really_mean_it?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { pool_name: string } } & {
              json: {
                autoscale_mode?: string
                bulk?: string
                crimson?: string
                enable_ec_optimizations?: string
                erasure_code_profile?: string
                expected_num_objects?: number
                force_pg_limit?: string
                pg_num?: number
                pg_num_max?: number
                pg_num_min?: number
                pgp_num?: number
                pool_type?: string
                rule?: string
                size?: number
                target_size_bytes?: number
                target_size_ratio?: number
                yes_i_really_mean_it?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { pool_name: string } } & {
              json: {
                autoscale_mode?: string
                bulk?: string
                crimson?: string
                enable_ec_optimizations?: string
                erasure_code_profile?: string
                expected_num_objects?: number
                force_pg_limit?: string
                pg_num?: number
                pg_num_max?: number
                pg_num_min?: number
                pgp_num?: number
                pool_type?: string
                rule?: string
                size?: number
                target_size_bytes?: number
                target_size_ratio?: number
                yes_i_really_mean_it?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pool_name: string } } & {
              json: {
                autoscale_mode?: string
                bulk?: string
                crimson?: string
                enable_ec_optimizations?: string
                erasure_code_profile?: string
                expected_num_objects?: number
                force_pg_limit?: string
                pg_num?: number
                pg_num_max?: number
                pg_num_min?: number
                pgp_num?: number
                pool_type?: string
                rule?: string
                size?: number
                target_size_bytes?: number
                target_size_ratio?: number
                yes_i_really_mean_it?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { pool_name: string } } & {
              json: {
                autoscale_mode?: string
                bulk?: string
                crimson?: string
                enable_ec_optimizations?: string
                erasure_code_profile?: string
                expected_num_objects?: number
                force_pg_limit?: string
                pg_num?: number
                pg_num_max?: number
                pg_num_min?: number
                pgp_num?: number
                pool_type?: string
                rule?: string
                size?: number
                target_size_bytes?: number
                target_size_ratio?: number
                yes_i_really_mean_it?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/prometheus': {
      $get:
        | {
            input: { query: { cluster_filter?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { cluster_filter?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { cluster_filter?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { cluster_filter?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { cluster_filter?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/prometheus/alertgroup': {
      $get:
        | {
            input: { query: { cluster_filter?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { cluster_filter?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { cluster_filter?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { cluster_filter?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { cluster_filter?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/prometheus/data': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/prometheus/notifications': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/prometheus/prometheus_query_data': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/prometheus/remove_remote_write': {
      $put:
        | {
            input: { json: { url: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { url: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { url: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { url: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { url: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { url: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/prometheus/rules': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/prometheus/set_remote_write': {
      $put:
        | {
            input: { json: { remote_write_allowed_metrics: string; remote_write_url: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { remote_write_allowed_metrics: string; remote_write_url: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { remote_write_allowed_metrics: string; remote_write_url: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { remote_write_allowed_metrics: string; remote_write_url: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { remote_write_allowed_metrics: string; remote_write_url: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { remote_write_allowed_metrics: string; remote_write_url: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/prometheus/silence': {
      $post:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 201 }
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 202 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/prometheus/silence/:s_id': {
      $delete:
        | {
            input: { param: { s_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { s_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { s_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { s_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { s_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { s_id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/prometheus/silences': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/rgw/accounts': {
      $get:
        | {
            input: { query: { daemon_name?: string; detailed?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { daemon_name?: string; detailed?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { daemon_name?: string; detailed?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { daemon_name?: string; detailed?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { daemon_name?: string; detailed?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/accounts/exists': {
      $get:
        | {
            input: { query: { account_name: string; daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { account_name: string; daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { account_name: string; daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { account_name: string; daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { account_name: string; daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/accounts/:account_id': {
      $delete:
        | {
            input: { param: { account_id: string } } & { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { account_id: string } } & { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { account_id: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account_id: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { account_id: string } } & { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account_id: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { account_id: string } } & {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { account_id: string } } & {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account_id: string } } & {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: string } } & {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account_id: string } } & {
              json: {
                account_name: string
                daemon_name?: string
                email?: string
                max_access_keys?: number
                max_buckets?: number
                max_group?: number
                max_roles?: number
                max_users?: number
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/accounts/:account_id/quota': {
      $put:
        | {
            input: { param: { account_id: string } } & {
              json: { enabled: string; max_objects: string; max_size: string; quota_type: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              json: { enabled: string; max_objects: string; max_size: string; quota_type: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { account_id: string } } & {
              json: { enabled: string; max_objects: string; max_size: string; quota_type: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account_id: string } } & {
              json: { enabled: string; max_objects: string; max_size: string; quota_type: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: string } } & {
              json: { enabled: string; max_objects: string; max_size: string; quota_type: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account_id: string } } & {
              json: { enabled: string; max_objects: string; max_size: string; quota_type: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/accounts/:account_id/quota/status': {
      $put:
        | {
            input: { param: { account_id: string } } & {
              json: { quota_status: string; quota_type: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              json: { quota_status: string; quota_type: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { account_id: string } } & {
              json: { quota_status: string; quota_type: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account_id: string } } & {
              json: { quota_status: string; quota_type: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: string } } & {
              json: { quota_status: string; quota_type: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account_id: string } } & {
              json: { quota_status: string; quota_type: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/accounts/:account_id/roles': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account_id: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account_id: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & {
              json: { role_assume_policy_doc?: string; role_name?: string; role_path?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { role_assume_policy_doc?: string; role_name?: string; role_path?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { role_assume_policy_doc?: string; role_name?: string; role_path?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { role_assume_policy_doc?: string; role_name?: string; role_path?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { role_assume_policy_doc?: string; role_name?: string; role_path?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { role_assume_policy_doc?: string; role_name?: string; role_path?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { account_id: unknown } } & {
              json: { max_session_duration: string; role_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { max_session_duration: string; role_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { max_session_duration: string; role_name: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { max_session_duration: string; role_name: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { max_session_duration: string; role_name: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { max_session_duration: string; role_name: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/accounts/:account_id/roles/:role_name': {
      $delete:
        | {
            input: { param: { role_name: string; account_id: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { role_name: string; account_id: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { role_name: string; account_id: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { role_name: string; account_id: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { role_name: string; account_id: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { role_name: string; account_id: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { role_name: string; account_id: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { role_name: string; account_id: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { role_name: string; account_id: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { role_name: string; account_id: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { role_name: string; account_id: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/accounts/:account_id/roles/:role_name/policy': {
      $get:
        | {
            input: { param: { role_name: string; account_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { role_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { role_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { role_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { role_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { role_name: string; account_id: string } } & {
              json: { policy_doc: string; policy_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { role_name: string; account_id: string } } & {
              json: { policy_doc: string; policy_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { role_name: string; account_id: string } } & {
              json: { policy_doc: string; policy_name: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { role_name: string; account_id: string } } & {
              json: { policy_doc: string; policy_name: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { role_name: string; account_id: string } } & {
              json: { policy_doc: string; policy_name: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { role_name: string; account_id: string } } & {
              json: { policy_doc: string; policy_name: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name': {
      $delete:
        | {
            input: { param: { role_name: string; policy_name: string; account_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { role_name: string; policy_name: string; account_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { role_name: string; policy_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { role_name: string; policy_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { role_name: string; policy_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { role_name: string; policy_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { role_name: string; policy_name: string; account_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { role_name: string; policy_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { role_name: string; policy_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { role_name: string; policy_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { role_name: string; policy_name: string; account_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/bucket': {
      $get:
        | {
            input: { query: { stats?: string; daemon_name?: string; uid?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { stats?: string; daemon_name?: string; uid?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { stats?: string; daemon_name?: string; uid?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { stats?: string; daemon_name?: string; uid?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { stats?: string; daemon_name?: string; uid?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                bucket: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lock_enabled?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                placement_target?: string
                replication?: string
                tags?: string
                uid: string
                zonegroup?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                bucket: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lock_enabled?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                placement_target?: string
                replication?: string
                tags?: string
                uid: string
                zonegroup?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                bucket: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lock_enabled?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                placement_target?: string
                replication?: string
                tags?: string
                uid: string
                zonegroup?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                bucket: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lock_enabled?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                placement_target?: string
                replication?: string
                tags?: string
                uid: string
                zonegroup?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                bucket: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lock_enabled?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                placement_target?: string
                replication?: string
                tags?: string
                uid: string
                zonegroup?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                bucket: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lock_enabled?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                placement_target?: string
                replication?: string
                tags?: string
                uid: string
                zonegroup?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/bucket/deleteEncryption': {
      $delete:
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/bucket/getEncryption': {
      $get:
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/bucket/getEncryptionConfig': {
      $get:
        | {
            input: { query: { daemon_name?: string; owner?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/bucket/lifecycle': {
      $get:
        | {
            input: {
              query: { bucket_name?: string; daemon_name?: string; owner?: string; tenant?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { bucket_name?: string; daemon_name?: string; owner?: string; tenant?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: { bucket_name?: string; daemon_name?: string; owner?: string; tenant?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: { bucket_name?: string; daemon_name?: string; owner?: string; tenant?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: { bucket_name?: string; daemon_name?: string; owner?: string; tenant?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                lifecycle?: string
                owner?: string
                tenant?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                lifecycle?: string
                owner?: string
                tenant?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                lifecycle?: string
                owner?: string
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                lifecycle?: string
                owner?: string
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                lifecycle?: string
                owner?: string
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                lifecycle?: string
                owner?: string
                tenant?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/bucket/notification': {
      $delete:
        | {
            input: {
              query: {
                bucket_name: string
                notification_id: string
                daemon_name?: string
                owner?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                bucket_name: string
                notification_id: string
                daemon_name?: string
                owner?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: {
              query: {
                bucket_name: string
                notification_id: string
                daemon_name?: string
                owner?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                bucket_name: string
                notification_id: string
                daemon_name?: string
                owner?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                bucket_name: string
                notification_id: string
                daemon_name?: string
                owner?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                bucket_name: string
                notification_id: string
                daemon_name?: string
                owner?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { bucket_name: string; daemon_name?: string; owner?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: {
              json: {
                bucket_name: string
                daemon_name?: string
                notification?: string
                owner?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                bucket_name: string
                daemon_name?: string
                notification?: string
                owner?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                bucket_name: string
                daemon_name?: string
                notification?: string
                owner?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                bucket_name: string
                daemon_name?: string
                notification?: string
                owner?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                bucket_name: string
                daemon_name?: string
                notification?: string
                owner?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                bucket_name: string
                daemon_name?: string
                notification?: string
                owner?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/bucket/ratelimit': {
      $get:
        | {
            input: { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/bucket/setEncryptionConfig': {
      $put:
        | {
            input: {
              json: {
                config?: string
                daemon_name?: string
                encryption_type?: string
                kms_provider?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                config?: string
                daemon_name?: string
                encryption_type?: string
                kms_provider?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                config?: string
                daemon_name?: string
                encryption_type?: string
                kms_provider?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                config?: string
                daemon_name?: string
                encryption_type?: string
                kms_provider?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                config?: string
                daemon_name?: string
                encryption_type?: string
                kms_provider?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                config?: string
                daemon_name?: string
                encryption_type?: string
                kms_provider?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/bucket/:bucket': {
      $delete:
        | {
            input: { param: { bucket: string } } & { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { bucket: string } } & { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { bucket: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { bucket: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { bucket: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { bucket: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { bucket: string } } & { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bucket: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { bucket: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { bucket: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { bucket: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { bucket: string } } & {
              json: {
                bucket_id: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lifecycle?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                mfa_delete?: string
                mfa_token_pin?: string
                mfa_token_serial?: string
                replication?: string
                tags?: string
                uid?: string
                versioning_state?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bucket: string } } & {
              json: {
                bucket_id: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lifecycle?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                mfa_delete?: string
                mfa_token_pin?: string
                mfa_token_serial?: string
                replication?: string
                tags?: string
                uid?: string
                versioning_state?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { bucket: string } } & {
              json: {
                bucket_id: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lifecycle?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                mfa_delete?: string
                mfa_token_pin?: string
                mfa_token_serial?: string
                replication?: string
                tags?: string
                uid?: string
                versioning_state?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { bucket: string } } & {
              json: {
                bucket_id: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lifecycle?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                mfa_delete?: string
                mfa_token_pin?: string
                mfa_token_serial?: string
                replication?: string
                tags?: string
                uid?: string
                versioning_state?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { bucket: string } } & {
              json: {
                bucket_id: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lifecycle?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                mfa_delete?: string
                mfa_token_pin?: string
                mfa_token_serial?: string
                replication?: string
                tags?: string
                uid?: string
                versioning_state?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { bucket: string } } & {
              json: {
                bucket_id: string
                bucket_policy?: string
                canned_acl?: string
                daemon_name?: string
                encryption_state?: string
                encryption_type?: string
                key_id?: string
                lifecycle?: string
                lock_mode?: string
                lock_retention_period_days?: string
                lock_retention_period_years?: string
                mfa_delete?: string
                mfa_token_pin?: string
                mfa_token_serial?: string
                replication?: string
                tags?: string
                uid?: string
                versioning_state?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/bucket/:uid/ratelimit': {
      $get:
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_read_bytes: string
                max_read_ops: string
                max_write_bytes: string
                max_write_ops: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_read_bytes: string
                max_read_ops: string
                max_write_bytes: string
                max_write_ops: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_read_bytes: string
                max_read_ops: string
                max_write_bytes: string
                max_write_ops: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_read_bytes: string
                max_read_ops: string
                max_write_bytes: string
                max_write_ops: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_read_bytes: string
                max_read_ops: string
                max_write_bytes: string
                max_write_ops: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_read_bytes: string
                max_read_ops: string
                max_write_bytes: string
                max_write_ops: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/daemon': {
      $get:
        | {
            input: {}
            output: {
              http_port?: number | undefined
              id?: string | undefined
              port?: number | undefined
              server_hostname?: string | undefined
              version?: string | undefined
              zone_name?: string | undefined
              zonegroup_name?: string | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/rgw/daemon/set_multisite_config': {
      $put:
        | {
            input: {
              json: {
                daemon_name?: string
                realm_name?: string
                zone_name?: string
                zonegroup_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                daemon_name?: string
                realm_name?: string
                zone_name?: string
                zonegroup_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                daemon_name?: string
                realm_name?: string
                zone_name?: string
                zonegroup_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                daemon_name?: string
                realm_name?: string
                zone_name?: string
                zonegroup_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                daemon_name?: string
                realm_name?: string
                zone_name?: string
                zonegroup_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                daemon_name?: string
                realm_name?: string
                zone_name?: string
                zonegroup_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/daemon/:svc_id': {
      $get:
        | {
            input: { param: { svc_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { svc_id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/rgw/multisite/sync-flow': {
      $put:
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_zone?: string
                flow_id: string
                flow_type: string
                group_id: string
                source_zone?: string
                zones?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_zone?: string
                flow_id: string
                flow_type: string
                group_id: string
                source_zone?: string
                zones?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_zone?: string
                flow_id: string
                flow_type: string
                group_id: string
                source_zone?: string
                zones?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_zone?: string
                flow_id: string
                flow_type: string
                group_id: string
                source_zone?: string
                zones?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_zone?: string
                flow_id: string
                flow_type: string
                group_id: string
                source_zone?: string
                zones?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_zone?: string
                flow_id: string
                flow_type: string
                group_id: string
                source_zone?: string
                zones?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/multisite/sync-flow/:flow_id/:flow_type/:group_id': {
      $delete:
        | {
            input: { param: { flow_id: string; flow_type: string; group_id: string } } & {
              query: {
                source_zone?: string
                destination_zone?: string
                zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { flow_id: string; flow_type: string; group_id: string } } & {
              query: {
                source_zone?: string
                destination_zone?: string
                zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { flow_id: string; flow_type: string; group_id: string } } & {
              query: {
                source_zone?: string
                destination_zone?: string
                zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { flow_id: string; flow_type: string; group_id: string } } & {
              query: {
                source_zone?: string
                destination_zone?: string
                zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { flow_id: string; flow_type: string; group_id: string } } & {
              query: {
                source_zone?: string
                destination_zone?: string
                zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { flow_id: string; flow_type: string; group_id: string } } & {
              query: {
                source_zone?: string
                destination_zone?: string
                zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/multisite/sync-pipe': {
      $put:
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_bucket?: string
                destination_zones: string
                group_id: string
                mode?: string
                pipe_id: string
                source_bucket?: string
                source_zones: string
                user?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_bucket?: string
                destination_zones: string
                group_id: string
                mode?: string
                pipe_id: string
                source_bucket?: string
                source_zones: string
                user?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_bucket?: string
                destination_zones: string
                group_id: string
                mode?: string
                pipe_id: string
                source_bucket?: string
                source_zones: string
                user?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_bucket?: string
                destination_zones: string
                group_id: string
                mode?: string
                pipe_id: string
                source_bucket?: string
                source_zones: string
                user?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_bucket?: string
                destination_zones: string
                group_id: string
                mode?: string
                pipe_id: string
                source_bucket?: string
                source_zones: string
                user?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                bucket_name?: string
                daemon_name?: string
                destination_bucket?: string
                destination_zones: string
                group_id: string
                mode?: string
                pipe_id: string
                source_bucket?: string
                source_zones: string
                user?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/multisite/sync-pipe/:group_id/:pipe_id': {
      $delete:
        | {
            input: { param: { group_id: string; pipe_id: string } } & {
              query: {
                source_zones?: string
                destination_zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { group_id: string; pipe_id: string } } & {
              query: {
                source_zones?: string
                destination_zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { group_id: string; pipe_id: string } } & {
              query: {
                source_zones?: string
                destination_zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { group_id: string; pipe_id: string } } & {
              query: {
                source_zones?: string
                destination_zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { group_id: string; pipe_id: string } } & {
              query: {
                source_zones?: string
                destination_zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { group_id: string; pipe_id: string } } & {
              query: {
                source_zones?: string
                destination_zones?: string
                bucket_name?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/multisite/sync-policy': {
      $get:
        | {
            input: {
              query: {
                bucket_name?: string
                zonegroup_name?: string
                all_policy?: string
                daemon_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                bucket_name?: string
                zonegroup_name?: string
                all_policy?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                bucket_name?: string
                zonegroup_name?: string
                all_policy?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                bucket_name?: string
                zonegroup_name?: string
                all_policy?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                bucket_name?: string
                zonegroup_name?: string
                all_policy?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/multisite/sync-policy-group': {
      $post:
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: { bucket_name?: string; daemon_name?: string; group_id: string; status: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/multisite/sync-policy-group/:group_id': {
      $delete:
        | {
            input: { param: { group_id: string } } & {
              query: { bucket_name?: string; daemon_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { group_id: string } } & {
              query: { bucket_name?: string; daemon_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { group_id: string } } & {
              query: { bucket_name?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { group_id: string } } & {
              query: { bucket_name?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { group_id: string } } & {
              query: { bucket_name?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { group_id: string } } & {
              query: { bucket_name?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { group_id: string } } & {
              query: { bucket_name?: string; daemon_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_id: string } } & {
              query: { bucket_name?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { group_id: string } } & {
              query: { bucket_name?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { group_id: string } } & {
              query: { bucket_name?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { group_id: string } } & {
              query: { bucket_name?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/multisite/sync_status': {
      $get:
        | {
            input: { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/realm': {
      $get:
        | {
            input: { query: { replicable?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { replicable?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { replicable?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { replicable?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { replicable?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { json: { default: string; realm_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { default: string; realm_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { default: string; realm_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { default: string; realm_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { default: string; realm_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { default: string; realm_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/realm/get_all_realms_info': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/rgw/realm/get_realm_tokens': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/rgw/realm/import_realm_token': {
      $post:
        | {
            input: {
              json: {
                placement_spec?: string
                port: string
                realm_token: string
                tier_type?: string
                zone_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                placement_spec?: string
                port: string
                realm_token: string
                tier_type?: string
                zone_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                placement_spec?: string
                port: string
                realm_token: string
                tier_type?: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                placement_spec?: string
                port: string
                realm_token: string
                tier_type?: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                placement_spec?: string
                port: string
                realm_token: string
                tier_type?: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                placement_spec?: string
                port: string
                realm_token: string
                tier_type?: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/realm/:realm_name': {
      $delete:
        | {
            input: { param: { realm_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { realm_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { realm_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { realm_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { realm_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { realm_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { realm_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { realm_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { realm_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { realm_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { realm_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { realm_name: string } } & {
              json: { default?: string; new_realm_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { realm_name: string } } & {
              json: { default?: string; new_realm_name: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { realm_name: string } } & {
              json: { default?: string; new_realm_name: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { realm_name: string } } & {
              json: { default?: string; new_realm_name: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { realm_name: string } } & {
              json: { default?: string; new_realm_name: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { realm_name: string } } & {
              json: { default?: string; new_realm_name: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/site': {
      $get:
        | {
            input: { query: { query?: string; daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { query?: string; daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { query?: string; daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { query?: string; daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/topic': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: {
              json: {
                ack_level?: string
                amqp_exchange?: string
                ca_location?: string
                cloud_events?: string
                daemon_name?: string
                kafka_brokers?: string
                max_retries?: string
                mechanism?: string
                name: string
                opaque_data?: string
                owner?: string
                persistent?: boolean
                policy?: string
                push_endpoint?: string
                retry_sleep_duration?: string
                time_to_live?: string
                use_ssl?: boolean
                verify_ssl?: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                ack_level?: string
                amqp_exchange?: string
                ca_location?: string
                cloud_events?: string
                daemon_name?: string
                kafka_brokers?: string
                max_retries?: string
                mechanism?: string
                name: string
                opaque_data?: string
                owner?: string
                persistent?: boolean
                policy?: string
                push_endpoint?: string
                retry_sleep_duration?: string
                time_to_live?: string
                use_ssl?: boolean
                verify_ssl?: boolean
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                ack_level?: string
                amqp_exchange?: string
                ca_location?: string
                cloud_events?: string
                daemon_name?: string
                kafka_brokers?: string
                max_retries?: string
                mechanism?: string
                name: string
                opaque_data?: string
                owner?: string
                persistent?: boolean
                policy?: string
                push_endpoint?: string
                retry_sleep_duration?: string
                time_to_live?: string
                use_ssl?: boolean
                verify_ssl?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                ack_level?: string
                amqp_exchange?: string
                ca_location?: string
                cloud_events?: string
                daemon_name?: string
                kafka_brokers?: string
                max_retries?: string
                mechanism?: string
                name: string
                opaque_data?: string
                owner?: string
                persistent?: boolean
                policy?: string
                push_endpoint?: string
                retry_sleep_duration?: string
                time_to_live?: string
                use_ssl?: boolean
                verify_ssl?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                ack_level?: string
                amqp_exchange?: string
                ca_location?: string
                cloud_events?: string
                daemon_name?: string
                kafka_brokers?: string
                max_retries?: string
                mechanism?: string
                name: string
                opaque_data?: string
                owner?: string
                persistent?: boolean
                policy?: string
                push_endpoint?: string
                retry_sleep_duration?: string
                time_to_live?: string
                use_ssl?: boolean
                verify_ssl?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                ack_level?: string
                amqp_exchange?: string
                ca_location?: string
                cloud_events?: string
                daemon_name?: string
                kafka_brokers?: string
                max_retries?: string
                mechanism?: string
                name: string
                opaque_data?: string
                owner?: string
                persistent?: boolean
                policy?: string
                push_endpoint?: string
                retry_sleep_duration?: string
                time_to_live?: string
                use_ssl?: boolean
                verify_ssl?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/topic/:key': {
      $delete:
        | {
            input: { param: { key: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { key: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 500 }
      $get:
        | {
            input: { param: { key: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { key: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/rgw/user': {
      $get:
        | {
            input: { query: { daemon_name?: string; detailed?: string } }
            output: { list_of_users: string[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { daemon_name?: string; detailed?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { daemon_name?: string; detailed?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { daemon_name?: string; detailed?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { daemon_name?: string; detailed?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                access_key?: string
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name: string
                email?: string
                generate_key?: string
                max_buckets?: string
                secret_key?: string
                suspended?: string
                system?: string
                uid: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                access_key?: string
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name: string
                email?: string
                generate_key?: string
                max_buckets?: string
                secret_key?: string
                suspended?: string
                system?: string
                uid: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                access_key?: string
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name: string
                email?: string
                generate_key?: string
                max_buckets?: string
                secret_key?: string
                suspended?: string
                system?: string
                uid: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                access_key?: string
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name: string
                email?: string
                generate_key?: string
                max_buckets?: string
                secret_key?: string
                suspended?: string
                system?: string
                uid: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                access_key?: string
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name: string
                email?: string
                generate_key?: string
                max_buckets?: string
                secret_key?: string
                suspended?: string
                system?: string
                uid: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                access_key?: string
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name: string
                email?: string
                generate_key?: string
                max_buckets?: string
                secret_key?: string
                suspended?: string
                system?: string
                uid: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/user/get_emails': {
      $get:
        | {
            input: { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/user/ratelimit': {
      $get:
        | {
            input: { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/user/:uid': {
      $delete:
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string; stats?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string; stats?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { uid: string } } & {
              json: {
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name?: string
                email?: string
                max_buckets?: string
                suspended?: string
                system?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name?: string
                email?: string
                max_buckets?: string
                suspended?: string
                system?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name?: string
                email?: string
                max_buckets?: string
                suspended?: string
                system?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name?: string
                email?: string
                max_buckets?: string
                suspended?: string
                system?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name?: string
                email?: string
                max_buckets?: string
                suspended?: string
                system?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                account_id?: number
                account_policies?: number
                account_root_user?: number
                daemon_name?: string
                display_name?: string
                email?: string
                max_buckets?: string
                suspended?: string
                system?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/user/:uid/capability': {
      $delete:
        | {
            input: { param: { uid: string } } & {
              query: { type: string; perm: string; daemon_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { uid: string } } & {
              query: { type: string; perm: string; daemon_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { uid: string } } & {
              query: { type: string; perm: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & {
              query: { type: string; perm: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & {
              query: { type: string; perm: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & {
              query: { type: string; perm: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { uid: string } } & {
              json: { daemon_name?: string; perm: string; type: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { uid: string } } & {
              json: { daemon_name?: string; perm: string; type: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { uid: string } } & {
              json: { daemon_name?: string; perm: string; type: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & {
              json: { daemon_name?: string; perm: string; type: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & {
              json: { daemon_name?: string; perm: string; type: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & {
              json: { daemon_name?: string; perm: string; type: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/user/:uid/key': {
      $delete:
        | {
            input: { param: { uid: string } } & {
              query: {
                key_type?: string
                subuser?: string
                access_key?: string
                daemon_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { uid: string } } & {
              query: {
                key_type?: string
                subuser?: string
                access_key?: string
                daemon_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { uid: string } } & {
              query: {
                key_type?: string
                subuser?: string
                access_key?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & {
              query: {
                key_type?: string
                subuser?: string
                access_key?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & {
              query: {
                key_type?: string
                subuser?: string
                access_key?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & {
              query: {
                key_type?: string
                subuser?: string
                access_key?: string
                daemon_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { uid: string } } & {
              json: {
                access_key?: string
                daemon_name?: string
                generate_key?: string
                key_type?: string
                secret_key?: string
                subuser?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                access_key?: string
                daemon_name?: string
                generate_key?: string
                key_type?: string
                secret_key?: string
                subuser?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                access_key?: string
                daemon_name?: string
                generate_key?: string
                key_type?: string
                secret_key?: string
                subuser?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                access_key?: string
                daemon_name?: string
                generate_key?: string
                key_type?: string
                secret_key?: string
                subuser?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                access_key?: string
                daemon_name?: string
                generate_key?: string
                key_type?: string
                secret_key?: string
                subuser?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                access_key?: string
                daemon_name?: string
                generate_key?: string
                key_type?: string
                secret_key?: string
                subuser?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/user/:uid/quota': {
      $get:
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_objects: string
                max_size_kb: number
                quota_type: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_objects: string
                max_size_kb: number
                quota_type: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_objects: string
                max_size_kb: number
                quota_type: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_objects: string
                max_size_kb: number
                quota_type: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_objects: string
                max_size_kb: number
                quota_type: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled: string
                max_objects: string
                max_size_kb: number
                quota_type: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/user/:uid/ratelimit': {
      $get:
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & { query: { daemon_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled?: boolean
                max_read_bytes?: number
                max_read_ops?: number
                max_write_bytes?: number
                max_write_ops?: number
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled?: boolean
                max_read_bytes?: number
                max_read_ops?: number
                max_write_bytes?: number
                max_write_ops?: number
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled?: boolean
                max_read_bytes?: number
                max_read_ops?: number
                max_write_bytes?: number
                max_write_ops?: number
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled?: boolean
                max_read_bytes?: number
                max_read_ops?: number
                max_write_bytes?: number
                max_write_ops?: number
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled?: boolean
                max_read_bytes?: number
                max_read_ops?: number
                max_write_bytes?: number
                max_write_ops?: number
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                daemon_name?: string
                enabled?: boolean
                max_read_bytes?: number
                max_read_ops?: number
                max_write_bytes?: number
                max_write_ops?: number
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/user/:uid/subuser': {
      $post:
        | {
            input: { param: { uid: string } } & {
              json: {
                access: string
                access_key?: string
                daemon_name?: string
                generate_secret?: string
                key_type?: string
                secret_key?: string
                subuser: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                access: string
                access_key?: string
                daemon_name?: string
                generate_secret?: string
                key_type?: string
                secret_key?: string
                subuser: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                access: string
                access_key?: string
                daemon_name?: string
                generate_secret?: string
                key_type?: string
                secret_key?: string
                subuser: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                access: string
                access_key?: string
                daemon_name?: string
                generate_secret?: string
                key_type?: string
                secret_key?: string
                subuser: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                access: string
                access_key?: string
                daemon_name?: string
                generate_secret?: string
                key_type?: string
                secret_key?: string
                subuser: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string } } & {
              json: {
                access: string
                access_key?: string
                daemon_name?: string
                generate_secret?: string
                key_type?: string
                secret_key?: string
                subuser: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/user/:uid/subuser/:subuser': {
      $delete:
        | {
            input: { param: { uid: string; subuser: string } } & {
              query: { purge_keys?: string; daemon_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { uid: string; subuser: string } } & {
              query: { purge_keys?: string; daemon_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { uid: string; subuser: string } } & {
              query: { purge_keys?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { uid: string; subuser: string } } & {
              query: { purge_keys?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uid: string; subuser: string } } & {
              query: { purge_keys?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uid: string; subuser: string } } & {
              query: { purge_keys?: string; daemon_name?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/zone': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: {
              json: {
                access_key?: string
                default?: boolean
                master?: boolean
                secret_key?: string
                sync_from?: string
                sync_from_all?: string
                tier_type?: string
                zone_endpoints?: string
                zone_name: string
                zonegroup_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                access_key?: string
                default?: boolean
                master?: boolean
                secret_key?: string
                sync_from?: string
                sync_from_all?: string
                tier_type?: string
                zone_endpoints?: string
                zone_name: string
                zonegroup_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                access_key?: string
                default?: boolean
                master?: boolean
                secret_key?: string
                sync_from?: string
                sync_from_all?: string
                tier_type?: string
                zone_endpoints?: string
                zone_name: string
                zonegroup_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                access_key?: string
                default?: boolean
                master?: boolean
                secret_key?: string
                sync_from?: string
                sync_from_all?: string
                tier_type?: string
                zone_endpoints?: string
                zone_name: string
                zonegroup_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                access_key?: string
                default?: boolean
                master?: boolean
                secret_key?: string
                sync_from?: string
                sync_from_all?: string
                tier_type?: string
                zone_endpoints?: string
                zone_name: string
                zonegroup_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                access_key?: string
                default?: boolean
                master?: boolean
                secret_key?: string
                sync_from?: string
                sync_from_all?: string
                tier_type?: string
                zone_endpoints?: string
                zone_name: string
                zonegroup_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/zone/create_system_user': {
      $put:
        | {
            input: { json: { userName: string; zoneName: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { userName: string; zoneName: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { userName: string; zoneName: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { userName: string; zoneName: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { userName: string; zoneName: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { userName: string; zoneName: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/zone/get_all_zones_info': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/rgw/zone/get_pool_names': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/rgw/zone/get_user_list': {
      $get:
        | {
            input: { query: { zoneName?: string; realmName?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { zoneName?: string; realmName?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { zoneName?: string; realmName?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { zoneName?: string; realmName?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { zoneName?: string; realmName?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/zone/storage-class': {
      $post:
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                compression?: string
                data_pool: string
                placement_target: string
                storage_class: string
                zone_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/zone/:zone_name': {
      $delete:
        | {
            input: { param: { zone_name: string } } & {
              query: {
                delete_pools: string
                pools?: string
                zonegroup_name?: string
                realm_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { zone_name: string } } & {
              query: {
                delete_pools: string
                pools?: string
                zonegroup_name?: string
                realm_name?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { zone_name: string } } & {
              query: {
                delete_pools: string
                pools?: string
                zonegroup_name?: string
                realm_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { zone_name: string } } & {
              query: {
                delete_pools: string
                pools?: string
                zonegroup_name?: string
                realm_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { zone_name: string } } & {
              query: {
                delete_pools: string
                pools?: string
                zonegroup_name?: string
                realm_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { zone_name: string } } & {
              query: {
                delete_pools: string
                pools?: string
                zonegroup_name?: string
                realm_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { zone_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { zone_name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { zone_name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { zone_name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { zone_name: string } }; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: { param: { zone_name: string } } & {
              json: {
                access_key?: string
                compression?: string
                data_extra_pool?: string
                data_pool?: string
                data_pool_class?: string
                default?: string
                index_pool?: string
                master?: string
                new_zone_name: string
                placement_target?: string
                secret_key?: string
                storage_class?: string
                sync_from?: string
                sync_from_all?: string
                sync_from_rm?: string
                tier_type?: string
                zone_endpoints?: string
                zonegroup_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { zone_name: string } } & {
              json: {
                access_key?: string
                compression?: string
                data_extra_pool?: string
                data_pool?: string
                data_pool_class?: string
                default?: string
                index_pool?: string
                master?: string
                new_zone_name: string
                placement_target?: string
                secret_key?: string
                storage_class?: string
                sync_from?: string
                sync_from_all?: string
                sync_from_rm?: string
                tier_type?: string
                zone_endpoints?: string
                zonegroup_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { zone_name: string } } & {
              json: {
                access_key?: string
                compression?: string
                data_extra_pool?: string
                data_pool?: string
                data_pool_class?: string
                default?: string
                index_pool?: string
                master?: string
                new_zone_name: string
                placement_target?: string
                secret_key?: string
                storage_class?: string
                sync_from?: string
                sync_from_all?: string
                sync_from_rm?: string
                tier_type?: string
                zone_endpoints?: string
                zonegroup_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { zone_name: string } } & {
              json: {
                access_key?: string
                compression?: string
                data_extra_pool?: string
                data_pool?: string
                data_pool_class?: string
                default?: string
                index_pool?: string
                master?: string
                new_zone_name: string
                placement_target?: string
                secret_key?: string
                storage_class?: string
                sync_from?: string
                sync_from_all?: string
                sync_from_rm?: string
                tier_type?: string
                zone_endpoints?: string
                zonegroup_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { zone_name: string } } & {
              json: {
                access_key?: string
                compression?: string
                data_extra_pool?: string
                data_pool?: string
                data_pool_class?: string
                default?: string
                index_pool?: string
                master?: string
                new_zone_name: string
                placement_target?: string
                secret_key?: string
                storage_class?: string
                sync_from?: string
                sync_from_all?: string
                sync_from_rm?: string
                tier_type?: string
                zone_endpoints?: string
                zonegroup_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { zone_name: string } } & {
              json: {
                access_key?: string
                compression?: string
                data_extra_pool?: string
                data_pool?: string
                data_pool_class?: string
                default?: string
                index_pool?: string
                master?: string
                new_zone_name: string
                placement_target?: string
                secret_key?: string
                storage_class?: string
                sync_from?: string
                sync_from_all?: string
                sync_from_rm?: string
                tier_type?: string
                zone_endpoints?: string
                zonegroup_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/zonegroup': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: {
              json: {
                default?: string
                master?: string
                realm_name: string
                zonegroup_endpoints?: string
                zonegroup_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                default?: string
                master?: string
                realm_name: string
                zonegroup_endpoints?: string
                zonegroup_name: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                default?: string
                master?: string
                realm_name: string
                zonegroup_endpoints?: string
                zonegroup_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                default?: string
                master?: string
                realm_name: string
                zonegroup_endpoints?: string
                zonegroup_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                default?: string
                master?: string
                realm_name: string
                zonegroup_endpoints?: string
                zonegroup_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                default?: string
                master?: string
                realm_name: string
                zonegroup_endpoints?: string
                zonegroup_name: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/zonegroup/get_all_zonegroups_info': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/:placement_id': {
      $get:
        | {
            input: { param: { placement_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { placement_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { placement_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { placement_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { placement_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/zonegroup/storage-class': {
      $post:
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { placement_targets?: string; zone_group: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class': {
      $delete:
        | {
            input: { param: { placement_id: string; storage_class: string } } & {
              query: { zone_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { placement_id: string; storage_class: string } } & {
              query: { zone_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { placement_id: string; storage_class: string } } & {
              query: { zone_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { placement_id: string; storage_class: string } } & {
              query: { zone_name?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { placement_id: string; storage_class: string } } & {
              query: { zone_name?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { placement_id: string; storage_class: string } } & {
              query: { zone_name?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/rgw/zonegroup/:zonegroup_name': {
      $delete:
        | {
            input: { param: { zonegroup_name: string } } & {
              query: { delete_pools: string; pools?: string; realm_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { zonegroup_name: string } } & {
              query: { delete_pools: string; pools?: string; realm_name?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { zonegroup_name: string } } & {
              query: { delete_pools: string; pools?: string; realm_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { zonegroup_name: string } } & {
              query: { delete_pools: string; pools?: string; realm_name?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { zonegroup_name: string } } & {
              query: { delete_pools: string; pools?: string; realm_name?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { zonegroup_name: string } } & {
              query: { delete_pools: string; pools?: string; realm_name?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { zonegroup_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { zonegroup_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { zonegroup_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { zonegroup_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { zonegroup_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { zonegroup_name: string } } & {
              json: {
                add_zones?: string
                default?: string
                master?: string
                new_zonegroup_name: string
                placement_targets?: string
                realm_name: string
                remove_zones?: string
                zonegroup_endpoints?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { zonegroup_name: string } } & {
              json: {
                add_zones?: string
                default?: string
                master?: string
                new_zonegroup_name: string
                placement_targets?: string
                realm_name: string
                remove_zones?: string
                zonegroup_endpoints?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { zonegroup_name: string } } & {
              json: {
                add_zones?: string
                default?: string
                master?: string
                new_zonegroup_name: string
                placement_targets?: string
                realm_name: string
                remove_zones?: string
                zonegroup_endpoints?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { zonegroup_name: string } } & {
              json: {
                add_zones?: string
                default?: string
                master?: string
                new_zonegroup_name: string
                placement_targets?: string
                realm_name: string
                remove_zones?: string
                zonegroup_endpoints?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { zonegroup_name: string } } & {
              json: {
                add_zones?: string
                default?: string
                master?: string
                new_zonegroup_name: string
                placement_targets?: string
                realm_name: string
                remove_zones?: string
                zonegroup_endpoints?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { zonegroup_name: string } } & {
              json: {
                add_zones?: string
                default?: string
                master?: string
                new_zonegroup_name: string
                placement_targets?: string
                realm_name: string
                remove_zones?: string
                zonegroup_endpoints?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/role': {
      $get:
        | {
            input: {}
            output: {
              description?: string | undefined
              name?: string | undefined
              scopes_permissions?: { cephfs: string[] } | undefined
              system?: boolean | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: { json: { description?: string; name?: string; scopes_permissions?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { description?: string; name?: string; scopes_permissions?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { description?: string; name?: string; scopes_permissions?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { description?: string; name?: string; scopes_permissions?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { description?: string; name?: string; scopes_permissions?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { description?: string; name?: string; scopes_permissions?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/role/:name': {
      $delete:
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 500 }
      $get:
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: { param: { name: string } } & {
              json: { description?: string; scopes_permissions?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              json: { description?: string; scopes_permissions?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & {
              json: { description?: string; scopes_permissions?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              json: { description?: string; scopes_permissions?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { name: string } } & {
              json: { description?: string; scopes_permissions?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { name: string } } & {
              json: { description?: string; scopes_permissions?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/role/:name/clone': {
      $post:
        | {
            input: { param: { name: string } } & { json: { new_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { name: string } } & { json: { new_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & { json: { new_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { name: string } } & { json: { new_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { name: string } } & { json: { new_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { name: string } } & { json: { new_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/service': {
      $get:
        | {
            input: {
              query: {
                service_name?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                service_name?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                service_name?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                service_name?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                service_name?: string
                offset?: unknown
                limit?: unknown
                search?: string
                sort?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { json: { service_name: string; service_spec: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { service_name: string; service_spec: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { service_name: string; service_spec: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { service_name: string; service_spec: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { service_name: string; service_spec: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { service_name: string; service_spec: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/service/certificate': {
      $get:
        | {
            input: {
              query: {
                status?: string
                scope?: string
                service_type?: string
                include_cephadm_signed?: string
              }
            }
            output: {
              cert_name?: string | undefined
              common_name?: string | undefined
              days_to_expiration?: number | undefined
              expiry_date?: string | undefined
              issuer?: string | undefined
              scope?: string | undefined
              signed_by?: string | undefined
              status?: string | undefined
              target?: string | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                status?: string
                scope?: string
                service_type?: string
                include_cephadm_signed?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                status?: string
                scope?: string
                service_type?: string
                include_cephadm_signed?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                status?: string
                scope?: string
                service_type?: string
                include_cephadm_signed?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                status?: string
                scope?: string
                service_type?: string
                include_cephadm_signed?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/service/certificate/root-ca': {
      $get:
        | { input: {}; output: { certificate: string }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/service/certificate/:service_name': {
      $get:
        | {
            input: { param: { service_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/service/known_types': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/service/:service_name': {
      $delete:
        | {
            input: { param: { service_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { service_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { service_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { service_name: string } } & { json: { service_spec: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_name: string } } & { json: { service_spec: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { service_name: string } } & { json: { service_spec: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_name: string } } & { json: { service_spec: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_name: string } } & { json: { service_spec: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_name: string } } & { json: { service_spec: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/service/:service_name/daemons': {
      $get:
        | {
            input: { param: { service_name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { service_name: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/settings': {
      $get:
        | {
            input: { query: { names?: string } }
            output: {
              default?: boolean | undefined
              name?: string | undefined
              type?: string | undefined
              value?: boolean | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { names?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { names?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { names?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { names?: string } }; output: {}; outputFormat: string; status: 500 }
      $put:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 202 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/settings/:name': {
      $delete:
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 500 }
      $get:
        | {
            input: { param: { name: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: { param: { name: string } } & { json: { value: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { json: { value: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & { json: { value: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { name: string } } & { json: { value: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { name: string } } & { json: { value: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { name: string } } & { json: { value: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/smb/cluster': {
      $get:
        | {
            input: {}
            output: {
              auth_mode?: string | undefined
              cluster_id?: string | undefined
              custom_dns?: string[] | undefined
              domain_settings?:
                | { join_sources: { ref: string; source_type: string }[]; realm: string }
                | undefined
              intent?: string | undefined
              placement?: { count: number } | undefined
              public_addrs?: { address: string; destination: string }[] | undefined
              resource_type?: string | undefined
              user_group_settings?: { ref: string; source_type: string }[] | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: { json: { cluster_resource: string } }
            output: {
              results: {
                resource: {
                  auth_mode: string
                  cluster_id: string
                  custom_dns: string[]
                  domain_settings: {
                    join_sources: { ref: string; source_type: string }[]
                    realm: string
                  }
                  intent: string
                  placement: { count: number }
                  public_addrs: { address: string; destination: string }[]
                  resource_type: string
                  user_group_settings: { ref: string; source_type: string }[]
                }
                state: string
                success: boolean
              }[]
              success: boolean
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { cluster_resource: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { cluster_resource: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { cluster_resource: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { cluster_resource: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { cluster_resource: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/smb/cluster/:cluster_id': {
      $delete:
        | {
            input: { param: { cluster_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { cluster_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { cluster_id: string } }
            output: {
              auth_mode: string
              cluster_id: string
              custom_dns: string[]
              domain_settings: {
                join_sources: { ref: string; source_type: string }[]
                realm: string
              }
              intent: string
              placement: { count: number }
              public_addrs: { address: string; destination: string }[]
              resource_type: string
              user_group_settings: { ref: string; source_type: string }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { cluster_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/smb/joinauth': {
      $get:
        | {
            input: {}
            output: {
              auth?: { password: string; username: string } | undefined
              auth_id?: string | undefined
              intent?: string | undefined
              linked_to_cluster?: string | undefined
              resource_type?: string | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: { json: { join_auth: string } }
            output: {
              results: {
                resource: {
                  auth: { password: string; username: string }
                  auth_id: string
                  intent: string
                  linked_to_cluster: string
                  resource_type: string
                }
                state: string
                success: boolean
              }[]
              success: boolean
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { join_auth: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | { input: { json: { join_auth: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: { join_auth: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: { join_auth: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { json: { join_auth: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/smb/joinauth/:auth_id': {
      $delete:
        | {
            input: { param: { auth_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { auth_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { auth_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { auth_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { auth_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { auth_id: string } }; output: {}; outputFormat: string; status: 500 }
      $get:
        | {
            input: { param: { auth_id: string } }
            output: {
              auth: { password: string; username: string }
              auth_id: string
              intent: string
              linked_to_cluster: string
              resource_type: string
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { auth_id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { auth_id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { auth_id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { auth_id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/smb/share': {
      $get:
        | {
            input: { query: { cluster_id?: string } }
            output: {
              browseable: boolean
              cephfs: {
                path: string
                provider: string
                subvolume: string
                subvolumegroup: string
                volume: string
              }
              cluster_id: string
              intent: string
              name: string
              read_bw_limit: number
              read_delay_max: number
              read_iops_limit: number
              readonly: boolean
              resource_type: string
              share_id: string
              write_bw_limit: number
              write_delay_max: number
              write_iops_limit: number
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { cluster_id?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { cluster_id?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { cluster_id?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { cluster_id?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { json: { share_resource: string } }
            output: {
              results: {
                resource: {
                  browseable: boolean
                  cephfs: {
                    path: string
                    provider: string
                    subvolume: string
                    subvolumegroup: string
                    volume: string
                  }
                  cluster_id: string
                  intent: string
                  name: string
                  read_bw_limit: number
                  read_delay_max: number
                  read_iops_limit: number
                  readonly: boolean
                  resource_type: string
                  share_id: string
                  write_bw_limit: number
                  write_delay_max: number
                  write_iops_limit: number
                }
                state: string
                success: boolean
              }[]
              success: boolean
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { share_resource: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { share_resource: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { share_resource: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { share_resource: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { share_resource: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/smb/share/qos': {
      $put:
        | {
            input: {
              json: {
                cluster_id: string
                read_bw_limit?: number
                read_delay_max?: number
                read_iops_limit?: number
                share_id: string
                write_bw_limit?: number
                write_delay_max?: number
                write_iops_limit?: number
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                cluster_id: string
                read_bw_limit?: number
                read_delay_max?: number
                read_iops_limit?: number
                share_id: string
                write_bw_limit?: number
                write_delay_max?: number
                write_iops_limit?: number
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                cluster_id: string
                read_bw_limit?: number
                read_delay_max?: number
                read_iops_limit?: number
                share_id: string
                write_bw_limit?: number
                write_delay_max?: number
                write_iops_limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                cluster_id: string
                read_bw_limit?: number
                read_delay_max?: number
                read_iops_limit?: number
                share_id: string
                write_bw_limit?: number
                write_delay_max?: number
                write_iops_limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                cluster_id: string
                read_bw_limit?: number
                read_delay_max?: number
                read_iops_limit?: number
                share_id: string
                write_bw_limit?: number
                write_delay_max?: number
                write_iops_limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                cluster_id: string
                read_bw_limit?: number
                read_delay_max?: number
                read_iops_limit?: number
                share_id: string
                write_bw_limit?: number
                write_delay_max?: number
                write_iops_limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/smb/share/:cluster_id/:share_id': {
      $delete:
        | {
            input: { param: { cluster_id: string; share_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { cluster_id: string; share_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { cluster_id: string; share_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { cluster_id: string; share_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { cluster_id: string; share_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { cluster_id: string; share_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { cluster_id: string; share_id: string } }
            output: {
              browseable: boolean
              cephfs: {
                path: string
                provider: string
                subvolume: string
                subvolumegroup: string
                volume: string
              }
              cluster_id: string
              intent: string
              name: string
              read_bw_limit: number
              read_delay_max: number
              read_iops_limit: number
              readonly: boolean
              resource_type: string
              share_id: string
              write_bw_limit: number
              write_delay_max: number
              write_iops_limit: number
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { cluster_id: string; share_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { cluster_id: string; share_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { cluster_id: string; share_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { cluster_id: string; share_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/smb/usersgroups': {
      $get:
        | {
            input: {}
            output: {
              intent?: string | undefined
              linked_to_cluster?: string | undefined
              resource_type?: string | undefined
              users_groups_id?: string | undefined
              values?:
                | { groups: { name: string }[]; users: { name: string; password: string }[] }
                | undefined
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: { json: { usersgroups: string } }
            output: {
              results: {
                resource: {
                  results: {
                    resource: {
                      auth: { password: string; username: string }
                      auth_id: string
                      intent: string
                      linked_to_cluster: string
                      resource_type: string
                    }
                    state: string
                    success: boolean
                  }[]
                  success: boolean
                }
                state: string
                success: boolean
              }[]
              success: boolean
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { usersgroups: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { usersgroups: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { usersgroups: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { usersgroups: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { usersgroups: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/smb/usersgroups/:users_groups_id': {
      $delete:
        | {
            input: { param: { users_groups_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { users_groups_id: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { users_groups_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { users_groups_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { users_groups_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { users_groups_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
      $get:
        | {
            input: { param: { users_groups_id: string } }
            output: {
              intent: string
              linked_to_cluster: string
              resource_type: string
              users_groups_id: string
              values: { groups: { name: string }[]; users: { name: string; password: string }[] }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { users_groups_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { users_groups_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { users_groups_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { users_groups_id: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/summary': {
      $get:
        | {
            input: {}
            output: {
              executing_tasks: string[]
              finished_tasks: {
                begin_time: string
                duration: number
                end_time: string
                exception: string
                metadata: { pool: number }
                name: string
                progress: number
                ret_value: string
                success: boolean
              }[]
              have_mon_connection: string
              health_status: string
              mgr_host: string
              mgr_id: string
              rbd_mirroring: { errors: number; warnings: number }
              version: string
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/task': {
      $get:
        | {
            input: { query: { name?: string } }
            output: {
              executing_tasks: string
              finished_tasks: {
                begin_time: string
                duration: number
                end_time: string
                exception: boolean
                metadata: { pool: number }
                name: string
                progress: number
                ret_value: boolean
                success: boolean
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/telemetry': {
      $put:
        | {
            input: { json: { enable?: boolean; license_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { enable?: boolean; license_name?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { enable?: boolean; license_name?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { enable?: boolean; license_name?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { enable?: boolean; license_name?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { enable?: boolean; license_name?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/telemetry/report': {
      $get:
        | {
            input: {}
            output: {
              device_report: string
              report: {
                balancer: { active: boolean; mode: string }
                channels: string[]
                channels_available: string[]
                config: { active_changed: string[]; cluster_changed: string[] }
                crashes: number[]
                created: string
                crush: {
                  bucket_algs: { straw2: number }
                  bucket_sizes: { '1': number; '3': number }
                  bucket_types: { '1': number; '11': number }
                  compat_weight_set: boolean
                  device_classes: number[]
                  num_buckets: number
                  num_devices: number
                  num_rules: number
                  num_types: number
                  num_weight_sets: number
                  tunables: {
                    allowed_bucket_algs: number
                    choose_local_fallback_tries: number
                    choose_local_tries: number
                    choose_total_tries: number
                    chooseleaf_descend_once: number
                    chooseleaf_stable: number
                    chooseleaf_vary_r: number
                    has_v2_rules: number
                    has_v3_rules: number
                    has_v4_buckets: number
                    has_v5_rules: number
                    legacy_tunables: number
                    minimum_required_version: string
                    optimal_tunables: number
                    profile: string
                    require_feature_tunables: number
                    require_feature_tunables2: number
                    require_feature_tunables3: number
                    require_feature_tunables5: number
                    straw_calc_version: number
                  }
                }
                fs: {
                  count: number
                  feature_flags: { enable_multiple: boolean; ever_enabled_multiple: boolean }
                  filesystems: number[]
                  num_standby_mds: number
                  total_num_mds: number
                }
                hosts: {
                  num: number
                  num_with_mds: number
                  num_with_mgr: number
                  num_with_mon: number
                  num_with_osd: number
                }
                leaderboard: boolean
                license: string
                metadata: {
                  mon: {
                    arch: { x86_64: number }
                    ceph_version: { 'ceph version 16.0.0-3151-gf202994fcf': number }
                    cpu: { 'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': number }
                    distro: { centos: number }
                    distro_description: { 'CentOS Linux 8 (Core)': number }
                    kernel_description: { '#1 SMP Wed Jul 1 19:53:01 UTC 2020': number }
                    kernel_version: { '5.7.7-200.fc32.x86_64': number }
                    os: { Linux: number }
                  }
                  osd: {
                    arch: { x86_64: number }
                    ceph_version: { 'ceph version 16.0.0-3151-gf202994fcf': number }
                    cpu: { 'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': number }
                    distro: { centos: number }
                    distro_description: { 'CentOS Linux 8 (Core)': number }
                    kernel_description: { '#1 SMP Wed Jul 1 19:53:01 UTC 2020': number }
                    kernel_version: { '5.7.7-200.fc32.x86_64': number }
                    os: { Linux: number }
                    osd_objectstore: { bluestore: number }
                    rotational: { '1': number }
                  }
                }
                mon: {
                  count: number
                  features: { optional: number[]; persistent: string[] }
                  ipv4_addr_mons: number
                  ipv6_addr_mons: number
                  min_mon_release: number
                  v1_addr_mons: number
                  v2_addr_mons: number
                }
                osd: {
                  cluster_network: boolean
                  count: number
                  require_min_compat_client: string
                  require_osd_release: string
                }
                pools: {
                  cache_mode: string
                  erasure_code_profile: string
                  min_size: number
                  pg_autoscale_mode: string
                  pg_num: number
                  pgp_num: number
                  pool: number
                  size: number
                  target_max_bytes: number
                  target_max_objects: number
                  type: string
                }[]
                rbd: {
                  mirroring_by_pool: boolean[]
                  num_images_by_pool: number[]
                  num_pools: number
                }
                report_id: string
                report_timestamp: string
                report_version: number
                rgw: { count: number; frontends: string[]; zonegroups: number; zones: number }
                services: { rgw: number }
                usage: {
                  pg_num: number
                  pools: number
                  total_avail_bytes: number
                  total_bytes: number
                  total_used_bytes: number
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/api/user': {
      $get:
        | {
            input: {}
            output: {
              email: string
              enabled: boolean
              lastUpdate: number
              name: string
              pwdExpirationDate: string
              pwdUpdateRequired: boolean
              roles: string[]
              username: string
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $post:
        | {
            input: {
              json: {
                email?: string
                enabled?: boolean
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
                username?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                email?: string
                enabled?: boolean
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
                username?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                email?: string
                enabled?: boolean
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
                username?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                email?: string
                enabled?: boolean
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
                username?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                email?: string
                enabled?: boolean
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
                username?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                email?: string
                enabled?: boolean
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
                username?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/user/validate_password': {
      $post:
        | {
            input: { json: { old_password?: string; password: string; username?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { old_password?: string; password: string; username?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { old_password?: string; password: string; username?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { old_password?: string; password: string; username?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { old_password?: string; password: string; username?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { old_password?: string; password: string; username?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/user/:username': {
      $delete:
        | {
            input: { param: { username: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { username: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 500 }
      $get:
        | {
            input: { param: { username: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 500 }
      $put:
        | {
            input: { param: { username: string } } & {
              json: {
                email?: string
                enabled?: string
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & {
              json: {
                email?: string
                enabled?: string
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { username: string } } & {
              json: {
                email?: string
                enabled?: string
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { username: string } } & {
              json: {
                email?: string
                enabled?: string
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { username: string } } & {
              json: {
                email?: string
                enabled?: string
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { username: string } } & {
              json: {
                email?: string
                enabled?: string
                name?: string
                password?: string
                pwdExpirationDate?: string
                pwdUpdateRequired?: boolean
                roles?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/api/user/:username/change_password': {
      $post:
        | {
            input: { param: { username: string } } & {
              json: { new_password: string; old_password: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { username: string } } & {
              json: { new_password: string; old_password: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { username: string } } & {
              json: { new_password: string; old_password: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { username: string } } & {
              json: { new_password: string; old_password: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { username: string } } & {
              json: { new_password: string; old_password: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { username: string } } & {
              json: { new_password: string; old_password: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  },
  '/'
>
export default routes
