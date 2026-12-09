declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/arr': {
      $get:
        | {
            input: {}
            output: {
              id: number
              name: string
              type: 'radarr' | 'sonarr'
              url: string
              external_url?: string | null
              tags?: string | null
              enabled: number
              library_refresh_interval: number
              library_last_refreshed_at?: string | null
              detected_version?: string | null
              detected_api?: string | null
              detected_at?: string | null
              created_at: string
              updated_at: string
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 403 }
      $post:
        | {
            input: {
              json: {
                name: string
                type: 'radarr' | 'sonarr'
                url: string
                external_url?: string | null
                api_key: string
                basic_auth_username?: string | null
                basic_auth_password?: string | null
                tags?: string[]
              }
            }
            output: {
              id: number
              name: string
              type: 'radarr' | 'sonarr'
              url: string
              external_url?: string | null
              tags?: string | null
              enabled: number
              library_refresh_interval: number
              library_last_refreshed_at?: string | null
              detected_version?: string | null
              detected_api?: string | null
              detected_at?: string | null
              created_at: string
              updated_at: string
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                type: 'radarr' | 'sonarr'
                url: string
                external_url?: string | null
                api_key: string
                basic_auth_username?: string | null
                basic_auth_password?: string | null
                tags?: string[]
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                type: 'radarr' | 'sonarr'
                url: string
                external_url?: string | null
                api_key: string
                basic_auth_username?: string | null
                basic_auth_password?: string | null
                tags?: string[]
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                name: string
                type: 'radarr' | 'sonarr'
                url: string
                external_url?: string | null
                api_key: string
                basic_auth_username?: string | null
                basic_auth_password?: string | null
                tags?: string[]
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/arr/:id': {
      $patch:
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                url?: string
                external_url?: string | null
                api_key?: string
                basic_auth_username?: string | null
                basic_auth_password?: string | null
                tags?: string[]
                library_refresh_interval?: number
              }
            }
            output: {
              id: number
              name: string
              type: 'radarr' | 'sonarr'
              url: string
              external_url?: string | null
              tags?: string | null
              enabled: number
              library_refresh_interval: number
              library_last_refreshed_at?: string | null
              detected_version?: string | null
              detected_api?: string | null
              detected_at?: string | null
              created_at: string
              updated_at: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                url?: string
                external_url?: string | null
                api_key?: string
                basic_auth_username?: string | null
                basic_auth_password?: string | null
                tags?: string[]
                library_refresh_interval?: number
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                url?: string
                external_url?: string | null
                api_key?: string
                basic_auth_username?: string | null
                basic_auth_password?: string | null
                tags?: string[]
                library_refresh_interval?: number
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                url?: string
                external_url?: string | null
                api_key?: string
                basic_auth_username?: string | null
                basic_auth_password?: string | null
                tags?: string[]
                library_refresh_interval?: number
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                url?: string
                external_url?: string | null
                api_key?: string
                basic_auth_username?: string | null
                basic_auth_password?: string | null
                tags?: string[]
                library_refresh_interval?: number
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/databases': {
      $get:
        | {
            input: {}
            output: {
              id: number
              uuid: string
              name: string
              repository_url: string
              sync_strategy: number
              auto_pull: number
              enabled: number
              is_private: number
              local_ops_enabled: number
              git_user_name?: string | null
              git_user_email?: string | null
              conflict_strategy: 'override' | 'align' | 'ask'
              last_synced_at?: string | null
              created_at: string
              updated_at: string
              hasPat: boolean
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 403 }
      $post:
        | {
            input: {
              json: {
                name: string
                repository_url: string
                branch?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: {
              id: number
              uuid: string
              name: string
              repository_url: string
              sync_strategy: number
              auto_pull: number
              enabled: number
              is_private: number
              local_ops_enabled: number
              git_user_name?: string | null
              git_user_email?: string | null
              conflict_strategy: 'override' | 'align' | 'ask'
              last_synced_at?: string | null
              created_at: string
              updated_at: string
              hasPat: boolean
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                repository_url: string
                branch?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                repository_url: string
                branch?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                name: string
                repository_url: string
                branch?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                name: string
                repository_url: string
                branch?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: {
                name: string
                repository_url: string
                branch?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/databases/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              id: number
              uuid: string
              name: string
              repository_url: string
              sync_strategy: number
              auto_pull: number
              enabled: number
              is_private: number
              local_ops_enabled: number
              git_user_name?: string | null
              git_user_email?: string | null
              conflict_strategy: 'override' | 'align' | 'ask'
              last_synced_at?: string | null
              created_at: string
              updated_at: string
              hasPat: boolean
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: {
              id: number
              uuid: string
              name: string
              repository_url: string
              sync_strategy: number
              auto_pull: number
              enabled: number
              is_private: number
              local_ops_enabled: number
              git_user_name?: string | null
              git_user_email?: string | null
              conflict_strategy: 'override' | 'align' | 'ask'
              last_synced_at?: string | null
              created_at: string
              updated_at: string
              hasPat: boolean
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                name?: string
                personal_access_token?: string
                git_user_name?: string
                git_user_email?: string
                sync_strategy?: number
                auto_pull?: boolean
                local_ops_enabled?: boolean
                conflict_strategy?: 'override' | 'align' | 'ask'
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 409
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/databases/:id/sync': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: { jobId: number }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/health': {
      $get:
        | {
            input: {}
            output: { status: 'healthy' | 'degraded' | 'unhealthy'; timestamp: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: { status: 'healthy' | 'degraded' | 'unhealthy'; timestamp: string }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/status': {
      $get:
        | {
            input: {}
            output: {
              version: string
              uptime: number
              timezone: string
              databases: {
                id: number
                name: string
                enabled: boolean
                lastSyncedAt: string | null
                syncStrategy: 'manual' | 'auto'
                counts: {
                  customFormats: number
                  qualityProfiles: number
                  regularExpressions: number
                  delayProfiles: number
                }
              }[]
              arrs: {
                id: number
                name: string
                type: 'radarr' | 'sonarr'
                enabled: boolean
                sync: {
                  qualityProfiles: { count: number; status: string; lastSyncedAt: string | null }
                  delayProfiles: {
                    configured: boolean
                    status: string
                    lastSyncedAt: string | null
                  }
                  mediaManagement: {
                    configured: boolean
                    status: string
                    lastSyncedAt: string | null
                  }
                }
                drift: {
                  lastCheckedAt: string
                  drifted: boolean
                  details: {
                    qualityProfiles: number
                    delayProfiles: number
                    mediaManagement: number
                  }
                } | null
              }[]
              jobs: { active: number; queued: number; nextRunAt: string | null }
              backups: { enabled: boolean; lastBackupAt: string | null }
              announcements: { unread: number }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/openapi.json': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/jobs/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              id: number
              jobType: string
              status: 'queued' | 'running' | 'success' | 'failed' | 'cancelled'
              source: 'manual' | 'schedule' | 'system'
              createdAt: string
              startedAt: string | null
              finishedAt: string | null
              result: {
                status: 'success' | 'failure' | 'skipped' | 'cancelled'
                output: string | null
                error: string | null
                durationMs: number
              } | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } }
            output: { error: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/backups': {
      $get:
        | {
            input: {}
            output: { filename: string; created: string; size: number; sizeFormatted: string }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 403 }
      $post:
        | { input: {}; output: { jobId: number }; outputFormat: 'json'; status: 202 }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/backups/:filename': {
      $get:
        | { input: { param: { filename: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { filename: string } }
            output: { error: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { filename: string } }
            output: { error: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { filename: string } }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { filename: string } }
            output: { error: string }
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { filename: string } }
            output: { success: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { filename: string } }
            output: { error: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { filename: string } }
            output: { error: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { filename: string } }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { filename: string } }
            output: { error: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/backups/upload': {
      $post:
        | {
            input: { form: { file: File } }
            output: { filename: string; size: number; sizeFormatted: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { form: { file: File } }
            output: { error: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: { file: File } }
            output: { error: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { form: { file: File } }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/backups/settings': {
      $get:
        | {
            input: {}
            output: {
              schedule: 'hourly' | 'daily' | 'weekly' | 'monthly'
              retentionDays: number
              enabled: boolean
              includeDatabase: boolean
              compressionEnabled: boolean
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 403 }
      $patch:
        | {
            input: {
              json: {
                schedule?: 'hourly' | 'daily' | 'weekly' | 'monthly'
                retentionDays?: number
                enabled?: boolean
              }
            }
            output: {
              schedule: 'hourly' | 'daily' | 'weekly' | 'monthly'
              retentionDays: number
              enabled: boolean
              includeDatabase: boolean
              compressionEnabled: boolean
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                schedule?: 'hourly' | 'daily' | 'weekly' | 'monthly'
                retentionDays?: number
                enabled?: boolean
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                schedule?: 'hourly' | 'daily' | 'weekly' | 'monthly'
                retentionDays?: number
                enabled?: boolean
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                schedule?: 'hourly' | 'daily' | 'weekly' | 'monthly'
                retentionDays?: number
                enabled?: boolean
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/announcements': {
      $get:
        | {
            input: {}
            output: {
              id: string
              title: string
              severity: 'info' | 'warning' | 'critical'
              publishedAt: string
              expiresAt: string | null
              minVersion: string | null
              maxVersion: string | null
              link: string | null
              readAt: string | null
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { error: string }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/announcements/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: {
              id: string
              title: string
              severity: 'info' | 'warning' | 'critical'
              publishedAt: string
              expiresAt: string | null
              minVersion: string | null
              maxVersion: string | null
              link: string | null
              readAt: string | null
              body: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: { error: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: { error: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: { error: string }
            outputFormat: 'json'
            status: 404
          }
    }
  },
  '/'
>
export default routes
