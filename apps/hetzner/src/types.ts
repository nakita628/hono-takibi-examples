declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/actions': {
      $get:
        | {
            input: { query: { id: unknown } }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/actions/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/certificates': {
      $get:
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                type?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              certificates: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                type?: 'uploaded' | 'managed'
                certificate: string | null
                created: string
                not_valid_before: string | null
                not_valid_after: string | null
                domain_names: string[]
                fingerprint: string | null
                status?: {
                  issuance?: 'pending' | 'completed' | 'failed'
                  renewal?: 'scheduled' | 'pending' | 'failed' | 'unavailable'
                  error?: { code?: string; message?: string } | null
                } | null
                used_by: { id: bigint; type: string }[]
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                type?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                type?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                name: string
                labels?: { [key: string]: string }
                type?: 'uploaded' | 'managed'
                certificate?: string
                private_key?: string
                domain_names?: string[]
              }
            }
            output: {
              certificate: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                type?: 'uploaded' | 'managed'
                certificate: string | null
                created: string
                not_valid_before: string | null
                not_valid_after: string | null
                domain_names: string[]
                fingerprint: string | null
                status?: {
                  issuance?: 'pending' | 'completed' | 'failed'
                  renewal?: 'scheduled' | 'pending' | 'failed' | 'unavailable'
                  error?: { code?: string; message?: string } | null
                } | null
                used_by: { id: bigint; type: string }[]
              }
              action?: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              } | null
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                labels?: { [key: string]: string }
                type?: 'uploaded' | 'managed'
                certificate?: string
                private_key?: string
                domain_names?: string[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                labels?: { [key: string]: string }
                type?: 'uploaded' | 'managed'
                certificate?: string
                private_key?: string
                domain_names?: string[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/certificates/actions': {
      $get:
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/certificates/actions/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/certificates/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              certificate: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                type?: 'uploaded' | 'managed'
                certificate: string | null
                created: string
                not_valid_before: string | null
                not_valid_after: string | null
                domain_names: string[]
                fingerprint: string | null
                status?: {
                  issuance?: 'pending' | 'completed' | 'failed'
                  renewal?: 'scheduled' | 'pending' | 'failed' | 'unavailable'
                  error?: { code?: string; message?: string } | null
                } | null
                used_by: { id: bigint; type: string }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              certificate: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                type?: 'uploaded' | 'managed'
                certificate: string | null
                created: string
                not_valid_before: string | null
                not_valid_after: string | null
                domain_names: string[]
                fingerprint: string | null
                status?: {
                  issuance?: 'pending' | 'completed' | 'failed'
                  renewal?: 'scheduled' | 'pending' | 'failed' | 'unavailable'
                  error?: { code?: string; message?: string } | null
                } | null
                used_by: { id: bigint; type: string }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/certificates/:id/actions': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/certificates/:id/actions/retry': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/certificates/:id/actions/:action_id': {
      $get:
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datacenters': {
      $get:
        | {
            input: { query: { name?: string; sort?: unknown; page?: unknown; per_page?: unknown } }
            output: {
              datacenters: {
                id: bigint
                name: string
                description: string
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                server_types: {
                  supported: bigint[]
                  available: bigint[]
                  available_for_migration: bigint[]
                }
              }[]
              recommendation: bigint
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name?: string; sort?: unknown; page?: unknown; per_page?: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { name?: string; sort?: unknown; page?: unknown; per_page?: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datacenters/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              datacenter: {
                id: bigint
                name: string
                description: string
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                server_types: {
                  supported: bigint[]
                  available: bigint[]
                  available_for_migration: bigint[]
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/firewalls': {
      $get:
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              firewalls: {
                id: bigint
                name: string
                labels?: { [key: string]: string }
                created: string
                rules: {
                  description?: string | null
                  direction: 'in' | 'out'
                  source_ips: string[]
                  destination_ips: string[]
                  protocol: 'tcp' | 'udp' | 'icmp' | 'esp' | 'gre'
                  port: string | null
                }[]
                applied_to: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                  applied_to_resources?: { type?: 'server'; server?: { id: bigint } }[]
                }[]
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                name: string
                labels?: { [key: string]: string }
                rules?: {
                  description?: string | null
                  direction: 'in' | 'out'
                  source_ips?: string[]
                  destination_ips?: string[]
                  protocol: 'tcp' | 'udp' | 'icmp' | 'esp' | 'gre'
                  port?: string
                }[]
                apply_to?: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                }[]
              }
            }
            output: {
              firewall?: {
                id: bigint
                name: string
                labels?: { [key: string]: string }
                created: string
                rules: {
                  description?: string | null
                  direction: 'in' | 'out'
                  source_ips: string[]
                  destination_ips: string[]
                  protocol: 'tcp' | 'udp' | 'icmp' | 'esp' | 'gre'
                  port: string | null
                }[]
                applied_to: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                  applied_to_resources?: { type?: 'server'; server?: { id: bigint } }[]
                }[]
              }
              actions?: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                labels?: { [key: string]: string }
                rules?: {
                  description?: string | null
                  direction: 'in' | 'out'
                  source_ips?: string[]
                  destination_ips?: string[]
                  protocol: 'tcp' | 'udp' | 'icmp' | 'esp' | 'gre'
                  port?: string
                }[]
                apply_to?: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                }[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                labels?: { [key: string]: string }
                rules?: {
                  description?: string | null
                  direction: 'in' | 'out'
                  source_ips?: string[]
                  destination_ips?: string[]
                  protocol: 'tcp' | 'udp' | 'icmp' | 'esp' | 'gre'
                  port?: string
                }[]
                apply_to?: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                }[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/firewalls/actions': {
      $get:
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/firewalls/actions/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/firewalls/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              firewall: {
                id: bigint
                name: string
                labels?: { [key: string]: string }
                created: string
                rules: {
                  description?: string | null
                  direction: 'in' | 'out'
                  source_ips: string[]
                  destination_ips: string[]
                  protocol: 'tcp' | 'udp' | 'icmp' | 'esp' | 'gre'
                  port: string | null
                }[]
                applied_to: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                  applied_to_resources?: { type?: 'server'; server?: { id: bigint } }[]
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              firewall: {
                id: bigint
                name: string
                labels?: { [key: string]: string }
                created: string
                rules: {
                  description?: string | null
                  direction: 'in' | 'out'
                  source_ips: string[]
                  destination_ips: string[]
                  protocol: 'tcp' | 'udp' | 'icmp' | 'esp' | 'gre'
                  port: string | null
                }[]
                applied_to: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                  applied_to_resources?: { type?: 'server'; server?: { id: bigint } }[]
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/firewalls/:id/actions': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/firewalls/:id/actions/apply_to_resources': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: {
                apply_to: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                }[]
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                apply_to: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                }[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                apply_to: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                }[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/firewalls/:id/actions/remove_from_resources': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: {
                remove_from: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                }[]
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                remove_from: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                }[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                remove_from: {
                  type: 'server' | 'label_selector'
                  server?: { id: bigint }
                  label_selector?: { selector: string }
                }[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/firewalls/:id/actions/set_rules': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: {
                rules: {
                  description?: string | null
                  direction: 'in' | 'out'
                  source_ips?: string[]
                  destination_ips?: string[]
                  protocol: 'tcp' | 'udp' | 'icmp' | 'esp' | 'gre'
                  port?: string
                }[]
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                rules: {
                  description?: string | null
                  direction: 'in' | 'out'
                  source_ips?: string[]
                  destination_ips?: string[]
                  protocol: 'tcp' | 'udp' | 'icmp' | 'esp' | 'gre'
                  port?: string
                }[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                rules: {
                  description?: string | null
                  direction: 'in' | 'out'
                  source_ips?: string[]
                  destination_ips?: string[]
                  protocol: 'tcp' | 'udp' | 'icmp' | 'esp' | 'gre'
                  port?: string
                }[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/firewalls/:id/actions/:action_id': {
      $get:
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/floating_ips': {
      $get:
        | {
            input: {
              query: {
                name?: string
                label_selector?: string
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              floating_ips: {
                id: bigint
                name: string
                description: string | null
                ip: string
                type: 'ipv4' | 'ipv6'
                server: bigint | null
                dns_ptr: { ip: string; dns_ptr: string }[]
                home_location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                blocked: boolean
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                label_selector?: string
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                name?: string
                label_selector?: string
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                type: 'ipv4' | 'ipv6'
                server?: bigint | null
                home_location?: string | bigint
                description?: string | null
                name?: string
                labels?: { [key: string]: string }
              }
            }
            output: {
              floating_ip: {
                id: bigint
                name: string
                description: string | null
                ip: string
                type: 'ipv4' | 'ipv6'
                server: bigint | null
                dns_ptr: { ip: string; dns_ptr: string }[]
                home_location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                blocked: boolean
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
              }
              action?: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              } | null
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                type: 'ipv4' | 'ipv6'
                server?: bigint | null
                home_location?: string | bigint
                description?: string | null
                name?: string
                labels?: { [key: string]: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                type: 'ipv4' | 'ipv6'
                server?: bigint | null
                home_location?: string | bigint
                description?: string | null
                name?: string
                labels?: { [key: string]: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/floating_ips/actions': {
      $get:
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/floating_ips/actions/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/floating_ips/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              floating_ip: {
                id: bigint
                name: string
                description: string | null
                ip: string
                type: 'ipv4' | 'ipv6'
                server: bigint | null
                dns_ptr: { ip: string; dns_ptr: string }[]
                home_location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                blocked: boolean
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: {
                description?: string | null
                name?: string
                labels?: { [key: string]: string }
              }
            }
            output: {
              floating_ip: {
                id: bigint
                name: string
                description: string | null
                ip: string
                type: 'ipv4' | 'ipv6'
                server: bigint | null
                dns_ptr: { ip: string; dns_ptr: string }[]
                home_location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                blocked: boolean
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                description?: string | null
                name?: string
                labels?: { [key: string]: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                description?: string | null
                name?: string
                labels?: { [key: string]: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/floating_ips/:id/actions': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/floating_ips/:id/actions/assign': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { server: bigint | null } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { server: bigint | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { server: bigint | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/floating_ips/:id/actions/change_dns_ptr': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/floating_ips/:id/actions/change_protection': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { delete: boolean } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { delete: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { delete: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/floating_ips/:id/actions/unassign': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/floating_ips/:id/actions/:action_id': {
      $get:
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/images': {
      $get:
        | {
            input: {
              query: {
                sort?: unknown
                type?: unknown
                status?: unknown
                bound_to?: unknown
                include_deprecated?: string
                name?: string
                label_selector?: string
                architecture?: 'x86' | 'arm'
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              images: {
                id: bigint
                type: 'system' | 'app' | 'snapshot' | 'backup'
                status: 'available' | 'creating' | 'unavailable'
                name: string | null
                description: string
                image_size: number | null
                disk_size: number
                created: string
                created_from: { id: bigint; name: string } | null
                bound_to: bigint | null
                os_flavor:
                  | 'ubuntu'
                  | 'centos'
                  | 'debian'
                  | 'fedora'
                  | 'rocky'
                  | 'alma'
                  | 'opensuse'
                  | 'unknown'
                os_version: string | null
                rapid_deploy?: boolean
                protection: { delete: boolean }
                deprecation: { unavailable_after: string; announced: string } | null
                deleted: string | null
                labels: { [key: string]: string }
                architecture: 'x86' | 'arm'
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                sort?: unknown
                type?: unknown
                status?: unknown
                bound_to?: unknown
                include_deprecated?: string
                name?: string
                label_selector?: string
                architecture?: 'x86' | 'arm'
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                sort?: unknown
                type?: unknown
                status?: unknown
                bound_to?: unknown
                include_deprecated?: string
                name?: string
                label_selector?: string
                architecture?: 'x86' | 'arm'
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/images/actions': {
      $get:
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/images/actions/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/images/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              image?: {
                id: bigint
                type: 'system' | 'app' | 'snapshot' | 'backup'
                status: 'available' | 'creating' | 'unavailable'
                name: string | null
                description: string
                image_size: number | null
                disk_size: number
                created: string
                created_from: { id: bigint; name: string } | null
                bound_to: bigint | null
                os_flavor:
                  | 'ubuntu'
                  | 'centos'
                  | 'debian'
                  | 'fedora'
                  | 'rocky'
                  | 'alma'
                  | 'opensuse'
                  | 'unknown'
                os_version: string | null
                rapid_deploy?: boolean
                protection: { delete: boolean }
                deprecation: { unavailable_after: string; announced: string } | null
                deleted: string | null
                labels: { [key: string]: string }
                architecture: 'x86' | 'arm'
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: { description?: string; type?: 'snapshot'; labels?: { [key: string]: string } }
            }
            output: {
              image?: {
                id: bigint
                type: 'system' | 'app' | 'snapshot' | 'backup'
                status: 'available' | 'creating' | 'unavailable'
                name: string | null
                description: string
                image_size: number | null
                disk_size: number
                created: string
                created_from: { id: bigint; name: string } | null
                bound_to: bigint | null
                os_flavor:
                  | 'ubuntu'
                  | 'centos'
                  | 'debian'
                  | 'fedora'
                  | 'rocky'
                  | 'alma'
                  | 'opensuse'
                  | 'unknown'
                os_version: string | null
                rapid_deploy?: boolean
                protection: { delete: boolean }
                deprecation: { unavailable_after: string; announced: string } | null
                deleted: string | null
                labels: { [key: string]: string }
                architecture: 'x86' | 'arm'
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: { description?: string; type?: 'snapshot'; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { description?: string; type?: 'snapshot'; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/images/:id/actions': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/images/:id/actions/change_protection': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/images/:id/actions/:action_id': {
      $get:
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/isos': {
      $get:
        | {
            input: {
              query: {
                name?: string
                architecture?: 'x86' | 'arm'
                include_architecture_wildcard?: string
                page?: unknown
                per_page?: unknown
                sort?: unknown
              }
            }
            output: {
              isos: {
                id: bigint
                name: string | null
                description: string
                type: 'public' | 'private' | null
                deprecation: { unavailable_after: string; announced: string } | null
                architecture: 'x86' | 'arm' | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                architecture?: 'x86' | 'arm'
                include_architecture_wildcard?: string
                page?: unknown
                per_page?: unknown
                sort?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                name?: string
                architecture?: 'x86' | 'arm'
                include_architecture_wildcard?: string
                page?: unknown
                per_page?: unknown
                sort?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/isos/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              iso: {
                id: bigint
                name: string | null
                description: string
                type: 'public' | 'private' | null
                deprecation: { unavailable_after: string; announced: string } | null
                architecture: 'x86' | 'arm' | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancer_types': {
      $get:
        | {
            input: { query: { name?: string; page?: unknown; per_page?: unknown } }
            output: {
              load_balancer_types: {
                id: bigint
                name: string
                description: string
                max_connections: bigint
                max_services: bigint
                max_targets: bigint
                max_assigned_certificates: bigint
                deprecation: { unavailable_after: string; announced: string } | null
                prices: {
                  location: string
                  price_hourly: { net: string; gross: string }
                  price_monthly: { net: string; gross: string }
                  included_traffic: bigint
                  price_per_tb_traffic: { net: string; gross: string }
                }[]
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name?: string; page?: unknown; per_page?: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { name?: string; page?: unknown; per_page?: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancer_types/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              load_balancer_type: {
                id: bigint
                name: string
                description: string
                max_connections: bigint
                max_services: bigint
                max_targets: bigint
                max_assigned_certificates: bigint
                deprecation: { unavailable_after: string; announced: string } | null
                prices: {
                  location: string
                  price_hourly: { net: string; gross: string }
                  price_monthly: { net: string; gross: string }
                  included_traffic: bigint
                  price_per_tb_traffic: { net: string; gross: string }
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers': {
      $get:
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              load_balancers: {
                id: bigint
                name: string
                public_net: {
                  enabled: boolean
                  ipv4: {
                    id: bigint | null
                    ip: string | null
                    blocked: boolean
                    dns_ptr: string | null
                  }
                  ipv6: {
                    id: bigint | null
                    ip: string | null
                    blocked: boolean
                    dns_ptr: string | null
                  }
                }
                private_net: { network: bigint; ip: string }[]
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                load_balancer_type: {
                  id: bigint
                  name: string
                  description: string
                  max_connections: bigint
                  max_services: bigint
                  max_targets: bigint
                  max_assigned_certificates: bigint
                  deprecation: { unavailable_after: string; announced: string } | null
                  prices: {
                    location: string
                    price_hourly: { net: string; gross: string }
                    price_monthly: { net: string; gross: string }
                    included_traffic: bigint
                    price_per_tb_traffic: { net: string; gross: string }
                  }[]
                }
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
                services: (
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & { protocol?: 'tcp' })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'http'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        sticky_sessions: boolean
                      }
                    })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'https'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        certificates: bigint[]
                        redirect_http: boolean
                        sticky_sessions: boolean
                      }
                    })
                )[]
                targets: (
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'server'
                      server: { id: bigint; ip: string }
                      health_status: {
                        listen_port: number
                        status: 'healthy' | 'unhealthy' | 'unknown'
                        detail?:
                          | 'unspecified'
                          | 'layer4_no_connection'
                          | 'layer4_timeout'
                          | 'layer7_timeout'
                          | 'unexpected_http_status'
                          | 'unexpected_http_content'
                        http_status_code?: number
                      }[]
                      use_private_ip: boolean
                    })
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'label_selector'
                      label_selector: { selector: string }
                      targets: {
                        type: string
                        server: { id: bigint; ip: string }
                        health_status: {
                          listen_port: number
                          status: 'healthy' | 'unhealthy' | 'unknown'
                          detail?:
                            | 'unspecified'
                            | 'layer4_no_connection'
                            | 'layer4_timeout'
                            | 'layer7_timeout'
                            | 'unexpected_http_status'
                            | 'unexpected_http_content'
                          http_status_code?: number
                        }[]
                        use_private_ip: boolean
                      }[]
                      use_private_ip: boolean
                    })
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'ip'
                      ip: { ip: string }
                      health_status: {
                        listen_port: number
                        status: 'healthy' | 'unhealthy' | 'unknown'
                        detail?:
                          | 'unspecified'
                          | 'layer4_no_connection'
                          | 'layer4_timeout'
                          | 'layer7_timeout'
                          | 'unexpected_http_status'
                          | 'unexpected_http_content'
                        http_status_code?: number
                      }[]
                    })
                )[]
                algorithm: { type: 'round_robin' | 'least_connections' }
                outgoing_traffic: bigint | null
                ingoing_traffic: bigint | null
                included_traffic: bigint
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                name: string
                load_balancer_type: string
                algorithm?: { type: 'round_robin' | 'least_connections' }
                services?: (
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & { protocol?: 'tcp' })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'http'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        sticky_sessions: boolean
                      }
                    })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'https'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        certificates: bigint[]
                        redirect_http: boolean
                        sticky_sessions: boolean
                      }
                    })
                )[]
                targets?: ({
                  type: 'server' | 'label_selector' | 'ip'
                  server?: { id: bigint; ip?: string }
                  label_selector?: { selector: string }
                  ip?: { ip: string }
                } & { use_private_ip?: boolean })[]
                labels?: { [key: string]: string }
                public_interface?: boolean
                public_net?: { ipv4?: bigint | null; ipv6?: bigint | null }
                network?: bigint
                network_zone?: string
                location?: string
              }
            }
            output: {
              load_balancer: {
                id: bigint
                name: string
                public_net: {
                  enabled: boolean
                  ipv4: {
                    id: bigint | null
                    ip: string | null
                    blocked: boolean
                    dns_ptr: string | null
                  }
                  ipv6: {
                    id: bigint | null
                    ip: string | null
                    blocked: boolean
                    dns_ptr: string | null
                  }
                }
                private_net: { network: bigint; ip: string }[]
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                load_balancer_type: {
                  id: bigint
                  name: string
                  description: string
                  max_connections: bigint
                  max_services: bigint
                  max_targets: bigint
                  max_assigned_certificates: bigint
                  deprecation: { unavailable_after: string; announced: string } | null
                  prices: {
                    location: string
                    price_hourly: { net: string; gross: string }
                    price_monthly: { net: string; gross: string }
                    included_traffic: bigint
                    price_per_tb_traffic: { net: string; gross: string }
                  }[]
                }
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
                services: (
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & { protocol?: 'tcp' })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'http'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        sticky_sessions: boolean
                      }
                    })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'https'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        certificates: bigint[]
                        redirect_http: boolean
                        sticky_sessions: boolean
                      }
                    })
                )[]
                targets: (
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'server'
                      server: { id: bigint; ip: string }
                      health_status: {
                        listen_port: number
                        status: 'healthy' | 'unhealthy' | 'unknown'
                        detail?:
                          | 'unspecified'
                          | 'layer4_no_connection'
                          | 'layer4_timeout'
                          | 'layer7_timeout'
                          | 'unexpected_http_status'
                          | 'unexpected_http_content'
                        http_status_code?: number
                      }[]
                      use_private_ip: boolean
                    })
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'label_selector'
                      label_selector: { selector: string }
                      targets: {
                        type: string
                        server: { id: bigint; ip: string }
                        health_status: {
                          listen_port: number
                          status: 'healthy' | 'unhealthy' | 'unknown'
                          detail?:
                            | 'unspecified'
                            | 'layer4_no_connection'
                            | 'layer4_timeout'
                            | 'layer7_timeout'
                            | 'unexpected_http_status'
                            | 'unexpected_http_content'
                          http_status_code?: number
                        }[]
                        use_private_ip: boolean
                      }[]
                      use_private_ip: boolean
                    })
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'ip'
                      ip: { ip: string }
                      health_status: {
                        listen_port: number
                        status: 'healthy' | 'unhealthy' | 'unknown'
                        detail?:
                          | 'unspecified'
                          | 'layer4_no_connection'
                          | 'layer4_timeout'
                          | 'layer7_timeout'
                          | 'unexpected_http_status'
                          | 'unexpected_http_content'
                        http_status_code?: number
                      }[]
                    })
                )[]
                algorithm: { type: 'round_robin' | 'least_connections' }
                outgoing_traffic: bigint | null
                ingoing_traffic: bigint | null
                included_traffic: bigint
              }
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                load_balancer_type: string
                algorithm?: { type: 'round_robin' | 'least_connections' }
                services?: (
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & { protocol?: 'tcp' })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'http'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        sticky_sessions: boolean
                      }
                    })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'https'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        certificates: bigint[]
                        redirect_http: boolean
                        sticky_sessions: boolean
                      }
                    })
                )[]
                targets?: ({
                  type: 'server' | 'label_selector' | 'ip'
                  server?: { id: bigint; ip?: string }
                  label_selector?: { selector: string }
                  ip?: { ip: string }
                } & { use_private_ip?: boolean })[]
                labels?: { [key: string]: string }
                public_interface?: boolean
                public_net?: { ipv4?: bigint | null; ipv6?: bigint | null }
                network?: bigint
                network_zone?: string
                location?: string
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                load_balancer_type: string
                algorithm?: { type: 'round_robin' | 'least_connections' }
                services?: (
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & { protocol?: 'tcp' })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'http'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        sticky_sessions: boolean
                      }
                    })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'https'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        certificates: bigint[]
                        redirect_http: boolean
                        sticky_sessions: boolean
                      }
                    })
                )[]
                targets?: ({
                  type: 'server' | 'label_selector' | 'ip'
                  server?: { id: bigint; ip?: string }
                  label_selector?: { selector: string }
                  ip?: { ip: string }
                } & { use_private_ip?: boolean })[]
                labels?: { [key: string]: string }
                public_interface?: boolean
                public_net?: { ipv4?: bigint | null; ipv6?: bigint | null }
                network?: bigint
                network_zone?: string
                location?: string
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/actions': {
      $get:
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/actions/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              load_balancer: {
                id: bigint
                name: string
                public_net: {
                  enabled: boolean
                  ipv4: {
                    id: bigint | null
                    ip: string | null
                    blocked: boolean
                    dns_ptr: string | null
                  }
                  ipv6: {
                    id: bigint | null
                    ip: string | null
                    blocked: boolean
                    dns_ptr: string | null
                  }
                }
                private_net: { network: bigint; ip: string }[]
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                load_balancer_type: {
                  id: bigint
                  name: string
                  description: string
                  max_connections: bigint
                  max_services: bigint
                  max_targets: bigint
                  max_assigned_certificates: bigint
                  deprecation: { unavailable_after: string; announced: string } | null
                  prices: {
                    location: string
                    price_hourly: { net: string; gross: string }
                    price_monthly: { net: string; gross: string }
                    included_traffic: bigint
                    price_per_tb_traffic: { net: string; gross: string }
                  }[]
                }
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
                services: (
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & { protocol?: 'tcp' })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'http'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        sticky_sessions: boolean
                      }
                    })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'https'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        certificates: bigint[]
                        redirect_http: boolean
                        sticky_sessions: boolean
                      }
                    })
                )[]
                targets: (
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'server'
                      server: { id: bigint; ip: string }
                      health_status: {
                        listen_port: number
                        status: 'healthy' | 'unhealthy' | 'unknown'
                        detail?:
                          | 'unspecified'
                          | 'layer4_no_connection'
                          | 'layer4_timeout'
                          | 'layer7_timeout'
                          | 'unexpected_http_status'
                          | 'unexpected_http_content'
                        http_status_code?: number
                      }[]
                      use_private_ip: boolean
                    })
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'label_selector'
                      label_selector: { selector: string }
                      targets: {
                        type: string
                        server: { id: bigint; ip: string }
                        health_status: {
                          listen_port: number
                          status: 'healthy' | 'unhealthy' | 'unknown'
                          detail?:
                            | 'unspecified'
                            | 'layer4_no_connection'
                            | 'layer4_timeout'
                            | 'layer7_timeout'
                            | 'unexpected_http_status'
                            | 'unexpected_http_content'
                          http_status_code?: number
                        }[]
                        use_private_ip: boolean
                      }[]
                      use_private_ip: boolean
                    })
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'ip'
                      ip: { ip: string }
                      health_status: {
                        listen_port: number
                        status: 'healthy' | 'unhealthy' | 'unknown'
                        detail?:
                          | 'unspecified'
                          | 'layer4_no_connection'
                          | 'layer4_timeout'
                          | 'layer7_timeout'
                          | 'unexpected_http_status'
                          | 'unexpected_http_content'
                        http_status_code?: number
                      }[]
                    })
                )[]
                algorithm: { type: 'round_robin' | 'least_connections' }
                outgoing_traffic: bigint | null
                ingoing_traffic: bigint | null
                included_traffic: bigint
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              load_balancer: {
                id: bigint
                name: string
                public_net: {
                  enabled: boolean
                  ipv4: {
                    id: bigint | null
                    ip: string | null
                    blocked: boolean
                    dns_ptr: string | null
                  }
                  ipv6: {
                    id: bigint | null
                    ip: string | null
                    blocked: boolean
                    dns_ptr: string | null
                  }
                }
                private_net: { network: bigint; ip: string }[]
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                load_balancer_type: {
                  id: bigint
                  name: string
                  description: string
                  max_connections: bigint
                  max_services: bigint
                  max_targets: bigint
                  max_assigned_certificates: bigint
                  deprecation: { unavailable_after: string; announced: string } | null
                  prices: {
                    location: string
                    price_hourly: { net: string; gross: string }
                    price_monthly: { net: string; gross: string }
                    included_traffic: bigint
                    price_per_tb_traffic: { net: string; gross: string }
                  }[]
                }
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
                services: (
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & { protocol?: 'tcp' })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'http'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        sticky_sessions: boolean
                      }
                    })
                  | ({
                      protocol: 'tcp' | 'http' | 'https'
                      listen_port: number
                      destination_port: number
                      proxyprotocol: boolean
                      health_check: {
                        protocol: 'tcp' | 'http'
                        port: number
                        interval: number
                        timeout: number
                        retries: number
                        http?: {
                          domain: string | null
                          path: string
                          response?: string
                          status_codes?: string[]
                          tls?: boolean
                        }
                      }
                    } & {
                      protocol?: 'https'
                      http: {
                        cookie_name: string
                        cookie_lifetime: number
                        timeout_idle: number
                        certificates: bigint[]
                        redirect_http: boolean
                        sticky_sessions: boolean
                      }
                    })
                )[]
                targets: (
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'server'
                      server: { id: bigint; ip: string }
                      health_status: {
                        listen_port: number
                        status: 'healthy' | 'unhealthy' | 'unknown'
                        detail?:
                          | 'unspecified'
                          | 'layer4_no_connection'
                          | 'layer4_timeout'
                          | 'layer7_timeout'
                          | 'unexpected_http_status'
                          | 'unexpected_http_content'
                        http_status_code?: number
                      }[]
                      use_private_ip: boolean
                    })
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'label_selector'
                      label_selector: { selector: string }
                      targets: {
                        type: string
                        server: { id: bigint; ip: string }
                        health_status: {
                          listen_port: number
                          status: 'healthy' | 'unhealthy' | 'unknown'
                          detail?:
                            | 'unspecified'
                            | 'layer4_no_connection'
                            | 'layer4_timeout'
                            | 'layer7_timeout'
                            | 'unexpected_http_status'
                            | 'unexpected_http_content'
                          http_status_code?: number
                        }[]
                        use_private_ip: boolean
                      }[]
                      use_private_ip: boolean
                    })
                  | ({ type: 'server' | 'label_selector' | 'ip' } & {
                      type?: 'ip'
                      ip: { ip: string }
                      health_status: {
                        listen_port: number
                        status: 'healthy' | 'unhealthy' | 'unknown'
                        detail?:
                          | 'unspecified'
                          | 'layer4_no_connection'
                          | 'layer4_timeout'
                          | 'layer7_timeout'
                          | 'unexpected_http_status'
                          | 'unexpected_http_content'
                        http_status_code?: number
                      }[]
                    })
                )[]
                algorithm: { type: 'round_robin' | 'least_connections' }
                outgoing_traffic: bigint | null
                ingoing_traffic: bigint | null
                included_traffic: bigint
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/add_service': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: {
                protocol?: 'tcp' | 'http' | 'https'
                listen_port?: number
                destination_port?: number
                proxyprotocol?: boolean
                health_check?: {
                  protocol?: 'tcp' | 'http'
                  port?: number
                  interval?: number
                  timeout?: number
                  retries?: number
                  http?: {
                    domain?: string | null
                    path?: string
                    response?: string
                    status_codes?: string[]
                    tls?: boolean
                  }
                } & { [key: string]: unknown }
              } & {
                http?: {
                  cookie_name?: string
                  cookie_lifetime?: number
                  timeout_idle?: number
                  certificates?: bigint[]
                  redirect_http?: boolean
                  sticky_sessions?: boolean
                }
              }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                protocol?: 'tcp' | 'http' | 'https'
                listen_port?: number
                destination_port?: number
                proxyprotocol?: boolean
                health_check?: {
                  protocol?: 'tcp' | 'http'
                  port?: number
                  interval?: number
                  timeout?: number
                  retries?: number
                  http?: {
                    domain?: string | null
                    path?: string
                    response?: string
                    status_codes?: string[]
                    tls?: boolean
                  }
                } & { [key: string]: unknown }
              } & {
                http?: {
                  cookie_name?: string
                  cookie_lifetime?: number
                  timeout_idle?: number
                  certificates?: bigint[]
                  redirect_http?: boolean
                  sticky_sessions?: boolean
                }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                protocol?: 'tcp' | 'http' | 'https'
                listen_port?: number
                destination_port?: number
                proxyprotocol?: boolean
                health_check?: {
                  protocol?: 'tcp' | 'http'
                  port?: number
                  interval?: number
                  timeout?: number
                  retries?: number
                  http?: {
                    domain?: string | null
                    path?: string
                    response?: string
                    status_codes?: string[]
                    tls?: boolean
                  }
                } & { [key: string]: unknown }
              } & {
                http?: {
                  cookie_name?: string
                  cookie_lifetime?: number
                  timeout_idle?: number
                  certificates?: bigint[]
                  redirect_http?: boolean
                  sticky_sessions?: boolean
                }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/add_target': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: {
                type: 'server' | 'label_selector' | 'ip'
                server?: { id: bigint; ip?: string }
                label_selector?: { selector: string }
                ip?: { ip: string }
              } & { use_private_ip?: boolean }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                type: 'server' | 'label_selector' | 'ip'
                server?: { id: bigint; ip?: string }
                label_selector?: { selector: string }
                ip?: { ip: string }
              } & { use_private_ip?: boolean }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                type: 'server' | 'label_selector' | 'ip'
                server?: { id: bigint; ip?: string }
                label_selector?: { selector: string }
                ip?: { ip: string }
              } & { use_private_ip?: boolean }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/attach_to_network': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: { network: bigint; ip?: string; ip_range?: string }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: { network: bigint; ip?: string; ip_range?: string }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { network: bigint; ip?: string; ip_range?: string }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/change_algorithm': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: { type: 'round_robin' | 'least_connections' }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: { type: 'round_robin' | 'least_connections' }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { type: 'round_robin' | 'least_connections' }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/change_dns_ptr': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/change_protection': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/change_type': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { load_balancer_type: string } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { load_balancer_type: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { load_balancer_type: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/delete_service': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { listen_port: number } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { listen_port: number } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { listen_port: number } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/detach_from_network': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { network: bigint } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { network: bigint } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { network: bigint } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/disable_public_interface': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/enable_public_interface': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/remove_target': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: {
                type: 'server' | 'label_selector' | 'ip'
                server?: { id: bigint; ip?: string }
                label_selector?: { selector: string }
                ip?: { ip: string }
              }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                type: 'server' | 'label_selector' | 'ip'
                server?: { id: bigint; ip?: string }
                label_selector?: { selector: string }
                ip?: { ip: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                type: 'server' | 'label_selector' | 'ip'
                server?: { id: bigint; ip?: string }
                label_selector?: { selector: string }
                ip?: { ip: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/update_service': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: {
                protocol?: 'tcp' | 'http' | 'https'
                listen_port?: number
                destination_port?: number
                proxyprotocol?: boolean
                health_check?: {
                  protocol?: 'tcp' | 'http'
                  port?: number
                  interval?: number
                  timeout?: number
                  retries?: number
                  http?: {
                    domain?: string | null
                    path?: string
                    response?: string
                    status_codes?: string[]
                    tls?: boolean
                  }
                } & { [key: string]: unknown }
              } & {
                health_check?: {
                  protocol?: 'tcp' | 'http'
                  port?: number
                  interval?: number
                  timeout?: number
                  retries?: number
                  http?: {
                    domain?: string | null
                    path?: string
                    response?: string
                    status_codes?: string[]
                    tls?: boolean
                  }
                }
                http?: {
                  cookie_name?: string
                  cookie_lifetime?: number
                  timeout_idle?: number
                  certificates?: bigint[]
                  redirect_http?: boolean
                  sticky_sessions?: boolean
                }
              }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                protocol?: 'tcp' | 'http' | 'https'
                listen_port?: number
                destination_port?: number
                proxyprotocol?: boolean
                health_check?: {
                  protocol?: 'tcp' | 'http'
                  port?: number
                  interval?: number
                  timeout?: number
                  retries?: number
                  http?: {
                    domain?: string | null
                    path?: string
                    response?: string
                    status_codes?: string[]
                    tls?: boolean
                  }
                } & { [key: string]: unknown }
              } & {
                health_check?: {
                  protocol?: 'tcp' | 'http'
                  port?: number
                  interval?: number
                  timeout?: number
                  retries?: number
                  http?: {
                    domain?: string | null
                    path?: string
                    response?: string
                    status_codes?: string[]
                    tls?: boolean
                  }
                }
                http?: {
                  cookie_name?: string
                  cookie_lifetime?: number
                  timeout_idle?: number
                  certificates?: bigint[]
                  redirect_http?: boolean
                  sticky_sessions?: boolean
                }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                protocol?: 'tcp' | 'http' | 'https'
                listen_port?: number
                destination_port?: number
                proxyprotocol?: boolean
                health_check?: {
                  protocol?: 'tcp' | 'http'
                  port?: number
                  interval?: number
                  timeout?: number
                  retries?: number
                  http?: {
                    domain?: string | null
                    path?: string
                    response?: string
                    status_codes?: string[]
                    tls?: boolean
                  }
                } & { [key: string]: unknown }
              } & {
                health_check?: {
                  protocol?: 'tcp' | 'http'
                  port?: number
                  interval?: number
                  timeout?: number
                  retries?: number
                  http?: {
                    domain?: string | null
                    path?: string
                    response?: string
                    status_codes?: string[]
                    tls?: boolean
                  }
                }
                http?: {
                  cookie_name?: string
                  cookie_lifetime?: number
                  timeout_idle?: number
                  certificates?: bigint[]
                  redirect_http?: boolean
                  sticky_sessions?: boolean
                }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/actions/:action_id': {
      $get:
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/load_balancers/:id/metrics': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { type: unknown; start: string; end: string; step?: string }
            }
            output: {
              metrics: {
                start: string
                end: string
                step: number
                time_series: { [key: string]: { values: unknown[][] } }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { type: unknown; start: string; end: string; step?: string }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { type: unknown; start: string; end: string; step?: string }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/locations': {
      $get:
        | {
            input: { query: { name?: string; sort?: unknown; page?: unknown; per_page?: unknown } }
            output: {
              locations: {
                id: bigint
                name: string
                description: string
                country: string
                city: string
                latitude: number
                longitude: number
                network_zone: string
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name?: string; sort?: unknown; page?: unknown; per_page?: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { name?: string; sort?: unknown; page?: unknown; per_page?: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/locations/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              location: {
                id: bigint
                name: string
                description: string
                country: string
                city: string
                latitude: number
                longitude: number
                network_zone: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks': {
      $get:
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              networks: {
                id: bigint
                name: string
                ip_range: string
                subnets: {
                  type: 'cloud' | 'server' | 'vswitch'
                  ip_range?: string
                  network_zone: string
                  gateway: string
                  vswitch_id?: bigint | null
                }[]
                routes: { destination: string; gateway: string }[]
                servers: bigint[]
                load_balancers?: bigint[]
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
                expose_routes_to_vswitch: boolean
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                name: string
                ip_range: string
                labels?: { [key: string]: string }
                subnets?: {
                  type: 'cloud' | 'server' | 'vswitch'
                  ip_range?: string
                  network_zone: string
                  vswitch_id?: bigint
                }[]
                routes?: { destination: string; gateway: string }[]
                expose_routes_to_vswitch?: boolean
              }
            }
            output: {
              network?: {
                id: bigint
                name: string
                ip_range: string
                subnets: {
                  type: 'cloud' | 'server' | 'vswitch'
                  ip_range?: string
                  network_zone: string
                  gateway: string
                  vswitch_id?: bigint | null
                }[]
                routes: { destination: string; gateway: string }[]
                servers: bigint[]
                load_balancers?: bigint[]
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
                expose_routes_to_vswitch: boolean
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                ip_range: string
                labels?: { [key: string]: string }
                subnets?: {
                  type: 'cloud' | 'server' | 'vswitch'
                  ip_range?: string
                  network_zone: string
                  vswitch_id?: bigint
                }[]
                routes?: { destination: string; gateway: string }[]
                expose_routes_to_vswitch?: boolean
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                ip_range: string
                labels?: { [key: string]: string }
                subnets?: {
                  type: 'cloud' | 'server' | 'vswitch'
                  ip_range?: string
                  network_zone: string
                  vswitch_id?: bigint
                }[]
                routes?: { destination: string; gateway: string }[]
                expose_routes_to_vswitch?: boolean
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/actions': {
      $get:
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/actions/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              network?: {
                id: bigint
                name: string
                ip_range: string
                subnets: {
                  type: 'cloud' | 'server' | 'vswitch'
                  ip_range?: string
                  network_zone: string
                  gateway: string
                  vswitch_id?: bigint | null
                }[]
                routes: { destination: string; gateway: string }[]
                servers: bigint[]
                load_balancers?: bigint[]
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
                expose_routes_to_vswitch: boolean
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                labels?: { [key: string]: string }
                expose_routes_to_vswitch?: boolean
              }
            }
            output: {
              network?: {
                id: bigint
                name: string
                ip_range: string
                subnets: {
                  type: 'cloud' | 'server' | 'vswitch'
                  ip_range?: string
                  network_zone: string
                  gateway: string
                  vswitch_id?: bigint | null
                }[]
                routes: { destination: string; gateway: string }[]
                servers: bigint[]
                load_balancers?: bigint[]
                protection: { delete: boolean }
                labels: { [key: string]: string }
                created: string
                expose_routes_to_vswitch: boolean
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                labels?: { [key: string]: string }
                expose_routes_to_vswitch?: boolean
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                labels?: { [key: string]: string }
                expose_routes_to_vswitch?: boolean
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/:id/actions': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/:id/actions/add_route': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { destination: string; gateway: string } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { destination: string; gateway: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { destination: string; gateway: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/:id/actions/add_subnet': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: {
                type: 'cloud' | 'server' | 'vswitch'
                ip_range?: string
                network_zone: string
                vswitch_id?: bigint
              }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                type: 'cloud' | 'server' | 'vswitch'
                ip_range?: string
                network_zone: string
                vswitch_id?: bigint
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                type: 'cloud' | 'server' | 'vswitch'
                ip_range?: string
                network_zone: string
                vswitch_id?: bigint
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/:id/actions/change_ip_range': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { ip_range: string } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { ip_range: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { ip_range: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/:id/actions/change_protection': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/:id/actions/delete_route': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { destination: string; gateway: string } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { destination: string; gateway: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { destination: string; gateway: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/:id/actions/delete_subnet': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { ip_range: string } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { ip_range: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { ip_range: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/:id/actions/:action_id': {
      $get:
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networks/:id/members': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: {
                type?: unknown
                subnet?: unknown
                status?: unknown
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              members: {
                type: 'server' | 'load_balancer'
                id: bigint
                ip: string
                status: 'ok' | 'attaching' | 'detaching' | 'updating' | 'error'
                alias_ips: string[]
                subnet: string
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                type?: unknown
                subnet?: unknown
                status?: unknown
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: {
                type?: unknown
                subnet?: unknown
                status?: unknown
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/placement_groups': {
      $get:
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                type?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              placement_groups: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                type: 'spread'
                created: string
                servers: bigint[]
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                type?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                label_selector?: string
                type?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: { name: string; labels?: { [key: string]: string }; type: 'spread' } }
            output: {
              placement_group: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                type: 'spread'
                created: string
                servers: bigint[]
              }
              action?: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              } | null
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { name: string; labels?: { [key: string]: string }; type: 'spread' } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { name: string; labels?: { [key: string]: string }; type: 'spread' } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/placement_groups/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              placement_group: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                type: 'spread'
                created: string
                servers: bigint[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              placement_group: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                type: 'spread'
                created: string
                servers: bigint[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/pricing': {
      $get:
        | {
            input: {}
            output: {
              pricing: {
                currency: string
                vat_rate: string
                primary_ips: {
                  type: 'ipv4' | 'ipv6'
                  prices: {
                    location: string
                    price_hourly: { net: string; gross: string }
                    price_monthly: { net: string; gross: string }
                  }[]
                }[]
                floating_ips: {
                  type: 'ipv4' | 'ipv6'
                  prices: { location: string; price_monthly: { net: string; gross: string } }[]
                }[]
                image: { price_per_gb_month: { net: string; gross: string } }
                volume: { price_per_gb_month: { net: string; gross: string } }
                server_backup: { percentage: string }
                server_types: {
                  id: bigint
                  name: string
                  prices: {
                    location: string
                    price_hourly: { net: string; gross: string }
                    price_monthly: { net: string; gross: string }
                    included_traffic: bigint
                    price_per_tb_traffic: { net: string; gross: string }
                  }[]
                }[]
                load_balancer_types: {
                  id: bigint
                  name: string
                  prices: {
                    location: string
                    price_hourly: { net: string; gross: string }
                    price_monthly: { net: string; gross: string }
                    included_traffic: bigint
                    price_per_tb_traffic: { net: string; gross: string }
                  }[]
                }[]
                floating_ip: { price_monthly: { net: string; gross: string } }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {}
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/primary_ips': {
      $get:
        | {
            input: {
              query: {
                name?: string
                label_selector?: string
                ip?: string
                page?: unknown
                per_page?: unknown
                sort?: unknown
              }
            }
            output: {
              primary_ips: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                created: string
                blocked: boolean
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                ip: string
                dns_ptr: { ip: string; dns_ptr: string }[]
                protection: { delete: boolean }
                type: 'ipv4' | 'ipv6'
                auto_delete: boolean
                assignee_type: 'server' | 'unassigned'
                assignee_id: bigint | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                label_selector?: string
                ip?: string
                page?: unknown
                per_page?: unknown
                sort?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                name?: string
                label_selector?: string
                ip?: string
                page?: unknown
                per_page?: unknown
                sort?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                name: string
                labels?: { [key: string]: string }
                type: 'ipv4' | 'ipv6'
                location?: string | bigint
                assignee_type?: 'server' | 'unassigned'
                assignee_id?: bigint | null
                auto_delete?: boolean
              }
            }
            output: {
              primary_ip: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                created: string
                blocked: boolean
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                ip: string
                dns_ptr: { ip: string; dns_ptr: string }[]
                protection: { delete: boolean }
                type: 'ipv4' | 'ipv6'
                auto_delete: boolean
                assignee_type: 'server' | 'unassigned'
                assignee_id: bigint | null
              }
              action?: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              } | null
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                labels?: { [key: string]: string }
                type: 'ipv4' | 'ipv6'
                location?: string | bigint
                assignee_type?: 'server' | 'unassigned'
                assignee_id?: bigint | null
                auto_delete?: boolean
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                labels?: { [key: string]: string }
                type: 'ipv4' | 'ipv6'
                location?: string | bigint
                assignee_type?: 'server' | 'unassigned'
                assignee_id?: bigint | null
                auto_delete?: boolean
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/primary_ips/actions': {
      $get:
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/primary_ips/actions/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/primary_ips/:id/actions': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/primary_ips/:id/actions/:action_id': {
      $get:
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/primary_ips/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              primary_ip: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                created: string
                blocked: boolean
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                ip: string
                dns_ptr: { ip: string; dns_ptr: string }[]
                protection: { delete: boolean }
                type: 'ipv4' | 'ipv6'
                auto_delete: boolean
                assignee_type: 'server' | 'unassigned'
                assignee_id: bigint | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string }; auto_delete?: boolean }
            }
            output: {
              primary_ip: {
                id: bigint
                name: string
                labels: { [key: string]: string }
                created: string
                blocked: boolean
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                ip: string
                dns_ptr: { ip: string; dns_ptr: string }[]
                protection: { delete: boolean }
                type: 'ipv4' | 'ipv6'
                auto_delete: boolean
                assignee_type: 'server' | 'unassigned'
                assignee_id: bigint | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string }; auto_delete?: boolean }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string }; auto_delete?: boolean }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/primary_ips/:id/actions/assign': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: { assignee_type: 'server'; assignee_id: bigint }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: { assignee_type: 'server'; assignee_id: bigint }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { assignee_type: 'server'; assignee_id: bigint }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/primary_ips/:id/actions/change_dns_ptr': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/primary_ips/:id/actions/change_protection': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { delete: boolean } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { delete: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { delete: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/primary_ips/:id/actions/unassign': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/server_types': {
      $get:
        | {
            input: { query: { name?: string; page?: unknown; per_page?: unknown; sort?: unknown } }
            output: {
              server_types: {
                id: bigint
                name: string
                description: string
                cores: number
                memory: number
                disk: number
                prices: {
                  location: string
                  price_hourly: { net: string; gross: string }
                  price_monthly: { net: string; gross: string }
                  included_traffic: bigint
                  price_per_tb_traffic: { net: string; gross: string }
                }[]
                storage_type: 'local' | 'network'
                cpu_type: 'shared' | 'dedicated'
                category?: string
                architecture: 'x86' | 'arm'
                deprecation?: { unavailable_after: string; announced: string } | null
                locations: {
                  id: bigint
                  name: string
                  deprecation: { unavailable_after: string; announced: string } | null
                  recommended: boolean
                  available: boolean
                }[]
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name?: string; page?: unknown; per_page?: unknown; sort?: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { name?: string; page?: unknown; per_page?: unknown; sort?: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/server_types/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              server_type: {
                id: bigint
                name: string
                description: string
                cores: number
                memory: number
                disk: number
                prices: {
                  location: string
                  price_hourly: { net: string; gross: string }
                  price_monthly: { net: string; gross: string }
                  included_traffic: bigint
                  price_per_tb_traffic: { net: string; gross: string }
                }[]
                storage_type: 'local' | 'network'
                cpu_type: 'shared' | 'dedicated'
                category?: string
                architecture: 'x86' | 'arm'
                deprecation?: { unavailable_after: string; announced: string } | null
                locations: {
                  id: bigint
                  name: string
                  deprecation: { unavailable_after: string; announced: string } | null
                  recommended: boolean
                  available: boolean
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers': {
      $get:
        | {
            input: {
              query: {
                name?: string
                label_selector?: string
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              servers: {
                id: bigint
                name: string
                status:
                  | 'running'
                  | 'initializing'
                  | 'starting'
                  | 'stopping'
                  | 'off'
                  | 'deleting'
                  | 'migrating'
                  | 'rebuilding'
                  | 'unknown'
                created: string
                public_net: {
                  ipv4: { id?: bigint; ip: string; blocked: boolean; dns_ptr: string } | null
                  ipv6: {
                    id?: bigint
                    ip: string
                    blocked: boolean
                    dns_ptr: { ip: string; dns_ptr: string }[] | null
                  } | null
                  floating_ips: bigint[]
                  firewalls?: { id?: bigint; status?: 'applied' | 'pending' }[]
                }
                private_net: {
                  network?: bigint
                  ip?: string
                  alias_ips?: string[]
                  mac_address?: string
                }[]
                server_type: {
                  id: bigint
                  name: string
                  description: string
                  cores: number
                  memory: number
                  disk: number
                  prices: {
                    location: string
                    price_hourly: { net: string; gross: string }
                    price_monthly: { net: string; gross: string }
                    included_traffic: bigint
                    price_per_tb_traffic: { net: string; gross: string }
                  }[]
                  storage_type: 'local' | 'network'
                  cpu_type: 'shared' | 'dedicated'
                  category?: string
                  architecture: 'x86' | 'arm'
                  deprecation?: { unavailable_after: string; announced: string } | null
                  locations: {
                    id: bigint
                    name: string
                    deprecation: { unavailable_after: string; announced: string } | null
                    recommended: boolean
                    available: boolean
                  }[]
                }
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                image: {
                  id: bigint
                  type: 'system' | 'app' | 'snapshot' | 'backup'
                  status: 'available' | 'creating' | 'unavailable'
                  name: string | null
                  description: string
                  image_size: number | null
                  disk_size: number
                  created: string
                  created_from: { id: bigint; name: string } | null
                  bound_to: bigint | null
                  os_flavor:
                    | 'ubuntu'
                    | 'centos'
                    | 'debian'
                    | 'fedora'
                    | 'rocky'
                    | 'alma'
                    | 'opensuse'
                    | 'unknown'
                  os_version: string | null
                  rapid_deploy?: boolean
                  protection: { delete: boolean }
                  deprecation: { unavailable_after: string; announced: string } | null
                  deleted: string | null
                  labels: { [key: string]: string }
                  architecture: 'x86' | 'arm'
                } | null
                iso: {
                  id: bigint
                  name: string | null
                  description: string
                  type: 'public' | 'private' | null
                  deprecation: { unavailable_after: string; announced: string } | null
                  architecture: 'x86' | 'arm' | null
                } | null
                rescue_enabled: boolean
                locked: boolean
                backup_window: string | null
                outgoing_traffic: bigint | null
                ingoing_traffic: bigint | null
                included_traffic: bigint | null
                protection: { delete: boolean; rebuild: boolean }
                labels: { [key: string]: string }
                volumes?: bigint[]
                load_balancers?: bigint[]
                primary_disk_size: number
                placement_group?: {
                  id: bigint
                  name: string
                  labels: { [key: string]: string }
                  type: 'spread'
                  created: string
                  servers: bigint[]
                } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                label_selector?: string
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                name?: string
                label_selector?: string
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                name: string
                location?: string
                server_type: string
                start_after_create?: boolean
                image: string
                placement_group?: bigint
                ssh_keys?: string[]
                volumes?: bigint[]
                networks?: bigint[]
                firewalls?: { firewall: bigint }[]
                user_data?: string
                labels?: { [key: string]: string }
                automount?: boolean
                public_net?: {
                  enable_ipv4?: boolean
                  enable_ipv6?: boolean
                  ipv4?: number | null
                  ipv6?: number | null
                }
              }
            }
            output: {
              server: {
                id: bigint
                name: string
                status:
                  | 'running'
                  | 'initializing'
                  | 'starting'
                  | 'stopping'
                  | 'off'
                  | 'deleting'
                  | 'migrating'
                  | 'rebuilding'
                  | 'unknown'
                created: string
                public_net: {
                  ipv4: { id?: bigint; ip: string; blocked: boolean; dns_ptr: string } | null
                  ipv6: {
                    id?: bigint
                    ip: string
                    blocked: boolean
                    dns_ptr: { ip: string; dns_ptr: string }[] | null
                  } | null
                  floating_ips: bigint[]
                  firewalls?: { id?: bigint; status?: 'applied' | 'pending' }[]
                }
                private_net: {
                  network?: bigint
                  ip?: string
                  alias_ips?: string[]
                  mac_address?: string
                }[]
                server_type: {
                  id: bigint
                  name: string
                  description: string
                  cores: number
                  memory: number
                  disk: number
                  prices: {
                    location: string
                    price_hourly: { net: string; gross: string }
                    price_monthly: { net: string; gross: string }
                    included_traffic: bigint
                    price_per_tb_traffic: { net: string; gross: string }
                  }[]
                  storage_type: 'local' | 'network'
                  cpu_type: 'shared' | 'dedicated'
                  category?: string
                  architecture: 'x86' | 'arm'
                  deprecation?: { unavailable_after: string; announced: string } | null
                  locations: {
                    id: bigint
                    name: string
                    deprecation: { unavailable_after: string; announced: string } | null
                    recommended: boolean
                    available: boolean
                  }[]
                }
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                image: {
                  id: bigint
                  type: 'system' | 'app' | 'snapshot' | 'backup'
                  status: 'available' | 'creating' | 'unavailable'
                  name: string | null
                  description: string
                  image_size: number | null
                  disk_size: number
                  created: string
                  created_from: { id: bigint; name: string } | null
                  bound_to: bigint | null
                  os_flavor:
                    | 'ubuntu'
                    | 'centos'
                    | 'debian'
                    | 'fedora'
                    | 'rocky'
                    | 'alma'
                    | 'opensuse'
                    | 'unknown'
                  os_version: string | null
                  rapid_deploy?: boolean
                  protection: { delete: boolean }
                  deprecation: { unavailable_after: string; announced: string } | null
                  deleted: string | null
                  labels: { [key: string]: string }
                  architecture: 'x86' | 'arm'
                } | null
                iso: {
                  id: bigint
                  name: string | null
                  description: string
                  type: 'public' | 'private' | null
                  deprecation: { unavailable_after: string; announced: string } | null
                  architecture: 'x86' | 'arm' | null
                } | null
                rescue_enabled: boolean
                locked: boolean
                backup_window: string | null
                outgoing_traffic: bigint | null
                ingoing_traffic: bigint | null
                included_traffic: bigint | null
                protection: { delete: boolean; rebuild: boolean }
                labels: { [key: string]: string }
                volumes?: bigint[]
                load_balancers?: bigint[]
                primary_disk_size: number
                placement_group?: {
                  id: bigint
                  name: string
                  labels: { [key: string]: string }
                  type: 'spread'
                  created: string
                  servers: bigint[]
                } | null
              }
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
              next_actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              root_password: string | null
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                location?: string
                server_type: string
                start_after_create?: boolean
                image: string
                placement_group?: bigint
                ssh_keys?: string[]
                volumes?: bigint[]
                networks?: bigint[]
                firewalls?: { firewall: bigint }[]
                user_data?: string
                labels?: { [key: string]: string }
                automount?: boolean
                public_net?: {
                  enable_ipv4?: boolean
                  enable_ipv6?: boolean
                  ipv4?: number | null
                  ipv6?: number | null
                }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                location?: string
                server_type: string
                start_after_create?: boolean
                image: string
                placement_group?: bigint
                ssh_keys?: string[]
                volumes?: bigint[]
                networks?: bigint[]
                firewalls?: { firewall: bigint }[]
                user_data?: string
                labels?: { [key: string]: string }
                automount?: boolean
                public_net?: {
                  enable_ipv4?: boolean
                  enable_ipv6?: boolean
                  ipv4?: number | null
                  ipv6?: number | null
                }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/actions': {
      $get:
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/actions/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              server?: {
                id: bigint
                name: string
                status:
                  | 'running'
                  | 'initializing'
                  | 'starting'
                  | 'stopping'
                  | 'off'
                  | 'deleting'
                  | 'migrating'
                  | 'rebuilding'
                  | 'unknown'
                created: string
                public_net: {
                  ipv4: { id?: bigint; ip: string; blocked: boolean; dns_ptr: string } | null
                  ipv6: {
                    id?: bigint
                    ip: string
                    blocked: boolean
                    dns_ptr: { ip: string; dns_ptr: string }[] | null
                  } | null
                  floating_ips: bigint[]
                  firewalls?: { id?: bigint; status?: 'applied' | 'pending' }[]
                }
                private_net: {
                  network?: bigint
                  ip?: string
                  alias_ips?: string[]
                  mac_address?: string
                }[]
                server_type: {
                  id: bigint
                  name: string
                  description: string
                  cores: number
                  memory: number
                  disk: number
                  prices: {
                    location: string
                    price_hourly: { net: string; gross: string }
                    price_monthly: { net: string; gross: string }
                    included_traffic: bigint
                    price_per_tb_traffic: { net: string; gross: string }
                  }[]
                  storage_type: 'local' | 'network'
                  cpu_type: 'shared' | 'dedicated'
                  category?: string
                  architecture: 'x86' | 'arm'
                  deprecation?: { unavailable_after: string; announced: string } | null
                  locations: {
                    id: bigint
                    name: string
                    deprecation: { unavailable_after: string; announced: string } | null
                    recommended: boolean
                    available: boolean
                  }[]
                }
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                image: {
                  id: bigint
                  type: 'system' | 'app' | 'snapshot' | 'backup'
                  status: 'available' | 'creating' | 'unavailable'
                  name: string | null
                  description: string
                  image_size: number | null
                  disk_size: number
                  created: string
                  created_from: { id: bigint; name: string } | null
                  bound_to: bigint | null
                  os_flavor:
                    | 'ubuntu'
                    | 'centos'
                    | 'debian'
                    | 'fedora'
                    | 'rocky'
                    | 'alma'
                    | 'opensuse'
                    | 'unknown'
                  os_version: string | null
                  rapid_deploy?: boolean
                  protection: { delete: boolean }
                  deprecation: { unavailable_after: string; announced: string } | null
                  deleted: string | null
                  labels: { [key: string]: string }
                  architecture: 'x86' | 'arm'
                } | null
                iso: {
                  id: bigint
                  name: string | null
                  description: string
                  type: 'public' | 'private' | null
                  deprecation: { unavailable_after: string; announced: string } | null
                  architecture: 'x86' | 'arm' | null
                } | null
                rescue_enabled: boolean
                locked: boolean
                backup_window: string | null
                outgoing_traffic: bigint | null
                ingoing_traffic: bigint | null
                included_traffic: bigint | null
                protection: { delete: boolean; rebuild: boolean }
                labels: { [key: string]: string }
                volumes?: bigint[]
                load_balancers?: bigint[]
                primary_disk_size: number
                placement_group?: {
                  id: bigint
                  name: string
                  labels: { [key: string]: string }
                  type: 'spread'
                  created: string
                  servers: bigint[]
                } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              server?: {
                id: bigint
                name: string
                status:
                  | 'running'
                  | 'initializing'
                  | 'starting'
                  | 'stopping'
                  | 'off'
                  | 'deleting'
                  | 'migrating'
                  | 'rebuilding'
                  | 'unknown'
                created: string
                public_net: {
                  ipv4: { id?: bigint; ip: string; blocked: boolean; dns_ptr: string } | null
                  ipv6: {
                    id?: bigint
                    ip: string
                    blocked: boolean
                    dns_ptr: { ip: string; dns_ptr: string }[] | null
                  } | null
                  floating_ips: bigint[]
                  firewalls?: { id?: bigint; status?: 'applied' | 'pending' }[]
                }
                private_net: {
                  network?: bigint
                  ip?: string
                  alias_ips?: string[]
                  mac_address?: string
                }[]
                server_type: {
                  id: bigint
                  name: string
                  description: string
                  cores: number
                  memory: number
                  disk: number
                  prices: {
                    location: string
                    price_hourly: { net: string; gross: string }
                    price_monthly: { net: string; gross: string }
                    included_traffic: bigint
                    price_per_tb_traffic: { net: string; gross: string }
                  }[]
                  storage_type: 'local' | 'network'
                  cpu_type: 'shared' | 'dedicated'
                  category?: string
                  architecture: 'x86' | 'arm'
                  deprecation?: { unavailable_after: string; announced: string } | null
                  locations: {
                    id: bigint
                    name: string
                    deprecation: { unavailable_after: string; announced: string } | null
                    recommended: boolean
                    available: boolean
                  }[]
                }
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                image: {
                  id: bigint
                  type: 'system' | 'app' | 'snapshot' | 'backup'
                  status: 'available' | 'creating' | 'unavailable'
                  name: string | null
                  description: string
                  image_size: number | null
                  disk_size: number
                  created: string
                  created_from: { id: bigint; name: string } | null
                  bound_to: bigint | null
                  os_flavor:
                    | 'ubuntu'
                    | 'centos'
                    | 'debian'
                    | 'fedora'
                    | 'rocky'
                    | 'alma'
                    | 'opensuse'
                    | 'unknown'
                  os_version: string | null
                  rapid_deploy?: boolean
                  protection: { delete: boolean }
                  deprecation: { unavailable_after: string; announced: string } | null
                  deleted: string | null
                  labels: { [key: string]: string }
                  architecture: 'x86' | 'arm'
                } | null
                iso: {
                  id: bigint
                  name: string | null
                  description: string
                  type: 'public' | 'private' | null
                  deprecation: { unavailable_after: string; announced: string } | null
                  architecture: 'x86' | 'arm' | null
                } | null
                rescue_enabled: boolean
                locked: boolean
                backup_window: string | null
                outgoing_traffic: bigint | null
                ingoing_traffic: bigint | null
                included_traffic: bigint | null
                protection: { delete: boolean; rebuild: boolean }
                labels: { [key: string]: string }
                volumes?: bigint[]
                load_balancers?: bigint[]
                primary_disk_size: number
                placement_group?: {
                  id: bigint
                  name: string
                  labels: { [key: string]: string }
                  type: 'spread'
                  created: string
                  servers: bigint[]
                } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: unknown } }
            output: {
              action?: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/add_to_placement_group': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { placement_group: bigint } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { placement_group: bigint } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { placement_group: bigint } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/attach_iso': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { iso: string } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { iso: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { iso: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/attach_to_network': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: { network: bigint; ip?: string; alias_ips?: string[]; ip_range?: string }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: { network: bigint; ip?: string; alias_ips?: string[]; ip_range?: string }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { network: bigint; ip?: string; alias_ips?: string[]; ip_range?: string }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/change_alias_ips': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { network: bigint; alias_ips: string[] } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { network: bigint; alias_ips: string[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { network: bigint; alias_ips: string[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/change_dns_ptr': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { ip: string; dns_ptr: string | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/change_protection': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean; rebuild?: boolean } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean; rebuild?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean; rebuild?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/change_type': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: { upgrade_disk: boolean; server_type: string }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: { upgrade_disk: boolean; server_type: string }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { upgrade_disk: boolean; server_type: string }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/create_image': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: {
                description?: string
                type?: 'snapshot' | 'backup'
                labels?: { [key: string]: string }
              }
            }
            output: {
              image?: {
                id: bigint
                type: 'system' | 'app' | 'snapshot' | 'backup'
                status: 'available' | 'creating' | 'unavailable'
                name: string | null
                description: string
                image_size: number | null
                disk_size: number
                created: string
                created_from: { id: bigint; name: string } | null
                bound_to: bigint | null
                os_flavor:
                  | 'ubuntu'
                  | 'centos'
                  | 'debian'
                  | 'fedora'
                  | 'rocky'
                  | 'alma'
                  | 'opensuse'
                  | 'unknown'
                os_version: string | null
                rapid_deploy?: boolean
                protection: { delete: boolean }
                deprecation: { unavailable_after: string; announced: string } | null
                deleted: string | null
                labels: { [key: string]: string }
                architecture: 'x86' | 'arm'
              }
              action?: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                description?: string
                type?: 'snapshot' | 'backup'
                labels?: { [key: string]: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                description?: string
                type?: 'snapshot' | 'backup'
                labels?: { [key: string]: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/detach_from_network': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { network: bigint } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { network: bigint } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { network: bigint } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/detach_iso': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/disable_backup': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/disable_rescue': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/enable_backup': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/enable_rescue': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { type?: 'linux64'; ssh_keys?: bigint[] } }
            output: {
              root_password?: string
              action?: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { type?: 'linux64'; ssh_keys?: bigint[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { type?: 'linux64'; ssh_keys?: bigint[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/poweroff': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/poweron': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/reboot': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/rebuild': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { image: string; user_data?: string } }
            output: {
              root_password?: string | null
              action?: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { image: string; user_data?: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { image: string; user_data?: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/remove_from_placement_group': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/request_console': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              wss_url: string
              password: string
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/reset': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/reset_password': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              root_password?: string
              action?: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/shutdown': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/actions/:action_id': {
      $get:
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/servers/:id/metrics': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { type: unknown; start: string; end: string; step?: string }
            }
            output: {
              metrics: {
                start: string
                end: string
                step: number
                time_series: { [key: string]: { values: unknown[][] } }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { type: unknown; start: string; end: string; step?: string }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { type: unknown; start: string; end: string; step?: string }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/ssh_keys': {
      $get:
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                fingerprint?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              ssh_keys: {
                id: bigint
                name: string
                fingerprint: string
                public_key: string
                labels: { [key: string]: string }
                created: string
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                fingerprint?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                sort?: unknown
                name?: string
                fingerprint?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: { name: string; public_key: string; labels?: { [key: string]: string } }
            }
            output: {
              ssh_key: {
                id: bigint
                name: string
                fingerprint: string
                public_key: string
                labels: { [key: string]: string }
                created: string
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: { name: string; public_key: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: { name: string; public_key: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/ssh_keys/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              ssh_key: {
                id: bigint
                name: string
                fingerprint: string
                public_key: string
                labels: { [key: string]: string }
                created: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              ssh_key: {
                id: bigint
                name: string
                fingerprint: string
                public_key: string
                labels: { [key: string]: string }
                created: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/volumes': {
      $get:
        | {
            input: {
              query: {
                status?: unknown
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              volumes: {
                id: bigint
                created: string
                name: string
                server: bigint | null
                assignee: { id: bigint; type: string } | null
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                size: number
                linux_device: string
                protection: { delete: boolean }
                labels: { [key: string]: string }
                status: 'available' | 'creating'
                format: string | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                status?: unknown
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                status?: unknown
                sort?: unknown
                name?: string
                label_selector?: string
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                size: number
                name: string
                labels?: { [key: string]: string }
                automount?: boolean
                format?: string
                location?: string
                server?: bigint
                assignee?: { id: bigint; type: string }
              }
            }
            output: {
              volume: {
                id: bigint
                created: string
                name: string
                server: bigint | null
                assignee: { id: bigint; type: string } | null
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                size: number
                linux_device: string
                protection: { delete: boolean }
                labels: { [key: string]: string }
                status: 'available' | 'creating'
                format: string | null
              }
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
              next_actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                size: number
                name: string
                labels?: { [key: string]: string }
                automount?: boolean
                format?: string
                location?: string
                server?: bigint
                assignee?: { id: bigint; type: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                size: number
                name: string
                labels?: { [key: string]: string }
                automount?: boolean
                format?: string
                location?: string
                server?: bigint
                assignee?: { id: bigint; type: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/volumes/actions': {
      $get:
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/volumes/actions/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/volumes/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              volume: {
                id: bigint
                created: string
                name: string
                server: bigint | null
                assignee: { id: bigint; type: string } | null
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                size: number
                linux_device: string
                protection: { delete: boolean }
                labels: { [key: string]: string }
                status: 'available' | 'creating'
                format: string | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              volume: {
                id: bigint
                created: string
                name: string
                server: bigint | null
                assignee: { id: bigint; type: string } | null
                location: {
                  id: bigint
                  name: string
                  description: string
                  country: string
                  city: string
                  latitude: number
                  longitude: number
                  network_zone: string
                }
                size: number
                linux_device: string
                protection: { delete: boolean }
                labels: { [key: string]: string }
                status: 'available' | 'creating'
                format: string | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { name?: string; labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/volumes/:id/actions': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/volumes/:id/actions/attach': {
      $post:
        | {
            input: { param: { id: unknown } } & {
              json: { server?: bigint; assignee: { id: bigint; type: string }; automount?: boolean }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & {
              json: { server?: bigint; assignee: { id: bigint; type: string }; automount?: boolean }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: { server?: bigint; assignee: { id: bigint; type: string }; automount?: boolean }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/volumes/:id/actions/change_protection': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { delete?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/volumes/:id/actions/detach': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/volumes/:id/actions/resize': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: { size: number } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: { size: number } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: { size: number } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/volumes/:id/actions/:action_id': {
      $get:
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones': {
      $get:
        | {
            input: {
              query: {
                name?: string
                mode?: 'primary' | 'secondary'
                label_selector?: string
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              zones: (
                | ({
                    id: bigint
                    name: string
                    created: string
                    primary_nameservers?: {
                      address: string
                      port?: number
                      tsig_key?: string
                      tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                    }[]
                    labels: { [key: string]: string }
                    protection: { delete: boolean }
                    ttl: number
                    status: 'ok' | 'updating' | 'error'
                    record_count: number
                    authoritative_nameservers: {
                      assigned: string[]
                      delegated: string[]
                      delegation_last_check: string | null
                      delegation_status?:
                        | 'valid'
                        | 'partially-valid'
                        | 'invalid'
                        | 'lame'
                        | 'unregistered'
                        | 'unknown'
                    }
                    registrar: 'hetzner' | 'other' | 'unknown'
                  } & { mode: 'primary' })
                | ({
                    id: bigint
                    name: string
                    created: string
                    primary_nameservers?: {
                      address: string
                      port?: number
                      tsig_key?: string
                      tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                    }[]
                    labels: { [key: string]: string }
                    protection: { delete: boolean }
                    ttl: number
                    status: 'ok' | 'updating' | 'error'
                    record_count: number
                    authoritative_nameservers: {
                      assigned: string[]
                      delegated: string[]
                      delegation_last_check: string | null
                      delegation_status?:
                        | 'valid'
                        | 'partially-valid'
                        | 'invalid'
                        | 'lame'
                        | 'unregistered'
                        | 'unknown'
                    }
                    registrar: 'hetzner' | 'other' | 'unknown'
                  } & { mode: 'secondary' })
              )[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                mode?: 'primary' | 'secondary'
                label_selector?: string
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                name?: string
                mode?: 'primary' | 'secondary'
                label_selector?: string
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                name: string
                mode: 'primary' | 'secondary'
                ttl?: number
                labels?: { [key: string]: string }
                primary_nameservers?: {
                  address: string
                  port?: number
                  tsig_key?: string
                  tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                }[]
                rrsets?: {
                  name: string
                  type:
                    | 'A'
                    | 'AAAA'
                    | 'CAA'
                    | 'CNAME'
                    | 'DS'
                    | 'HINFO'
                    | 'HTTPS'
                    | 'MX'
                    | 'NS'
                    | 'PTR'
                    | 'RP'
                    | 'SOA'
                    | 'SRV'
                    | 'SVCB'
                    | 'TLSA'
                    | 'TXT'
                  ttl?: number | null
                  records: { value: string; comment?: string }[]
                  labels?: { [key: string]: string }
                }[]
                zonefile?: string
              }
            }
            output: {
              zone:
                | ({
                    id: bigint
                    name: string
                    created: string
                    primary_nameservers?: {
                      address: string
                      port?: number
                      tsig_key?: string
                      tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                    }[]
                    labels: { [key: string]: string }
                    protection: { delete: boolean }
                    ttl: number
                    status: 'ok' | 'updating' | 'error'
                    record_count: number
                    authoritative_nameservers: {
                      assigned: string[]
                      delegated: string[]
                      delegation_last_check: string | null
                      delegation_status?:
                        | 'valid'
                        | 'partially-valid'
                        | 'invalid'
                        | 'lame'
                        | 'unregistered'
                        | 'unknown'
                    }
                    registrar: 'hetzner' | 'other' | 'unknown'
                  } & { mode: 'primary' })
                | ({
                    id: bigint
                    name: string
                    created: string
                    primary_nameservers?: {
                      address: string
                      port?: number
                      tsig_key?: string
                      tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                    }[]
                    labels: { [key: string]: string }
                    protection: { delete: boolean }
                    ttl: number
                    status: 'ok' | 'updating' | 'error'
                    record_count: number
                    authoritative_nameservers: {
                      assigned: string[]
                      delegated: string[]
                      delegation_last_check: string | null
                      delegation_status?:
                        | 'valid'
                        | 'partially-valid'
                        | 'invalid'
                        | 'lame'
                        | 'unregistered'
                        | 'unknown'
                    }
                    registrar: 'hetzner' | 'other' | 'unknown'
                  } & { mode: 'secondary' })
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                mode: 'primary' | 'secondary'
                ttl?: number
                labels?: { [key: string]: string }
                primary_nameservers?: {
                  address: string
                  port?: number
                  tsig_key?: string
                  tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                }[]
                rrsets?: {
                  name: string
                  type:
                    | 'A'
                    | 'AAAA'
                    | 'CAA'
                    | 'CNAME'
                    | 'DS'
                    | 'HINFO'
                    | 'HTTPS'
                    | 'MX'
                    | 'NS'
                    | 'PTR'
                    | 'RP'
                    | 'SOA'
                    | 'SRV'
                    | 'SVCB'
                    | 'TLSA'
                    | 'TXT'
                  ttl?: number | null
                  records: { value: string; comment?: string }[]
                  labels?: { [key: string]: string }
                }[]
                zonefile?: string
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                mode: 'primary' | 'secondary'
                ttl?: number
                labels?: { [key: string]: string }
                primary_nameservers?: {
                  address: string
                  port?: number
                  tsig_key?: string
                  tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                }[]
                rrsets?: {
                  name: string
                  type:
                    | 'A'
                    | 'AAAA'
                    | 'CAA'
                    | 'CNAME'
                    | 'DS'
                    | 'HINFO'
                    | 'HTTPS'
                    | 'MX'
                    | 'NS'
                    | 'PTR'
                    | 'RP'
                    | 'SOA'
                    | 'SRV'
                    | 'SVCB'
                    | 'TLSA'
                    | 'TXT'
                  ttl?: number | null
                  records: { value: string; comment?: string }[]
                  labels?: { [key: string]: string }
                }[]
                zonefile?: string
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name': {
      $get:
        | {
            input: { param: { id_or_name: string } }
            output: {
              zone:
                | ({
                    id: bigint
                    name: string
                    created: string
                    primary_nameservers?: {
                      address: string
                      port?: number
                      tsig_key?: string
                      tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                    }[]
                    labels: { [key: string]: string }
                    protection: { delete: boolean }
                    ttl: number
                    status: 'ok' | 'updating' | 'error'
                    record_count: number
                    authoritative_nameservers: {
                      assigned: string[]
                      delegated: string[]
                      delegation_last_check: string | null
                      delegation_status?:
                        | 'valid'
                        | 'partially-valid'
                        | 'invalid'
                        | 'lame'
                        | 'unregistered'
                        | 'unknown'
                    }
                    registrar: 'hetzner' | 'other' | 'unknown'
                  } & { mode: 'primary' })
                | ({
                    id: bigint
                    name: string
                    created: string
                    primary_nameservers?: {
                      address: string
                      port?: number
                      tsig_key?: string
                      tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                    }[]
                    labels: { [key: string]: string }
                    protection: { delete: boolean }
                    ttl: number
                    status: 'ok' | 'updating' | 'error'
                    record_count: number
                    authoritative_nameservers: {
                      assigned: string[]
                      delegated: string[]
                      delegation_last_check: string | null
                      delegation_status?:
                        | 'valid'
                        | 'partially-valid'
                        | 'invalid'
                        | 'lame'
                        | 'unregistered'
                        | 'unknown'
                    }
                    registrar: 'hetzner' | 'other' | 'unknown'
                  } & { mode: 'secondary' })
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id_or_name: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id_or_name: string } } & {
              json: { labels?: { [key: string]: string } }
            }
            output: {
              zone:
                | ({
                    id: bigint
                    name: string
                    created: string
                    primary_nameservers?: {
                      address: string
                      port?: number
                      tsig_key?: string
                      tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                    }[]
                    labels: { [key: string]: string }
                    protection: { delete: boolean }
                    ttl: number
                    status: 'ok' | 'updating' | 'error'
                    record_count: number
                    authoritative_nameservers: {
                      assigned: string[]
                      delegated: string[]
                      delegation_last_check: string | null
                      delegation_status?:
                        | 'valid'
                        | 'partially-valid'
                        | 'invalid'
                        | 'lame'
                        | 'unregistered'
                        | 'unknown'
                    }
                    registrar: 'hetzner' | 'other' | 'unknown'
                  } & { mode: 'primary' })
                | ({
                    id: bigint
                    name: string
                    created: string
                    primary_nameservers?: {
                      address: string
                      port?: number
                      tsig_key?: string
                      tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                    }[]
                    labels: { [key: string]: string }
                    protection: { delete: boolean }
                    ttl: number
                    status: 'ok' | 'updating' | 'error'
                    record_count: number
                    authoritative_nameservers: {
                      assigned: string[]
                      delegated: string[]
                      delegation_last_check: string | null
                      delegation_status?:
                        | 'valid'
                        | 'partially-valid'
                        | 'invalid'
                        | 'lame'
                        | 'unregistered'
                        | 'unknown'
                    }
                    registrar: 'hetzner' | 'other' | 'unknown'
                  } & { mode: 'secondary' })
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id_or_name: string } } & {
              json: { labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string } } & {
              json: { labels?: { [key: string]: string } }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id_or_name: string } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id_or_name: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/zonefile': {
      $get:
        | {
            input: { param: { id_or_name: string } }
            output: { zonefile: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id_or_name: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/actions': {
      $get:
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                id?: unknown
                sort?: unknown
                status?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/actions/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/actions': {
      $get:
        | {
            input: { param: { id_or_name: string } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              actions: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id_or_name: string } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string } } & {
              query: { sort?: unknown; status?: unknown; page?: unknown; per_page?: unknown }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/actions/:action_id': {
      $get:
        | {
            input: { param: { id_or_name: string; action_id: unknown } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id_or_name: string; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string; action_id: unknown } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/actions/change_primary_nameservers': {
      $post:
        | {
            input: { param: { id_or_name: string } } & {
              json: {
                primary_nameservers: {
                  address: string
                  port?: number
                  tsig_key?: string
                  tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                }[]
              }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id_or_name: string } } & {
              json: {
                primary_nameservers: {
                  address: string
                  port?: number
                  tsig_key?: string
                  tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                }[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string } } & {
              json: {
                primary_nameservers: {
                  address: string
                  port?: number
                  tsig_key?: string
                  tsig_algorithm?: 'hmac-md5' | 'hmac-sha1' | 'hmac-sha256'
                }[]
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/actions/change_protection': {
      $post:
        | {
            input: { param: { id_or_name: string } } & { json: { delete?: boolean } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id_or_name: string } } & { json: { delete?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string } } & { json: { delete?: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/actions/change_ttl': {
      $post:
        | {
            input: { param: { id_or_name: string } } & { json: { ttl: number } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id_or_name: string } } & { json: { ttl: number } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string } } & { json: { ttl: number } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/actions/import_zonefile': {
      $post:
        | {
            input: { param: { id_or_name: string } } & { json: { zonefile: string } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id_or_name: string } } & { json: { zonefile: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string } } & { json: { zonefile: string } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/rrsets': {
      $get:
        | {
            input: { param: { id_or_name: string } } & {
              query: {
                name?: string
                type?: unknown
                label_selector?: string
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              rrsets: {
                id: string
                name: string
                type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
                ttl: number | null
                labels: { [key: string]: string }
                protection: { change: boolean }
                records: { value: string; comment?: string }[]
                zone: bigint
              }[]
              meta: {
                pagination: {
                  page: bigint
                  per_page: bigint
                  previous_page: bigint | null
                  next_page: bigint | null
                  last_page: bigint | null
                  total_entries: bigint | null
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id_or_name: string } } & {
              query: {
                name?: string
                type?: unknown
                label_selector?: string
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string } } & {
              query: {
                name?: string
                type?: unknown
                label_selector?: string
                sort?: unknown
                page?: unknown
                per_page?: unknown
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { id_or_name: string } } & {
              json: {
                name: string
                type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
                ttl?: number | null
                records: { value: string; comment?: string }[]
                labels?: { [key: string]: string }
              }
            }
            output: {
              rrset: {
                id: string
                name: string
                type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
                ttl: number | null
                labels: { [key: string]: string }
                protection: { change: boolean }
                records: { value: string; comment?: string }[]
                zone: bigint
              }
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id_or_name: string } } & {
              json: {
                name: string
                type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
                ttl?: number | null
                records: { value: string; comment?: string }[]
                labels?: { [key: string]: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id_or_name: string } } & {
              json: {
                name: string
                type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
                ttl?: number | null
                records: { value: string; comment?: string }[]
                labels?: { [key: string]: string }
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/rrsets/:rr_name/:rr_type': {
      $get:
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            }
            output: {
              rrset: {
                id: string
                name: string
                type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
                ttl: number | null
                labels: { [key: string]: string }
                protection: { change: boolean }
                records: { value: string; comment?: string }[]
                zone: bigint
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { labels?: { [key: string]: string } } }
            output: {
              rrset: {
                id: string
                name: string
                type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
                ttl: number | null
                labels: { [key: string]: string }
                protection: { change: boolean }
                records: { value: string; comment?: string }[]
                zone: bigint
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { labels?: { [key: string]: string } } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { labels?: { [key: string]: string } } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/rrsets/:rr_name/:rr_type/actions/change_protection': {
      $post:
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { change: boolean } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { change: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { change: boolean } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/rrsets/:rr_name/:rr_type/actions/change_ttl': {
      $post:
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { ttl: number | null } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { ttl: number | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { ttl: number | null } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/rrsets/:rr_name/:rr_type/actions/set_records': {
      $post:
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { records: { value: string; comment?: string }[] } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { records: { value: string; comment?: string }[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { records: { value: string; comment?: string }[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/rrsets/:rr_name/:rr_type/actions/add_records': {
      $post:
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { ttl?: number | null; records: { value: string; comment?: string }[] } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { ttl?: number | null; records: { value: string; comment?: string }[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { ttl?: number | null; records: { value: string; comment?: string }[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/rrsets/:rr_name/:rr_type/actions/remove_records': {
      $post:
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { records: { value: string; comment?: string }[] } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { records: { value: string; comment?: string }[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { records: { value: string; comment?: string }[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/zones/:id_or_name/rrsets/:rr_name/:rr_type/actions/update_records': {
      $post:
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { records: { value: string; comment: string }[] } }
            output: {
              action: {
                id: bigint
                command: string
                status: 'running' | 'success' | 'error'
                started: string
                finished: string | null
                progress: number
                resources: { id: bigint; type: string }[]
                error: { code: string; message: string } | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { records: { value: string; comment: string }[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                id_or_name: string
                rr_name: string
                rr_type:
                  | 'A'
                  | 'AAAA'
                  | 'CAA'
                  | 'CNAME'
                  | 'DS'
                  | 'HINFO'
                  | 'HTTPS'
                  | 'MX'
                  | 'NS'
                  | 'PTR'
                  | 'RP'
                  | 'SOA'
                  | 'SRV'
                  | 'SVCB'
                  | 'TLSA'
                  | 'TXT'
              }
            } & { json: { records: { value: string; comment: string }[] } }
            output: {
              error: { code: string; message: string; details?: { [key: string]: unknown } | null }
            }
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
