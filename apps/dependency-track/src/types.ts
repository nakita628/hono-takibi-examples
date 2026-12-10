declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/components': {
      $post:
        | {
            input: {
              json: {
                project_uuid: string
                name: string
                description?: string
                group?: string
                version?: string
                classifier?: unknown
                filename?: string
                extension?: string
                hashes?: {
                  sha1?: string
                  sha256?: string
                  sha384?: string
                  sha512?: string
                  sha3_256?: string
                  sha3_384?: string
                  sha3_512?: string
                  blake2b_256?: string
                  blake2b_384?: string
                  blake2b_512?: string
                  blake3?: string
                  streebog_256?: string
                  streebog_512?: string
                  md5?: string
                }
                cpe?: string
                publisher?: string
                supplier?: { name?: string; urls?: string[]; contacts?: unknown[] }
                authors?: { name?: string; email?: string; phone?: string }[]
                purl?: string
                swid_tag_id?: string
                internal?: boolean
                copyright?: string
                license?: string
                license_expression?: string
                license_url?: string
                notes?: string
              }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: {
              json: {
                project_uuid: string
                name: string
                description?: string
                group?: string
                version?: string
                classifier?: unknown
                filename?: string
                extension?: string
                hashes?: {
                  sha1?: string
                  sha256?: string
                  sha384?: string
                  sha512?: string
                  sha3_256?: string
                  sha3_384?: string
                  sha3_512?: string
                  blake2b_256?: string
                  blake2b_384?: string
                  blake2b_512?: string
                  blake3?: string
                  streebog_256?: string
                  streebog_512?: string
                  md5?: string
                }
                cpe?: string
                publisher?: string
                supplier?: { name?: string; urls?: string[]; contacts?: unknown[] }
                authors?: { name?: string; email?: string; phone?: string }[]
                purl?: string
                swid_tag_id?: string
                internal?: boolean
                copyright?: string
                license?: string
                license_expression?: string
                license_url?: string
                notes?: string
              }
            }
            output: unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                project_uuid: string
                name: string
                description?: string
                group?: string
                version?: string
                classifier?: unknown
                filename?: string
                extension?: string
                hashes?: {
                  sha1?: string
                  sha256?: string
                  sha384?: string
                  sha512?: string
                  sha3_256?: string
                  sha3_384?: string
                  sha3_512?: string
                  blake2b_256?: string
                  blake2b_384?: string
                  blake2b_512?: string
                  blake3?: string
                  streebog_256?: string
                  streebog_512?: string
                  md5?: string
                }
                cpe?: string
                publisher?: string
                supplier?: { name?: string; urls?: string[]; contacts?: unknown[] }
                authors?: { name?: string; email?: string; phone?: string }[]
                purl?: string
                swid_tag_id?: string
                internal?: boolean
                copyright?: string
                license?: string
                license_expression?: string
                license_url?: string
                notes?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                project_uuid: string
                name: string
                description?: string
                group?: string
                version?: string
                classifier?: unknown
                filename?: string
                extension?: string
                hashes?: {
                  sha1?: string
                  sha256?: string
                  sha384?: string
                  sha512?: string
                  sha3_256?: string
                  sha3_384?: string
                  sha3_512?: string
                  blake2b_256?: string
                  blake2b_384?: string
                  blake2b_512?: string
                  blake3?: string
                  streebog_256?: string
                  streebog_512?: string
                  md5?: string
                }
                cpe?: string
                publisher?: string
                supplier?: { name?: string; urls?: string[]; contacts?: unknown[] }
                authors?: { name?: string; email?: string; phone?: string }[]
                purl?: string
                swid_tag_id?: string
                internal?: boolean
                copyright?: string
                license?: string
                license_expression?: string
                license_url?: string
                notes?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                project_uuid: string
                name: string
                description?: string
                group?: string
                version?: string
                classifier?: unknown
                filename?: string
                extension?: string
                hashes?: {
                  sha1?: string
                  sha256?: string
                  sha384?: string
                  sha512?: string
                  sha3_256?: string
                  sha3_384?: string
                  sha3_512?: string
                  blake2b_256?: string
                  blake2b_384?: string
                  blake2b_512?: string
                  blake3?: string
                  streebog_256?: string
                  streebog_512?: string
                  md5?: string
                }
                cpe?: string
                publisher?: string
                supplier?: { name?: string; urls?: string[]; contacts?: unknown[] }
                authors?: { name?: string; email?: string; phone?: string }[]
                purl?: string
                swid_tag_id?: string
                internal?: boolean
                copyright?: string
                license?: string
                license_expression?: string
                license_url?: string
                notes?: string
              }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: {
              json: {
                project_uuid: string
                name: string
                description?: string
                group?: string
                version?: string
                classifier?: unknown
                filename?: string
                extension?: string
                hashes?: {
                  sha1?: string
                  sha256?: string
                  sha384?: string
                  sha512?: string
                  sha3_256?: string
                  sha3_384?: string
                  sha3_512?: string
                  blake2b_256?: string
                  blake2b_384?: string
                  blake2b_512?: string
                  blake3?: string
                  streebog_256?: string
                  streebog_512?: string
                  md5?: string
                }
                cpe?: string
                publisher?: string
                supplier?: { name?: string; urls?: string[]; contacts?: unknown[] }
                authors?: { name?: string; email?: string; phone?: string }[]
                purl?: string
                swid_tag_id?: string
                internal?: boolean
                copyright?: string
                license?: string
                license_expression?: string
                license_url?: string
                notes?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $get:
        | {
            input: {
              query: {
                group_contains?: string
                name_contains?: string
                version_contains?: string
                purl_prefix?: string
                cpe?: string
                swid_tag_id_contains?: string
                hash_type?:
                  | 'MD5'
                  | 'SHA1'
                  | 'SHA_256'
                  | 'SHA_384'
                  | 'SHA_512'
                  | 'SHA3_256'
                  | 'SHA3_384'
                  | 'SHA3_512'
                  | 'BLAKE2B_256'
                  | 'BLAKE2B_384'
                  | 'BLAKE2B_512'
                  | 'BLAKE3'
                  | 'STREEBOG_256'
                  | 'STREEBOG_512'
                hash?: string
                package_artifact_published_since?: unknown
                package_artifact_published_before?: unknown
                project_state?: unknown
                project_latest_version?: string
                expand?: unknown
              }
            }
            output: {
              items: {
                name: string
                version?: string
                group?: string
                classifier?: string
                scope?: 'REQUIRED' | 'OPTIONAL' | 'EXCLUDED'
                hashes?: unknown
                cpe?: string
                purl?: string
                swid_tag_id?: string
                internal?: boolean
                copyright?: string
                license?: string
                license_expression?: string
                license_url?: string
                resolved_license?: {
                  name?: string
                  license_id?: string
                  uuid?: string
                  osi_approved?: boolean
                  fsf_libre?: boolean
                  custom_license?: boolean
                }
                last_inherited_risk_score?: number
                uuid: string
                project?: unknown
                metrics?: {
                  critical?: number
                  high?: number
                  medium?: number
                  low?: number
                  unassigned?: number
                  kev?: number
                  vulnerabilities?: number
                  suppressed?: number
                  inherited_risk_score?: number
                  findings_total?: number
                  findings_audited?: number
                  findings_unaudited?: number
                  policy_violations_fail?: number
                  policy_violations_warn?: number
                  policy_violations_info?: number
                  policy_violations_total?: number
                  policy_violations_audited?: number
                  policy_violations_unaudited?: number
                  policy_violations_security_total?: number
                  policy_violations_security_audited?: number
                  policy_violations_security_unaudited?: number
                  policy_violations_license_total?: number
                  policy_violations_license_audited?: number
                  policy_violations_license_unaudited?: number
                  policy_violations_operational_total?: number
                  policy_violations_operational_audited?: number
                  policy_violations_operational_unaudited?: number
                }
                package_metadata?: {
                  latest_version?: string | null
                  latest_version_published_at?: unknown | null
                  resolved_at: unknown
                }
                package_artifact_metadata?: {
                  hashes?: unknown
                  published_at?: unknown | null
                  resolved_from?: string | null
                  resolved_at?: unknown | null
                }
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                group_contains?: string
                name_contains?: string
                version_contains?: string
                purl_prefix?: string
                cpe?: string
                swid_tag_id_contains?: string
                hash_type?:
                  | 'MD5'
                  | 'SHA1'
                  | 'SHA_256'
                  | 'SHA_384'
                  | 'SHA_512'
                  | 'SHA3_256'
                  | 'SHA3_384'
                  | 'SHA3_512'
                  | 'BLAKE2B_256'
                  | 'BLAKE2B_384'
                  | 'BLAKE2B_512'
                  | 'BLAKE3'
                  | 'STREEBOG_256'
                  | 'STREEBOG_512'
                hash?: string
                package_artifact_published_since?: unknown
                package_artifact_published_before?: unknown
                project_state?: unknown
                project_latest_version?: string
                expand?: unknown
              }
            }
            output: unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                group_contains?: string
                name_contains?: string
                version_contains?: string
                purl_prefix?: string
                cpe?: string
                swid_tag_id_contains?: string
                hash_type?:
                  | 'MD5'
                  | 'SHA1'
                  | 'SHA_256'
                  | 'SHA_384'
                  | 'SHA_512'
                  | 'SHA3_256'
                  | 'SHA3_384'
                  | 'SHA3_512'
                  | 'BLAKE2B_256'
                  | 'BLAKE2B_384'
                  | 'BLAKE2B_512'
                  | 'BLAKE3'
                  | 'STREEBOG_256'
                  | 'STREEBOG_512'
                hash?: string
                package_artifact_published_since?: unknown
                package_artifact_published_before?: unknown
                project_state?: unknown
                project_latest_version?: string
                expand?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                group_contains?: string
                name_contains?: string
                version_contains?: string
                purl_prefix?: string
                cpe?: string
                swid_tag_id_contains?: string
                hash_type?:
                  | 'MD5'
                  | 'SHA1'
                  | 'SHA_256'
                  | 'SHA_384'
                  | 'SHA_512'
                  | 'SHA3_256'
                  | 'SHA3_384'
                  | 'SHA3_512'
                  | 'BLAKE2B_256'
                  | 'BLAKE2B_384'
                  | 'BLAKE2B_512'
                  | 'BLAKE3'
                  | 'STREEBOG_256'
                  | 'STREEBOG_512'
                hash?: string
                package_artifact_published_since?: unknown
                package_artifact_published_before?: unknown
                project_state?: unknown
                project_latest_version?: string
                expand?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                group_contains?: string
                name_contains?: string
                version_contains?: string
                purl_prefix?: string
                cpe?: string
                swid_tag_id_contains?: string
                hash_type?:
                  | 'MD5'
                  | 'SHA1'
                  | 'SHA_256'
                  | 'SHA_384'
                  | 'SHA_512'
                  | 'SHA3_256'
                  | 'SHA3_384'
                  | 'SHA3_512'
                  | 'BLAKE2B_256'
                  | 'BLAKE2B_384'
                  | 'BLAKE2B_512'
                  | 'BLAKE3'
                  | 'STREEBOG_256'
                  | 'STREEBOG_512'
                hash?: string
                package_artifact_published_since?: unknown
                package_artifact_published_before?: unknown
                project_state?: unknown
                project_latest_version?: string
                expand?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/extension-points': {
      $get:
        | { input: {}; output: { items: { name: string }[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/extension-points/:extension_point_name/extensions': {
      $get:
        | {
            input: { param: { extension_point_name: string } }
            output: {
              items: {
                name: string
                display_name: string
                configurable: boolean
                testable: boolean
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { extension_point_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { extension_point_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { extension_point_name: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { extension_point_name: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/extension-points/:extension_point_name/extensions/:extension_name/config': {
      $get:
        | {
            input: { param: { extension_point_name: string; extension_name: string } }
            output: { config: { [key: string]: unknown } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $put:
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config: { [key: string]: unknown } }
            }
            output: unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/extension-points/:extension_point_name/extensions/:extension_name/config-schema': {
      $get:
        | {
            input: { param: { extension_point_name: string; extension_name: string } }
            output: { $schema: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/extension-points/:extension_point_name/extensions/:extension_name/test': {
      $post:
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config?: { [key: string]: unknown } }
            }
            output: {
              checks: { name: string; status: 'PASSED' | 'FAILED' | 'SKIPPED'; message?: string }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config?: { [key: string]: unknown } }
            }
            output:
              | {
                  errors: {
                    instance_location: string
                    evaluation_path?: string
                    schema_location?: string
                    keyword?: string
                    message: string
                  }[]
                }
              | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config?: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config?: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config?: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { extension_point_name: string; extension_name: string } } & {
              json: { config?: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/kev-data-sources/:name/mirror-runs': {
      $post:
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 202 }
        | { input: { param: { name: string } }; output: unknown; outputFormat: 'json'; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { name: string } }; output: unknown; outputFormat: 'json'; status: 409 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/kev-data-sources/:name/mirror-runs/latest': {
      $get:
        | {
            input: { param: { name: string } }
            output: {
              status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED'
              started_at?: unknown
              completed_at?: unknown
              failure_reason?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/oauth/token': {
      $post:
        | {
            input: {
              form: {
                grant_type: string
                subject_token?: string
                subject_token_type?: string
                requested_token_type?: string
                workload_identity_provider?: unknown
                service_account?: unknown
              }
            }
            output: {
              access_token: string
              issued_token_type: string
              token_type: string
              expires_in: number
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              form: {
                grant_type: string
                subject_token?: string
                subject_token_type?: string
                requested_token_type?: string
                workload_identity_provider?: unknown
                service_account?: unknown
              }
            }
            output: { error: string; error_description?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              form: {
                grant_type: string
                subject_token?: string
                subject_token_type?: string
                requested_token_type?: string
                workload_identity_provider?: unknown
                service_account?: unknown
              }
            }
            output: {
              type: string
              status?: number
              title: string
              detail: string
              instance?: string
            }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: {
              form: {
                grant_type: string
                subject_token?: string
                subject_token_type?: string
                requested_token_type?: string
                workload_identity_provider?: unknown
                service_account?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/projects': {
      $get:
        | {
            input: {
              query: {
                name_contains?: string
                version_contains?: string
                tags_all?: unknown
                teams_any?: unknown
                parent_uuid?: string
                ancestor_uuid?: string
                only_root?: string
                state?: 'ACTIVE' | 'INACTIVE'
                is_latest?: string
                last_bom_import_since?: unknown
                last_bom_import_before?: unknown
                classifier?: unknown
                expand?: unknown
                sort_direction?: 'ASC' | 'DESC'
                sort_by?: string
              }
            }
            output: {
              items: {
                uuid: string
                name: string
                version?: string
                group?: string
                classifier?: unknown
                is_latest: boolean
                state?: unknown
                last_bom_import?: unknown
                last_bom_import_format?: string
                last_inherited_risk_score?: number
                tags?: string[]
                collection_logic?:
                  | 'AGGREGATE_DIRECT_CHILDREN'
                  | 'AGGREGATE_DIRECT_CHILDREN_WITH_TAG'
                  | 'AGGREGATE_LATEST_VERSION_CHILDREN'
                collection_tag?: string
                teams?: string[]
                parent?: { name?: string; version?: string; uuid?: string }
                has_children: boolean
                metrics?: {
                  components?: number
                  vulnerable_components?: number
                  critical?: number
                  high?: number
                  medium?: number
                  low?: number
                  unassigned?: number
                  kev?: number
                  vulnerabilities?: number
                  suppressed?: number
                  inherited_risk_score?: number
                  findings_total?: number
                  findings_audited?: number
                  findings_unaudited?: number
                  policy_violations_fail?: number
                  policy_violations_warn?: number
                  policy_violations_info?: number
                  policy_violations_total?: number
                  policy_violations_audited?: number
                  policy_violations_unaudited?: number
                  policy_violations_security_total?: number
                  policy_violations_security_audited?: number
                  policy_violations_security_unaudited?: number
                  policy_violations_license_total?: number
                  policy_violations_license_audited?: number
                  policy_violations_license_unaudited?: number
                  policy_violations_operational_total?: number
                  policy_violations_operational_audited?: number
                  policy_violations_operational_unaudited?: number
                }
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name_contains?: string
                version_contains?: string
                tags_all?: unknown
                teams_any?: unknown
                parent_uuid?: string
                ancestor_uuid?: string
                only_root?: string
                state?: 'ACTIVE' | 'INACTIVE'
                is_latest?: string
                last_bom_import_since?: unknown
                last_bom_import_before?: unknown
                classifier?: unknown
                expand?: unknown
                sort_direction?: 'ASC' | 'DESC'
                sort_by?: string
              }
            }
            output: { invalid_field: string; supported_fields?: string[] } | unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                name_contains?: string
                version_contains?: string
                tags_all?: unknown
                teams_any?: unknown
                parent_uuid?: string
                ancestor_uuid?: string
                only_root?: string
                state?: 'ACTIVE' | 'INACTIVE'
                is_latest?: string
                last_bom_import_since?: unknown
                last_bom_import_before?: unknown
                classifier?: unknown
                expand?: unknown
                sort_direction?: 'ASC' | 'DESC'
                sort_by?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                name_contains?: string
                version_contains?: string
                tags_all?: unknown
                teams_any?: unknown
                parent_uuid?: string
                ancestor_uuid?: string
                only_root?: string
                state?: 'ACTIVE' | 'INACTIVE'
                is_latest?: string
                last_bom_import_since?: unknown
                last_bom_import_before?: unknown
                classifier?: unknown
                expand?: unknown
                sort_direction?: 'ASC' | 'DESC'
                sort_by?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                name_contains?: string
                version_contains?: string
                tags_all?: unknown
                teams_any?: unknown
                parent_uuid?: string
                ancestor_uuid?: string
                only_root?: string
                state?: 'ACTIVE' | 'INACTIVE'
                is_latest?: string
                last_bom_import_since?: unknown
                last_bom_import_before?: unknown
                classifier?: unknown
                expand?: unknown
                sort_direction?: 'ASC' | 'DESC'
                sort_by?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/projects/:uuid/clone': {
      $post:
        | {
            input: { param: { uuid: string } } & {
              json: {
                version: string
                version_is_latest?: boolean
                includes?: (
                  | 'ACL'
                  | 'COMPONENTS'
                  | 'FINDINGS'
                  | 'FINDINGS_AUDIT_HISTORY'
                  | 'POLICY_VIOLATIONS'
                  | 'POLICY_VIOLATIONS_AUDIT_HISTORY'
                  | 'PROPERTIES'
                  | 'SERVICES'
                  | 'TAGS'
                )[]
              }
            }
            output: { uuid: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                version: string
                version_is_latest?: boolean
                includes?: (
                  | 'ACL'
                  | 'COMPONENTS'
                  | 'FINDINGS'
                  | 'FINDINGS_AUDIT_HISTORY'
                  | 'POLICY_VIOLATIONS'
                  | 'POLICY_VIOLATIONS_AUDIT_HISTORY'
                  | 'PROPERTIES'
                  | 'SERVICES'
                  | 'TAGS'
                )[]
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                version: string
                version_is_latest?: boolean
                includes?: (
                  | 'ACL'
                  | 'COMPONENTS'
                  | 'FINDINGS'
                  | 'FINDINGS_AUDIT_HISTORY'
                  | 'POLICY_VIOLATIONS'
                  | 'POLICY_VIOLATIONS_AUDIT_HISTORY'
                  | 'PROPERTIES'
                  | 'SERVICES'
                  | 'TAGS'
                )[]
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                version: string
                version_is_latest?: boolean
                includes?: (
                  | 'ACL'
                  | 'COMPONENTS'
                  | 'FINDINGS'
                  | 'FINDINGS_AUDIT_HISTORY'
                  | 'POLICY_VIOLATIONS'
                  | 'POLICY_VIOLATIONS_AUDIT_HISTORY'
                  | 'PROPERTIES'
                  | 'SERVICES'
                  | 'TAGS'
                )[]
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                version: string
                version_is_latest?: boolean
                includes?: (
                  | 'ACL'
                  | 'COMPONENTS'
                  | 'FINDINGS'
                  | 'FINDINGS_AUDIT_HISTORY'
                  | 'POLICY_VIOLATIONS'
                  | 'POLICY_VIOLATIONS_AUDIT_HISTORY'
                  | 'PROPERTIES'
                  | 'SERVICES'
                  | 'TAGS'
                )[]
              }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                version: string
                version_is_latest?: boolean
                includes?: (
                  | 'ACL'
                  | 'COMPONENTS'
                  | 'FINDINGS'
                  | 'FINDINGS_AUDIT_HISTORY'
                  | 'POLICY_VIOLATIONS'
                  | 'POLICY_VIOLATIONS_AUDIT_HISTORY'
                  | 'PROPERTIES'
                  | 'SERVICES'
                  | 'TAGS'
                )[]
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/projects/:uuid/components': {
      $get:
        | {
            input: { param: { uuid: string } } & {
              query: { only_outdated?: string; only_direct?: string; q?: string; expand?: unknown }
            }
            output: {
              items: {
                name: string
                version?: string
                group?: string
                classifier?: string
                hashes?: unknown
                cpe?: string
                purl?: string
                swid_tag_id?: string
                internal?: boolean
                copyright?: string
                license?: string
                license_expression?: string
                license_url?: string
                resolved_license?: unknown
                occurrence_count?: bigint
                scope?: unknown
                last_inherited_risk_score?: number
                uuid: string
                metrics?: unknown
                package_metadata?: unknown
                package_artifact_metadata?: unknown
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uuid: string } } & {
              query: { only_outdated?: string; only_direct?: string; q?: string; expand?: unknown }
            }
            output: unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uuid: string } } & {
              query: { only_outdated?: string; only_direct?: string; q?: string; expand?: unknown }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uuid: string } } & {
              query: { only_outdated?: string; only_direct?: string; q?: string; expand?: unknown }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uuid: string } } & {
              query: { only_outdated?: string; only_direct?: string; q?: string; expand?: unknown }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { uuid: string } } & {
              query: { only_outdated?: string; only_direct?: string; q?: string; expand?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/projects/:uuid/dependency-graph': {
      $get:
        | {
            input: { param: { uuid: string } }
            output: {
              nodes: {
                uuid: string
                type: 'PROJECT' | 'COMPONENT' | 'SERVICE'
                group?: string
                name: string
                version?: string
                direct_dependencies: string[]
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/secrets': {
      $get:
        | {
            input: { query: { q?: string; page_token?: string; limit?: unknown } }
            output: {
              next_page_token?: string
              total: { count: bigint; type: 'AT_LEAST' | 'EXACT' }
            } & { items: unknown[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { q?: string; page_token?: string; limit?: unknown } }
            output: unknown
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { q?: string; page_token?: string; limit?: unknown } }
            output: unknown
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { q?: string; page_token?: string; limit?: unknown } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: { name: unknown; description?: string; value: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { json: { name: unknown; description?: string; value: string } }
            output: { errors: { path?: string; value?: string; message: string }[] } | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { name: unknown; description?: string; value: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { name: unknown; description?: string; value: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { name: unknown; description?: string; value: string } }
            output: unknown
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: { name: unknown; description?: string; value: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/secrets/:name': {
      $get:
        | {
            input: { param: { name: string } }
            output: {
              name: unknown
              description?: string
              created_at?: unknown
              updated_at?: unknown
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: unknown; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 200 }
      $patch:
        | {
            input: { param: { name: unknown } } & { json: { description?: string; value?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: unknown } } & { json: { description?: string; value?: string } }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { param: { name: unknown } } & { json: { description?: string; value?: string } }
            output: unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: unknown } } & { json: { description?: string; value?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { name: unknown } } & { json: { description?: string; value?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { name: unknown } } & { json: { description?: string; value?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { name: unknown } } & { json: { description?: string; value?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { name: unknown } }
            output: unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/service-accounts': {
      $get:
        | {
            input: { query: { q?: string } }
            output: { items: unknown[] }
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { q?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { q?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { q?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { q?: string } }; output: {}; outputFormat: string; status: 200 }
      $post:
        | {
            input: { json: { name: unknown; email?: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { json: { name: unknown; email?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: { name: unknown; email?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: { name: unknown; email?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: { name: unknown; email?: string } }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { json: { name: unknown; email?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/service-accounts/:name': {
      $get:
        | {
            input: { param: { name: string } }
            output: { name: unknown; username: string; email?: string; suspended: boolean } & {
              teams: { uuid: string; name: string }[]
              permissions: string[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 200 }
      $patch:
        | {
            input: { param: { name: unknown } } & { json: { email?: string; suspended?: boolean } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: unknown } } & { json: { email?: string; suspended?: boolean } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { name: unknown } } & { json: { email?: string; suspended?: boolean } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { name: unknown } } & { json: { email?: string; suspended?: boolean } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { name: unknown } } & { json: { email?: string; suspended?: boolean } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { name: unknown } } & { json: { email?: string; suspended?: boolean } }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/service-accounts/:name/api-keys': {
      $get:
        | {
            input: { param: { name: unknown } }
            output: {
              items: {
                public_id: string
                comment?: string
                created_at?: unknown
                last_used_at?: unknown
                expires_at?: unknown
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 200 }
      $post:
        | {
            input: { param: { name: unknown } } & {
              json: { comment?: string; expires_in_days?: number }
            }
            output: { public_id: string; key: string; expires_at: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { name: unknown } } & {
              json: { comment?: string; expires_in_days?: number }
            }
            output: unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: unknown } } & {
              json: { comment?: string; expires_in_days?: number }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { name: unknown } } & {
              json: { comment?: string; expires_in_days?: number }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { name: unknown } } & {
              json: { comment?: string; expires_in_days?: number }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { name: unknown } } & {
              json: { comment?: string; expires_in_days?: number }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { name: unknown } } & {
              json: { comment?: string; expires_in_days?: number }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/service-accounts/:name/api-keys/:public_id': {
      $delete:
        | {
            input: { param: { name: unknown; public_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: unknown; public_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { name: unknown; public_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { name: unknown; public_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { name: unknown; public_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/service-accounts/:name/workload-identity-bindings': {
      $get:
        | {
            input: { param: { name: unknown } }
            output: {
              items: {
                uuid: string
                provider_name: string
                subject: string
                condition?: string
                created_at: unknown
                last_used_at?: unknown
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 200 }
      $post:
        | {
            input: { param: { name: unknown } } & {
              json: { provider_name: string; subject: string; condition?: string }
            }
            output: { uuid: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { name: unknown } } & {
              json: { provider_name: string; subject: string; condition?: string }
            }
            output: unknown | unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: unknown } } & {
              json: { provider_name: string; subject: string; condition?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { name: unknown } } & {
              json: { provider_name: string; subject: string; condition?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { name: unknown } } & {
              json: { provider_name: string; subject: string; condition?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { name: unknown } } & {
              json: { provider_name: string; subject: string; condition?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/service-accounts/:name/workload-identity-bindings/:binding_id': {
      $delete:
        | {
            input: { param: { name: unknown; binding_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: unknown; binding_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { name: unknown; binding_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { name: unknown; binding_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { name: unknown; binding_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/workload-identity-providers': {
      $get:
        | {
            input: { query: { q?: string } }
            output: { items: unknown[] }
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { q?: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { q?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { q?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { q?: string } }; output: {}; outputFormat: string; status: 200 }
      $post:
        | {
            input: {
              json: {
                name: unknown
                type: 'OIDC' | 'SPIFFE'
                issuer: string
                audience: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: {
              json: {
                name: unknown
                type: 'OIDC' | 'SPIFFE'
                issuer: string
                audience: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: unknown
                type: 'OIDC' | 'SPIFFE'
                issuer: string
                audience: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                name: unknown
                type: 'OIDC' | 'SPIFFE'
                issuer: string
                audience: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                name: unknown
                type: 'OIDC' | 'SPIFFE'
                issuer: string
                audience: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: {
              json: {
                name: unknown
                type: 'OIDC' | 'SPIFFE'
                issuer: string
                audience: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/workload-identity-providers/:name': {
      $get:
        | {
            input: { param: { name: string } }
            output: {
              name: unknown
              type: unknown
              issuer: string
              audience: string
              jwks_url?: string
              jwks_key_ids?: string[]
              session_lifetime_seconds: number
              created_at: unknown
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 200 }
      $patch:
        | {
            input: { param: { name: unknown } } & {
              json: {
                issuer?: string
                audience?: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: unknown } } & {
              json: {
                issuer?: string
                audience?: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: unknown } } & {
              json: {
                issuer?: string
                audience?: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { name: unknown } } & {
              json: {
                issuer?: string
                audience?: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { name: unknown } } & {
              json: {
                issuer?: string
                audience?: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { name: unknown } } & {
              json: {
                issuer?: string
                audience?: string
                jwks_url?: string
                jwks?: { [key: string]: unknown }
                session_lifetime_seconds?: number
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { name: unknown } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/vuln-policies': {
      $get:
        | {
            input: { query: { name?: string } }
            output: {
              items: {
                uuid: string
                name: string
                description?: string
                author?: string
                priority: number
                operation_mode: unknown
                source: unknown
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name?: string } }
            output: unknown
            outputFormat: 'json'
            status: 400
          }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { name?: string } }; output: {}; outputFormat: string; status: 200 }
      $post:
        | {
            input: {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: {
                  state:
                    | 'EXPLOITABLE'
                    | 'IN_TRIAGE'
                    | 'FALSE_POSITIVE'
                    | 'NOT_AFFECTED'
                    | 'RESOLVED'
                  justification?:
                    | 'CODE_NOT_PRESENT'
                    | 'CODE_NOT_REACHABLE'
                    | 'REQUIRES_CONFIGURATION'
                    | 'REQUIRES_DEPENDENCY'
                    | 'REQUIRES_ENVIRONMENT'
                    | 'PROTECTED_BY_COMPILER'
                    | 'PROTECTED_AT_RUNTIME'
                    | 'PROTECTED_AT_PERIMETER'
                    | 'PROTECTED_BY_MITIGATING_CONTROL'
                  vendor_response?:
                    | 'CAN_NOT_FIX'
                    | 'WILL_NOT_FIX'
                    | 'UPDATE'
                    | 'ROLLBACK'
                    | 'WORKAROUND_AVAILABLE'
                  details?: string
                  suppress?: boolean
                }
                ratings?: {
                  method: 'CVSSV2' | 'CVSSV3' | 'CVSSV4' | 'OWASP'
                  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO'
                  vector?: string
                  score?: number
                }[]
                operation_mode?: 'DISABLED' | 'APPLY' | 'LOG'
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output: { uuid: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: {
                  state:
                    | 'EXPLOITABLE'
                    | 'IN_TRIAGE'
                    | 'FALSE_POSITIVE'
                    | 'NOT_AFFECTED'
                    | 'RESOLVED'
                  justification?:
                    | 'CODE_NOT_PRESENT'
                    | 'CODE_NOT_REACHABLE'
                    | 'REQUIRES_CONFIGURATION'
                    | 'REQUIRES_DEPENDENCY'
                    | 'REQUIRES_ENVIRONMENT'
                    | 'PROTECTED_BY_COMPILER'
                    | 'PROTECTED_AT_RUNTIME'
                    | 'PROTECTED_AT_PERIMETER'
                    | 'PROTECTED_BY_MITIGATING_CONTROL'
                  vendor_response?:
                    | 'CAN_NOT_FIX'
                    | 'WILL_NOT_FIX'
                    | 'UPDATE'
                    | 'ROLLBACK'
                    | 'WORKAROUND_AVAILABLE'
                  details?: string
                  suppress?: boolean
                }
                ratings?: {
                  method: 'CVSSV2' | 'CVSSV3' | 'CVSSV4' | 'OWASP'
                  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO'
                  vector?: string
                  score?: number
                }[]
                operation_mode?: 'DISABLED' | 'APPLY' | 'LOG'
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output:
              | { errors: { line: number; column: number; message: string }[] }
              | unknown
              | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: {
                  state:
                    | 'EXPLOITABLE'
                    | 'IN_TRIAGE'
                    | 'FALSE_POSITIVE'
                    | 'NOT_AFFECTED'
                    | 'RESOLVED'
                  justification?:
                    | 'CODE_NOT_PRESENT'
                    | 'CODE_NOT_REACHABLE'
                    | 'REQUIRES_CONFIGURATION'
                    | 'REQUIRES_DEPENDENCY'
                    | 'REQUIRES_ENVIRONMENT'
                    | 'PROTECTED_BY_COMPILER'
                    | 'PROTECTED_AT_RUNTIME'
                    | 'PROTECTED_AT_PERIMETER'
                    | 'PROTECTED_BY_MITIGATING_CONTROL'
                  vendor_response?:
                    | 'CAN_NOT_FIX'
                    | 'WILL_NOT_FIX'
                    | 'UPDATE'
                    | 'ROLLBACK'
                    | 'WORKAROUND_AVAILABLE'
                  details?: string
                  suppress?: boolean
                }
                ratings?: {
                  method: 'CVSSV2' | 'CVSSV3' | 'CVSSV4' | 'OWASP'
                  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO'
                  vector?: string
                  score?: number
                }[]
                operation_mode?: 'DISABLED' | 'APPLY' | 'LOG'
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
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
                description?: string
                author?: string
                condition: string
                analysis: {
                  state:
                    | 'EXPLOITABLE'
                    | 'IN_TRIAGE'
                    | 'FALSE_POSITIVE'
                    | 'NOT_AFFECTED'
                    | 'RESOLVED'
                  justification?:
                    | 'CODE_NOT_PRESENT'
                    | 'CODE_NOT_REACHABLE'
                    | 'REQUIRES_CONFIGURATION'
                    | 'REQUIRES_DEPENDENCY'
                    | 'REQUIRES_ENVIRONMENT'
                    | 'PROTECTED_BY_COMPILER'
                    | 'PROTECTED_AT_RUNTIME'
                    | 'PROTECTED_AT_PERIMETER'
                    | 'PROTECTED_BY_MITIGATING_CONTROL'
                  vendor_response?:
                    | 'CAN_NOT_FIX'
                    | 'WILL_NOT_FIX'
                    | 'UPDATE'
                    | 'ROLLBACK'
                    | 'WORKAROUND_AVAILABLE'
                  details?: string
                  suppress?: boolean
                }
                ratings?: {
                  method: 'CVSSV2' | 'CVSSV3' | 'CVSSV4' | 'OWASP'
                  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO'
                  vector?: string
                  score?: number
                }[]
                operation_mode?: 'DISABLED' | 'APPLY' | 'LOG'
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: {
                  state:
                    | 'EXPLOITABLE'
                    | 'IN_TRIAGE'
                    | 'FALSE_POSITIVE'
                    | 'NOT_AFFECTED'
                    | 'RESOLVED'
                  justification?:
                    | 'CODE_NOT_PRESENT'
                    | 'CODE_NOT_REACHABLE'
                    | 'REQUIRES_CONFIGURATION'
                    | 'REQUIRES_DEPENDENCY'
                    | 'REQUIRES_ENVIRONMENT'
                    | 'PROTECTED_BY_COMPILER'
                    | 'PROTECTED_AT_RUNTIME'
                    | 'PROTECTED_AT_PERIMETER'
                    | 'PROTECTED_BY_MITIGATING_CONTROL'
                  vendor_response?:
                    | 'CAN_NOT_FIX'
                    | 'WILL_NOT_FIX'
                    | 'UPDATE'
                    | 'ROLLBACK'
                    | 'WORKAROUND_AVAILABLE'
                  details?: string
                  suppress?: boolean
                }
                ratings?: {
                  method: 'CVSSV2' | 'CVSSV3' | 'CVSSV4' | 'OWASP'
                  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO'
                  vector?: string
                  score?: number
                }[]
                operation_mode?: 'DISABLED' | 'APPLY' | 'LOG'
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: {
                  state:
                    | 'EXPLOITABLE'
                    | 'IN_TRIAGE'
                    | 'FALSE_POSITIVE'
                    | 'NOT_AFFECTED'
                    | 'RESOLVED'
                  justification?:
                    | 'CODE_NOT_PRESENT'
                    | 'CODE_NOT_REACHABLE'
                    | 'REQUIRES_CONFIGURATION'
                    | 'REQUIRES_DEPENDENCY'
                    | 'REQUIRES_ENVIRONMENT'
                    | 'PROTECTED_BY_COMPILER'
                    | 'PROTECTED_AT_RUNTIME'
                    | 'PROTECTED_AT_PERIMETER'
                    | 'PROTECTED_BY_MITIGATING_CONTROL'
                  vendor_response?:
                    | 'CAN_NOT_FIX'
                    | 'WILL_NOT_FIX'
                    | 'UPDATE'
                    | 'ROLLBACK'
                    | 'WORKAROUND_AVAILABLE'
                  details?: string
                  suppress?: boolean
                }
                ratings?: {
                  method: 'CVSSV2' | 'CVSSV3' | 'CVSSV4' | 'OWASP'
                  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO'
                  vector?: string
                  score?: number
                }[]
                operation_mode?: 'DISABLED' | 'APPLY' | 'LOG'
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/vuln-policies/:uuid': {
      $get:
        | {
            input: { param: { uuid: string } }
            output: {
              uuid: string
              name: string
              description?: string
              author?: string
              condition: string
              analysis: unknown
              ratings?: unknown[]
              operation_mode: unknown
              priority: number
              source: 'USER' | 'BUNDLE'
              valid_from?: unknown
              valid_until?: unknown
              created?: unknown
              updated?: unknown
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 200 }
      $put:
        | {
            input: { param: { uuid: string } } & {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: unknown
                ratings?: unknown[]
                operation_mode?: unknown
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: unknown
                ratings?: unknown[]
                operation_mode?: unknown
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output: unknown | unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: unknown
                ratings?: unknown[]
                operation_mode?: unknown
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: unknown
                ratings?: unknown[]
                operation_mode?: unknown
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: unknown
                ratings?: unknown[]
                operation_mode?: unknown
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: unknown
                ratings?: unknown[]
                operation_mode?: unknown
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                name: string
                description?: string
                author?: string
                condition: string
                analysis: unknown
                ratings?: unknown[]
                operation_mode?: unknown
                priority?: number
                valid_from?: unknown
                valid_until?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $delete:
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/vuln-policy-bundles': {
      $get:
        | {
            input: {}
            output: {
              items: {
                uuid: string
                url: string
                hash?: string
                last_successful_sync?: unknown
                created?: unknown
                updated?: unknown
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/vuln-policy-bundles/:uuid': {
      $delete:
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/vuln-policy-bundles/:uuid/sync-runs': {
      $post:
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 202 }
        | { input: { param: { uuid: string } }; output: unknown; outputFormat: 'json'; status: 400 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { uuid: string } }; output: unknown; outputFormat: 'json'; status: 409 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/vuln-policy-bundles/:uuid/sync-runs/latest': {
      $get:
        | {
            input: { param: { uuid: string } }
            output: {
              status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED'
              started_at?: unknown
              completed_at?: unknown
              failure_reason?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/vuln-data-sources/:name/mirror-runs': {
      $post:
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 202 }
        | { input: { param: { name: string } }; output: unknown; outputFormat: 'json'; status: 400 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { name: string } }; output: unknown; outputFormat: 'json'; status: 409 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/vuln-data-sources/:name/mirror-runs/latest': {
      $get:
        | {
            input: { param: { name: string } }
            output: {
              status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED'
              started_at?: unknown
              completed_at?: unknown
              failure_reason?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/vulns/:source/:vuln_id/kev-assertions': {
      $get:
        | {
            input: { param: { source: string; vuln_id: string } }
            output: {
              items: {
                asserter: string
                asserter_display_name: string
                vuln_source: string
                vuln_id: string
                published_at?: unknown
                required_action?: string
                known_ransomware?: boolean
                description?: string
                created_at: unknown
                updated_at: unknown
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { source: string; vuln_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { source: string; vuln_id: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { source: string; vuln_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { source: string; vuln_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/internal/system-capabilities': {
      $get:
        | {
            input: {}
            output: { capabilities: { [key: string]: { [key: string]: unknown } } }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/internal/system-capabilities/public': {
      $get:
        | { input: {}; output: unknown; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/internal/task-queues/:type': {
      $get:
        | {
            input: { param: { type: 'ACTIVITY' | 'WORKFLOW' } }
            output: {
              items: {
                name: string
                status: unknown
                capacity: number
                depth: number
                created_at: unknown
                updated_at?: unknown
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: 'ACTIVITY' | 'WORKFLOW' } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { type: 'ACTIVITY' | 'WORKFLOW' } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { type: 'ACTIVITY' | 'WORKFLOW' } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { type: 'ACTIVITY' | 'WORKFLOW' } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/internal/task-queues/:type/:name': {
      $patch:
        | {
            input: { param: { type: unknown; name: string } } & {
              json: { status?: 'ACTIVE' | 'PAUSED'; capacity?: number }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { type: unknown; name: string } } & {
              json: { status?: 'ACTIVE' | 'PAUSED'; capacity?: number }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { type: unknown; name: string } } & {
              json: { status?: 'ACTIVE' | 'PAUSED'; capacity?: number }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { type: unknown; name: string } } & {
              json: { status?: 'ACTIVE' | 'PAUSED'; capacity?: number }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { type: unknown; name: string } } & {
              json: { status?: 'ACTIVE' | 'PAUSED'; capacity?: number }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/internal/workflow-instances/:id': {
      $get:
        | { input: { param: { id: string } }; output: unknown; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/internal/workflow-runs': {
      $get:
        | {
            input: {
              query: {
                workflow_name?: string
                workflow_version?: unknown
                workflow_instance_id?: string
                status?: 'CREATED' | 'RUNNING' | 'SUSPENDED' | 'FAILED' | 'COMPLETED' | 'CANCELLED'
                label?: unknown
                created_since?: unknown
                created_before?: unknown
                completed_since?: unknown
                completed_before?: unknown
              }
            }
            output: { items: unknown[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                workflow_name?: string
                workflow_version?: unknown
                workflow_instance_id?: string
                status?: 'CREATED' | 'RUNNING' | 'SUSPENDED' | 'FAILED' | 'COMPLETED' | 'CANCELLED'
                label?: unknown
                created_since?: unknown
                created_before?: unknown
                completed_since?: unknown
                completed_before?: unknown
              }
            }
            output: unknown | unknown | unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                workflow_name?: string
                workflow_version?: unknown
                workflow_instance_id?: string
                status?: 'CREATED' | 'RUNNING' | 'SUSPENDED' | 'FAILED' | 'COMPLETED' | 'CANCELLED'
                label?: unknown
                created_since?: unknown
                created_before?: unknown
                completed_since?: unknown
                completed_before?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                workflow_name?: string
                workflow_version?: unknown
                workflow_instance_id?: string
                status?: 'CREATED' | 'RUNNING' | 'SUSPENDED' | 'FAILED' | 'COMPLETED' | 'CANCELLED'
                label?: unknown
                created_since?: unknown
                created_before?: unknown
                completed_since?: unknown
                completed_before?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                workflow_name?: string
                workflow_version?: unknown
                workflow_instance_id?: string
                status?: 'CREATED' | 'RUNNING' | 'SUSPENDED' | 'FAILED' | 'COMPLETED' | 'CANCELLED'
                label?: unknown
                created_since?: unknown
                created_before?: unknown
                completed_since?: unknown
                completed_before?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/internal/workflow-runs/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: {
              id: string
              parent_id?: string
              workflow_name: string
              workflow_version: number
              workflow_instance_id?: string
              task_queue_name: string
              status: unknown
              priority: number
              concurrency_key?: string
              labels?: { [key: string]: string }
              created_at: unknown
              updated_at?: unknown
              started_at?: unknown
              completed_at?: unknown
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/internal/workflow-runs/:id/events': {
      $get:
        | {
            input: { param: { id: string } } & { query: { from_sequence_number?: unknown } }
            output: { items: { sequence_number: number; event: { [key: string]: unknown } }[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { from_sequence_number?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { from_sequence_number?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { from_sequence_number?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { from_sequence_number?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  },
  '/'
>
export default routes
