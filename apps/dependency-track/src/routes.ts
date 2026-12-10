import { createRoute, z } from '@hono/zod-openapi'

const ApiKeyAuthSecurityScheme = {
  name: 'X-Api-Key',
  description: 'Authentication via API key.',
  type: 'apiKey',
  in: 'header',
}

const BearerAuthSecurityScheme = {
  description:
    'Authentication via opaque server-issued session token.\nTokens are obtained from `POST /api/v1/user/login`,\n`POST /api/v1/user/oidc/login`, or `POST /api/v2/oauth/token`.',
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Opaque',
}

export const getComponentsRoute = createRoute({
  method: 'get',
  path: '/components',
  tags: ['Components'],
  summary: 'List all components',
  description:
    'Retrieves a list of all components matching the provided filter criteria.\n\nText filters are case-insensitive.\n\n### Sortable fields\n\nSorting is supported for the following fields:\n\n* `name`\n* `group`\n* `last_inherited_risk_score`\n\n### Expandable fields\n\nThe following fields can be included via `expand`:\n\n* `metrics`\n* `package_metadata`\n* `package_artifact_metadata`\n\nRequires permission `VIEW_PORTFOLIO`',
  operationId: 'listComponents',
  request: {
    query: z.object({
      group_contains: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'group_contains',
            in: 'query',
            description: 'Filter by group (substring match)',
            schema: { type: 'string' },
            required: false,
          },
        }),
      name_contains: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'name_contains',
            in: 'query',
            description: 'Filter by name (substring match)',
            schema: { type: 'string' },
            required: false,
          },
        }),
      version_contains: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'version_contains',
            in: 'query',
            description: 'Filter by version (substring match)',
            schema: { type: 'string' },
            required: false,
          },
        }),
      purl_prefix: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'purl_prefix',
            in: 'query',
            description:
              'Filter by PURL (prefix match).\n\nMust be a valid PURL, with at least `pkg:<ecosystem>/<name>` populated.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      cpe: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'cpe',
            in: 'query',
            description: 'Filter by CPE (exact match).\n\nMust be a valid CPE.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      swid_tag_id_contains: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'swid_tag_id_contains',
            in: 'query',
            description: 'Filter by SWID Tag ID (substring match)',
            schema: { type: 'string' },
            required: false,
          },
        }),
      hash_type: z
        .enum([
          'MD5',
          'SHA1',
          'SHA_256',
          'SHA_384',
          'SHA_512',
          'SHA3_256',
          'SHA3_384',
          'SHA3_512',
          'BLAKE2B_256',
          'BLAKE2B_384',
          'BLAKE2B_512',
          'BLAKE3',
          'STREEBOG_256',
          'STREEBOG_512',
        ])
        .exactOptional()
        .openapi({
          param: {
            name: 'hash_type',
            in: 'query',
            description: 'The hash type to filter by',
            schema: {
              type: 'string',
              enum: [
                'MD5',
                'SHA1',
                'SHA_256',
                'SHA_384',
                'SHA_512',
                'SHA3_256',
                'SHA3_384',
                'SHA3_512',
                'BLAKE2B_256',
                'BLAKE2B_384',
                'BLAKE2B_512',
                'BLAKE3',
                'STREEBOG_256',
                'STREEBOG_512',
              ],
            },
            required: false,
          },
        }),
      hash: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'hash',
            in: 'query',
            description: 'Filter by hash value (exact match).\n\nRequires `hash_type` to be set.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      package_artifact_published_since: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'package_artifact_published_since',
            in: 'query',
            description:
              'Filter by package artifact publish date (inclusive lower bound).\n\nNote that components without resolved package artifact metadata,\nor whose upstream repository did not report a publication date,\nare excluded whenever `package_artifact_published_since` or\n`package_artifact_published_before` is set.',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
              example: 1752209050377,
            },
            required: false,
          },
          description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
          example: 1752209050377,
        }),
      package_artifact_published_before: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'package_artifact_published_before',
            in: 'query',
            description: 'Filter by package artifact publish date (exclusive upper bound).',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
              example: 1752209050377,
            },
            required: false,
          },
          description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
          example: 1752209050377,
        }),
      project_state: z
        .enum(['ACTIVE', 'INACTIVE'])
        .exactOptional()
        .openapi({
          param: {
            name: 'project_state',
            in: 'query',
            description:
              'Filter by the state of the project that the component belongs to.\n\nOmit to include components from projects in any state.',
            schema: { type: 'string', enum: ['ACTIVE', 'INACTIVE'] },
            required: false,
          },
        }),
      project_latest_version: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            name: 'project_latest_version',
            in: 'query',
            description:
              'Filter by whether the project the component belongs to is flagged as the latest version.\n\nWhen `true`, only components from latest-version projects are returned.\nWhen `false`, only components from non-latest projects are returned.\nOmit to include components regardless of the flag.',
            schema: { type: 'boolean' },
            required: false,
          },
        }),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'expand',
            in: 'query',
            description:
              'Optional fields to include in each component response item. Unknown values are silently ignored.',
            schema: { type: 'array', items: { type: 'string' } },
            style: 'form',
            explode: true,
            required: false,
          },
        }),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      sort_direction: z
        .enum(['ASC', 'DESC'])
        .exactOptional()
        .openapi({
          param: {
            name: 'sort_direction',
            description: 'Direction to sort in.',
            in: 'query',
            schema: { type: 'string', enum: ['ASC', 'DESC'] },
            required: false,
          },
        }),
      sort_by: z
        .string()
        .min(1)
        .max(255)
        .exactOptional()
        .openapi({
          param: {
            name: 'sort_by',
            description:
              'Field to sort by. Refer to the operation description for information about which fields are sortable.',
            in: 'query',
            schema: { type: 'string', minLength: 1, maxLength: 255 },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A list of components matching the provided filters',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        name: z.string().max(255),
                        version: z.string().max(255).exactOptional(),
                        group: z.string().max(255).exactOptional(),
                        classifier: z.string().max(255).exactOptional(),
                        scope: z.enum(['REQUIRED', 'OPTIONAL', 'EXCLUDED']).exactOptional(),
                        hashes: z
                          .object({
                            sha1: z.string().max(40).exactOptional(),
                            sha256: z.string().max(64).exactOptional(),
                            sha384: z.string().max(96).exactOptional(),
                            sha512: z.string().max(128).exactOptional(),
                            sha3_256: z.string().max(64).exactOptional(),
                            sha3_384: z.string().max(96).exactOptional(),
                            sha3_512: z.string().max(128).exactOptional(),
                            blake2b_256: z.string().max(64).exactOptional(),
                            blake2b_384: z.string().max(96).exactOptional(),
                            blake2b_512: z.string().max(128).exactOptional(),
                            blake3: z.string().max(255).exactOptional(),
                            streebog_256: z.string().max(64).exactOptional(),
                            streebog_512: z.string().max(128).exactOptional(),
                            md5: z.string().max(32).exactOptional(),
                          })
                          .exactOptional()
                          .openapi({ required: [] }),
                        cpe: z.string().max(255).exactOptional(),
                        purl: z.string().max(1024).exactOptional(),
                        swid_tag_id: z.string().max(255).exactOptional(),
                        internal: z.boolean().exactOptional(),
                        copyright: z.string().max(255).exactOptional(),
                        license: z.string().max(255).exactOptional(),
                        license_expression: z.string().max(255).exactOptional(),
                        license_url: z.string().max(255).exactOptional(),
                        resolved_license: z
                          .object({
                            name: z.string().max(255).exactOptional(),
                            license_id: z.string().max(255).exactOptional(),
                            uuid: z.uuid().exactOptional(),
                            osi_approved: z.boolean().exactOptional(),
                            fsf_libre: z.boolean().exactOptional(),
                            custom_license: z.boolean().exactOptional(),
                          })
                          .exactOptional()
                          .openapi({ required: [] }),
                        last_inherited_risk_score: z.float64().exactOptional(),
                        uuid: z.uuid(),
                        project: z
                          .object({
                            name: z.string().max(255).exactOptional(),
                            version: z.string().max(255).exactOptional(),
                            uuid: z.uuid().exactOptional(),
                          })
                          .exactOptional()
                          .openapi({ required: [] }),
                        metrics: z
                          .object({
                            critical: z.int32().exactOptional(),
                            high: z.int32().exactOptional(),
                            medium: z.int32().exactOptional(),
                            low: z.int32().exactOptional(),
                            unassigned: z.int32().exactOptional(),
                            kev: z.int32().exactOptional(),
                            vulnerabilities: z.int32().exactOptional(),
                            suppressed: z.int32().exactOptional(),
                            inherited_risk_score: z.float64().exactOptional(),
                            findings_total: z.int32().exactOptional(),
                            findings_audited: z.int32().exactOptional(),
                            findings_unaudited: z.int32().exactOptional(),
                            policy_violations_fail: z.int32().exactOptional(),
                            policy_violations_warn: z.int32().exactOptional(),
                            policy_violations_info: z.int32().exactOptional(),
                            policy_violations_total: z.int32().exactOptional(),
                            policy_violations_audited: z.int32().exactOptional(),
                            policy_violations_unaudited: z.int32().exactOptional(),
                            policy_violations_security_total: z.int32().exactOptional(),
                            policy_violations_security_audited: z.int32().exactOptional(),
                            policy_violations_security_unaudited: z.int32().exactOptional(),
                            policy_violations_license_total: z.int32().exactOptional(),
                            policy_violations_license_audited: z.int32().exactOptional(),
                            policy_violations_license_unaudited: z.int32().exactOptional(),
                            policy_violations_operational_total: z.int32().exactOptional(),
                            policy_violations_operational_audited: z.int32().exactOptional(),
                            policy_violations_operational_unaudited: z.int32().exactOptional(),
                          })
                          .exactOptional()
                          .openapi({ required: [] }),
                        package_metadata: z
                          .object({
                            latest_version: z
                              .string()
                              .nullable()
                              .exactOptional()
                              .openapi({
                                description:
                                  'Latest known version in the configured registries. Null when the resolver ran but returned no version.\n',
                              }),
                            latest_version_published_at: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'number' && Number.isSafeInteger(val)
                                    ? BigInt(val)
                                    : typeof val === 'string' && /^-?\d+$/.test(val)
                                      ? BigInt(val)
                                      : val,
                                z.int64(),
                              )
                              .openapi({
                                type: 'integer',
                                format: 'int64',
                                description:
                                  'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                                example: 1752209050377,
                              })
                              .nullable()
                              .exactOptional()
                              .openapi({
                                description:
                                  'When the latest version was published. May be null even when latest_version is non-null, as some registries do not report publication dates.\n',
                              }),
                            resolved_at: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'number' && Number.isSafeInteger(val)
                                    ? BigInt(val)
                                    : typeof val === 'string' && /^-?\d+$/.test(val)
                                      ? BigInt(val)
                                      : val,
                                z.int64(),
                              )
                              .openapi({
                                type: 'integer',
                                format: 'int64',
                                description:
                                  'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                                example: 1752209050377,
                              })
                              .openapi({
                                description:
                                  'When package metadata was last resolved from the upstream repository.',
                              }),
                          })
                          .exactOptional()
                          .openapi({
                            description:
                              'Latest version information from configured package registries. Only present when the component has a PURL with a type supported by at least one configured repository, and metadata has been successfully resolved from an upstream repository. Metadata resolution is asynchronous and runs in the background after a component is created or updated. This field may be absent for recently created components until resolution completes.\n',
                            required: ['resolved_at'],
                          }),
                        package_artifact_metadata: z
                          .object({
                            hashes: z
                              .object({
                                sha1: z.string().max(40).exactOptional(),
                                sha256: z.string().max(64).exactOptional(),
                                sha384: z.string().max(96).exactOptional(),
                                sha512: z.string().max(128).exactOptional(),
                                sha3_256: z.string().max(64).exactOptional(),
                                sha3_384: z.string().max(96).exactOptional(),
                                sha3_512: z.string().max(128).exactOptional(),
                                blake2b_256: z.string().max(64).exactOptional(),
                                blake2b_384: z.string().max(96).exactOptional(),
                                blake2b_512: z.string().max(128).exactOptional(),
                                blake3: z.string().max(255).exactOptional(),
                                streebog_256: z.string().max(64).exactOptional(),
                                streebog_512: z.string().max(128).exactOptional(),
                                md5: z.string().max(32).exactOptional(),
                              })
                              .exactOptional()
                              .openapi({ required: [] }),
                            published_at: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'number' && Number.isSafeInteger(val)
                                    ? BigInt(val)
                                    : typeof val === 'string' && /^-?\d+$/.test(val)
                                      ? BigInt(val)
                                      : val,
                                z.int64(),
                              )
                              .openapi({
                                type: 'integer',
                                format: 'int64',
                                description:
                                  'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                                example: 1752209050377,
                              })
                              .nullable()
                              .exactOptional()
                              .openapi({
                                description: 'When this artifact was published to the repository.',
                              }),
                            resolved_from: z
                              .string()
                              .nullable()
                              .exactOptional()
                              .openapi({
                                description:
                                  'Identifier of the repository from which artifact metadata was fetched.',
                              }),
                            resolved_at: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'number' && Number.isSafeInteger(val)
                                    ? BigInt(val)
                                    : typeof val === 'string' && /^-?\d+$/.test(val)
                                      ? BigInt(val)
                                      : val,
                                z.int64(),
                              )
                              .openapi({
                                type: 'integer',
                                format: 'int64',
                                description:
                                  'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                                example: 1752209050377,
                              })
                              .nullable()
                              .exactOptional()
                              .openapi({
                                description:
                                  'When artifact metadata was last resolved from the upstream repository.',
                              }),
                          })
                          .exactOptional()
                          .openapi({
                            description:
                              "Artifact-level metadata for the component's exact version from configured package repositories. Only present when the component has a PURL with a version, the PURL type is supported by at least one configured repository, and artifact metadata has been successfully resolved from an upstream repository. Metadata resolution is asynchronous and runs in the background after a component is created or updated. This field may be absent for recently created components until resolution completes.\n",
                            required: [],
                          }),
                      })
                      .openapi({ required: ['uuid', 'name'] }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    invalid_field: z
                      .string()
                      .openapi({
                        description: 'Name of the field for which sorting is not supported.',
                      }),
                    supported_fields: z
                      .array(z.string())
                      .exactOptional()
                      .openapi({
                        description:
                          "Names of fields for which sorting is supported.\nWhen empty, sorting is explicitly *not* supported.\nWhen absent, sorting may be supported, but no definitive guarantees exist.\nConsult the operation's description.",
                      }),
                  })
                  .openapi({ required: ['invalid_field'] }),
              )
              .openapi({ required: ['invalid_field'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postComponentsRoute = createRoute({
  method: 'post',
  path: '/components',
  tags: ['Components'],
  summary: 'Creates a new component for the project',
  description: 'Requires permission `PORTFOLIO_MANAGEMENT` or `PORTFOLIO_MANAGEMENT_UPDATE`',
  operationId: 'createComponent',
  request: {
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              project_uuid: z.uuid(),
              name: z.string().max(255),
              description: z.string().max(255).exactOptional(),
              group: z.string().max(255).exactOptional(),
              version: z.string().max(255).exactOptional(),
              classifier: z
                .enum([
                  'APPLICATION',
                  'FRAMEWORK',
                  'LIBRARY',
                  'CONTAINER',
                  'OPERATING_SYSTEM',
                  'DEVICE',
                  'FIRMWARE',
                  'FILE',
                  'PLATFORM',
                  'DEVICE_DRIVER',
                  'MACHINE_LEARNING_MODEL',
                  'DATA',
                  'CRYPTOGRAPHIC_ASSET',
                ])
                .exactOptional(),
              filename: z.string().max(255).exactOptional(),
              extension: z.string().max(255).exactOptional(),
              hashes: z
                .object({
                  sha1: z.string().max(40).exactOptional(),
                  sha256: z.string().max(64).exactOptional(),
                  sha384: z.string().max(96).exactOptional(),
                  sha512: z.string().max(128).exactOptional(),
                  sha3_256: z.string().max(64).exactOptional(),
                  sha3_384: z.string().max(96).exactOptional(),
                  sha3_512: z.string().max(128).exactOptional(),
                  blake2b_256: z.string().max(64).exactOptional(),
                  blake2b_384: z.string().max(96).exactOptional(),
                  blake2b_512: z.string().max(128).exactOptional(),
                  blake3: z.string().max(255).exactOptional(),
                  streebog_256: z.string().max(64).exactOptional(),
                  streebog_512: z.string().max(128).exactOptional(),
                  md5: z.string().max(32).exactOptional(),
                })
                .exactOptional()
                .openapi({ required: [] }),
              cpe: z.string().max(255).exactOptional(),
              publisher: z.string().max(255).exactOptional(),
              supplier: z
                .object({
                  name: z
                    .string()
                    .max(255)
                    .exactOptional()
                    .openapi({ description: 'Name of the organizational entity' }),
                  urls: z.array(z.string().max(255)).exactOptional(),
                  contacts: z
                    .array(
                      z
                        .object({
                          name: z
                            .string()
                            .max(255)
                            .exactOptional()
                            .openapi({ description: 'Name of the organizational contact' }),
                          email: z
                            .string()
                            .max(255)
                            .exactOptional()
                            .openapi({ description: 'Email of the organizational contact' }),
                          phone: z
                            .string()
                            .max(255)
                            .exactOptional()
                            .openapi({ description: 'Phone of the organizational contact' }),
                        })
                        .openapi({ required: [] }),
                    )
                    .exactOptional(),
                })
                .exactOptional()
                .openapi({ required: [] }),
              authors: z
                .array(
                  z
                    .object({
                      name: z
                        .string()
                        .max(255)
                        .exactOptional()
                        .openapi({ description: 'Name of the organizational contact' }),
                      email: z
                        .string()
                        .max(255)
                        .exactOptional()
                        .openapi({ description: 'Email of the organizational contact' }),
                      phone: z
                        .string()
                        .max(255)
                        .exactOptional()
                        .openapi({ description: 'Phone of the organizational contact' }),
                    })
                    .openapi({ required: [] }),
                )
                .exactOptional(),
              purl: z.string().max(1024).exactOptional(),
              swid_tag_id: z.string().max(255).exactOptional(),
              internal: z.boolean().exactOptional(),
              copyright: z.string().max(255).exactOptional(),
              license: z.string().max(255).exactOptional(),
              license_expression: z.string().max(255).exactOptional(),
              license_url: z.string().max(255).exactOptional(),
              notes: z.string().max(255).exactOptional(),
            })
            .openapi({ required: ['project_uuid', 'name'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'Component Created',
      headers: z.object({
        Location: z
          .url()
          .exactOptional()
          .openapi({ description: 'URL of the created component', param: { required: false } }),
      }),
    },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    409: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 409,
            title: 'Conflict',
            detail: 'The resource already exists.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getExtensionPointsRoute = createRoute({
  method: 'get',
  path: '/extension-points',
  tags: ['Extensions'],
  summary: 'List all extension points',
  description:
    'Returns a list of extension points, sorted by name in ascending order.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.',
  operationId: 'listExtensionPoints',
  responses: {
    200: {
      description: 'List of extension points',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(z.object({ name: z.string() }).openapi({ required: ['name'] })),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getExtensionPointsExtensionPointNameExtensionsRoute = createRoute({
  method: 'get',
  path: '/extension-points/{extension_point_name}/extensions',
  tags: ['Extensions'],
  summary: 'List all extensions',
  description:
    'Returns a list of extensions for a given extension point, sorted by name in ascending order.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.',
  operationId: 'listExtensions',
  request: {
    params: z.object({
      extension_point_name: z
        .string()
        .openapi({
          param: {
            name: 'extension_point_name',
            description: 'Name of the extension point',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'List of extensions',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        name: z.string(),
                        display_name: z
                          .string()
                          .openapi({ description: 'Human-readable name of the extension.' }),
                        configurable: z
                          .boolean()
                          .openapi({
                            description: 'Whether the extension supports runtime configuration.',
                          }),
                        testable: z
                          .boolean()
                          .openapi({ description: 'Whether the extension can be tested.' }),
                      })
                      .openapi({ required: ['name', 'display_name', 'configurable', 'testable'] }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRoute = createRoute({
  method: 'get',
  path: '/extension-points/{extension_point_name}/extensions/{extension_name}/config',
  tags: ['Extensions'],
  summary: 'Get extension configuration',
  description:
    'Returns the configuration of an extension.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.',
  operationId: 'getExtensionConfig',
  request: {
    params: z.object({
      extension_point_name: z
        .string()
        .openapi({
          param: {
            name: 'extension_point_name',
            description: 'Name of the extension point',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        }),
      extension_name: z
        .string()
        .openapi({
          param: {
            name: 'extension_name',
            description: 'Name of the extension',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'List of extensions',
      content: {
        'application/json': {
          schema: z.object({ config: z.looseObject({}) }).openapi({ required: ['config'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const putExtensionPointsExtensionPointNameExtensionsExtensionNameConfigRoute = createRoute({
  method: 'put',
  path: '/extension-points/{extension_point_name}/extensions/{extension_name}/config',
  tags: ['Extensions'],
  summary: 'Update extension configuration',
  description:
    'Updates the configuration of an extension.\n\n**Do not use clear text credentials in the supplied config**.\nFields annotated with `x-secret-ref` in the config schema expect\na name of a managed secret, which is resolved internally by the API.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_UPDATE` permission.',
  operationId: 'updateExtensionConfig',
  request: {
    params: z.object({
      extension_point_name: z
        .string()
        .openapi({
          param: {
            name: 'extension_point_name',
            description: 'Name of the extension point',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        }),
      extension_name: z
        .string()
        .openapi({
          param: {
            name: 'extension_name',
            description: 'Name of the extension',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z.object({ config: z.looseObject({}) }).openapi({ required: ['config'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    204: { description: 'Configuration updated' },
    304: { description: 'Not Modified' },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z
                      .array(
                        z
                          .object({
                            instance_location: z
                              .string()
                              .openapi({
                                description:
                                  'JSON Pointer to the location in the instance that failed validation',
                                example: '/config/port',
                              }),
                            evaluation_path: z
                              .string()
                              .exactOptional()
                              .openapi({
                                description:
                                  'JSON Pointer to the location in the schema during evaluation',
                                example: '/properties/config/properties/port',
                              }),
                            schema_location: z
                              .string()
                              .exactOptional()
                              .openapi({
                                description: 'Schema location that generated the error',
                                example:
                                  'https://example.com/schemas/config#/properties/config/properties/port',
                              }),
                            keyword: z
                              .string()
                              .exactOptional()
                              .openapi({
                                description: 'The validation keyword that failed',
                                example: 'type',
                              }),
                            message: z
                              .string()
                              .openapi({
                                description: 'Human-readable error message',
                                example: 'Value must be a number',
                              }),
                          })
                          .openapi({
                            description:
                              'A JSON Schema validation error as per\n<https://json-schema.org/draft/2020-12/json-schema-core.html#name-output-structure>.',
                            required: ['instance_location', 'message'],
                          }),
                      )
                      .openapi({ description: 'List of JSON Schema validation errors' }),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getExtensionPointsExtensionPointNameExtensionsExtensionNameConfigSchemaRoute =
  createRoute({
    method: 'get',
    path: '/extension-points/{extension_point_name}/extensions/{extension_name}/config-schema',
    tags: ['Extensions'],
    summary: 'Get extension configuration schema',
    description:
      "Returns the JSON schema for an extension's configuration.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.",
    operationId: 'getExtensionConfigSchema',
    request: {
      params: z.object({
        extension_point_name: z
          .string()
          .openapi({
            param: {
              name: 'extension_point_name',
              description: 'Name of the extension point',
              in: 'path',
              required: true,
              schema: { type: 'string' },
            },
          }),
        extension_name: z
          .string()
          .openapi({
            param: {
              name: 'extension_name',
              description: 'Name of the extension',
              in: 'path',
              required: true,
              schema: { type: 'string' },
            },
          }),
      }),
    },
    responses: {
      200: {
        description: 'Extension config schema',
        content: {
          'application/json': {
            schema: z.looseObject({ $schema: z.url() }).openapi({ required: ['$schema'] }),
          },
        },
      },
      204: { description: 'Extension has no config schema' },
      401: {
        description: 'Unauthorized',
        content: {
          'application/problem+json': {
            schema: z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
            example: {
              type: 'about:blank',
              status: 401,
              title: 'Unauthorized',
              detail: 'Not authorized to access the requested resource.',
            },
          },
        },
      },
      403: {
        description: 'Forbidden',
        content: {
          'application/problem+json': {
            schema: z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
            example: {
              type: 'about:blank',
              status: 403,
              title: 'Forbidden',
              detail: 'Not permitted to access the requested resource.',
            },
          },
        },
      },
      404: {
        description: 'Not found',
        content: {
          'application/problem+json': {
            schema: z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
            example: {
              type: 'about:blank',
              status: 404,
              title: 'Not Found',
              detail: 'The requested resource could not be found.',
            },
          },
        },
      },
      default: {
        description: 'Unexpected error',
        content: {
          'application/problem+json': {
            schema: z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          },
        },
      },
    },
  })

export const postExtensionPointsExtensionPointNameExtensionsExtensionNameTestRoute = createRoute({
  method: 'post',
  path: '/extension-points/{extension_point_name}/extensions/{extension_name}/test',
  tags: ['Extensions'],
  summary: 'Test extension',
  description:
    'Tests an extension.\n\nIf the extension is configurable (i.e. `/config-schema` returns status `200`),\na valid configuration **must** be provided in the test request.\nThe configuration is validated against the applicable JSON schema.\n\n**Do not use clear text credentials in the supplied config**.\nFields annotated with `x-secret-ref` in the config schema expect\na name of a managed secret, which is resolved internally by the API.\n\nTest results contain one or more checks, each of which can have a status of\n`PASSED`, `FAILED`, or `SKIPPED`. If *at least one* check is `FAILED`,\nthe entire test should be considered `FAILED`.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_UPDATE` permission.',
  operationId: 'testExtension',
  request: {
    params: z.object({
      extension_point_name: z
        .string()
        .openapi({
          param: {
            name: 'extension_point_name',
            description: 'Name of the extension point',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        }),
      extension_name: z
        .string()
        .openapi({
          param: {
            name: 'extension_name',
            description: 'Name of the extension',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z.object({ config: z.looseObject({}).exactOptional() }).openapi({ required: [] }),
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      description: 'Test result',
      content: {
        'application/json': {
          schema: z
            .object({
              checks: z.array(
                z
                  .object({
                    name: z.string().openapi({ example: 'connection' }),
                    status: z.enum(['PASSED', 'FAILED', 'SKIPPED']),
                    message: z.string().exactOptional().openapi({ example: 'Connection failed' }),
                  })
                  .openapi({ required: ['name', 'status'] }),
              ),
            })
            .openapi({ required: ['checks'] }),
        },
      },
    },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z
                      .array(
                        z
                          .object({
                            instance_location: z
                              .string()
                              .openapi({
                                description:
                                  'JSON Pointer to the location in the instance that failed validation',
                                example: '/config/port',
                              }),
                            evaluation_path: z
                              .string()
                              .exactOptional()
                              .openapi({
                                description:
                                  'JSON Pointer to the location in the schema during evaluation',
                                example: '/properties/config/properties/port',
                              }),
                            schema_location: z
                              .string()
                              .exactOptional()
                              .openapi({
                                description: 'Schema location that generated the error',
                                example:
                                  'https://example.com/schemas/config#/properties/config/properties/port',
                              }),
                            keyword: z
                              .string()
                              .exactOptional()
                              .openapi({
                                description: 'The validation keyword that failed',
                                example: 'type',
                              }),
                            message: z
                              .string()
                              .openapi({
                                description: 'Human-readable error message',
                                example: 'Value must be a number',
                              }),
                          })
                          .openapi({
                            description:
                              'A JSON Schema validation error as per\n<https://json-schema.org/draft/2020-12/json-schema-core.html#name-output-structure>.',
                            required: ['instance_location', 'message'],
                          }),
                      )
                      .openapi({ description: 'List of JSON Schema validation errors' }),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postKevDataSourcesNameMirrorRunsRoute = createRoute({
  method: 'post',
  path: '/kev-data-sources/{name}/mirror-runs',
  tags: ['Kev Data Sources'],
  summary: 'Trigger a KEV data source mirror run',
  description:
    'Triggers a mirror run for the given KEV data source.\n\nRequires permission `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_UPDATE`.',
  operationId: 'triggerKevDataSourceMirrorRun',
  request: {
    params: z.object({
      name: z
        .string()
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'Name of the KEV data source (e.g. `cisa`, `enisa`).',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    202: {
      description: 'Mirror run triggered',
      headers: z.object({
        Location: z
          .url()
          .exactOptional()
          .openapi({
            description: 'URL of the latest mirror run resource.',
            param: { required: false },
          }),
      }),
    },
    400: {
      description: 'Mirror run cannot be started',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    409: {
      description: 'A mirror run is already in progress',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getKevDataSourcesNameMirrorRunsLatestRoute = createRoute({
  method: 'get',
  path: '/kev-data-sources/{name}/mirror-runs/latest',
  tags: ['Kev Data Sources'],
  summary: 'Get the latest KEV data source mirror run',
  description:
    'Returns the status of the most recent mirror run for a given\nKEV data source.\n\nReturns 404 if no mirror run is available\n(e.g. none has been triggered yet, or the most recent run\nis no longer retained), or if the data source is unknown.\n\nRequires permission `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ`.',
  operationId: 'getLatestKevDataSourceMirrorRun',
  request: {
    params: z.object({
      name: z
        .string()
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'Name of the KEV data source (e.g. `cisa`, `enisa`).',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Mirror run status',
      content: {
        'application/json': {
          schema: z
            .object({
              status: z
                .enum(['PENDING', 'RUNNING', 'COMPLETED', 'FAILED'])
                .openapi({ description: 'Status of the mirror run.' }),
              started_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              completed_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              failure_reason: z
                .string()
                .exactOptional()
                .openapi({ description: 'Reason for why the mirror run failed.' }),
            })
            .openapi({ required: ['status'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postOauthTokenRoute = createRoute({
  method: 'post',
  path: '/oauth/token',
  tags: ['OAuth'],
  summary: 'Create a Dependency-Track access token',
  description:
    'Creates an access token for the requested grant.\n\nThe access token is an opaque session token. Send it in the `Authorization` header,\nas `Bearer <access_token>`. `scope` is not supported.\n\nThe only grant supported is RFC 8693 token exchange, which requires `subject_token` and `subject_token_type`.\nExchanges for a session of a service account also require `workload_identity_provider` and `service_account`,\nand succeed when a binding of the requested service account matches the subject token.\nThe resulting session has all permissions of the service account.',
  operationId: 'createOAuthToken',
  request: {
    body: {
      content: {
        'application/x-www-form-urlencoded': {
          schema: z
            .object({
              grant_type: z
                .string()
                .max(64)
                .openapi({
                  description:
                    'The grant type. Only `urn:ietf:params:oauth:grant-type:token-exchange` is supported.',
                  example: 'urn:ietf:params:oauth:grant-type:token-exchange',
                }),
              subject_token: z
                .string()
                .max(16384)
                .exactOptional()
                .openapi({
                  description:
                    'The token to exchange. Required for the token exchange grant. At most 16 KiB.',
                }),
              subject_token_type: z
                .string()
                .max(64)
                .exactOptional()
                .openapi({
                  description:
                    'The type of the subject token. Required for the token exchange grant. `urn:ietf:params:oauth:token-type:jwt` for all workload identity providers, or `urn:ietf:params:oauth:token-type:id_token` for `OIDC` providers.',
                  example: 'urn:ietf:params:oauth:token-type:jwt',
                }),
              requested_token_type: z
                .string()
                .max(64)
                .exactOptional()
                .openapi({
                  description:
                    'The type of token to issue. Optional. Only `urn:ietf:params:oauth:token-type:access_token` is supported.',
                  example: 'urn:ietf:params:oauth:token-type:access_token',
                }),
              workload_identity_provider: z
                .string()
                .regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/)
                .max(63)
                .exactOptional()
                .openapi({
                  description: 'The name of the workload identity provider.',
                  example: 'github-actions',
                }),
              service_account: z
                .string()
                .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
                .max(59)
                .exactOptional()
                .openapi({
                  description:
                    'The name of the service account, without the reserved `svc:` prefix.',
                  example: 'ci-pipeline',
                }),
            })
            .openapi({ required: ['grant_type'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      description: 'The access token',
      content: {
        'application/json': {
          schema: z
            .object({
              access_token: z.string().max(8192).openapi({ description: 'An access token.' }),
              issued_token_type: z
                .string()
                .max(64)
                .openapi({
                  description: 'Always `urn:ietf:params:oauth:token-type:access_token`.',
                  example: 'urn:ietf:params:oauth:token-type:access_token',
                }),
              token_type: z
                .string()
                .max(32)
                .openapi({ description: 'Always `Bearer`.', example: 'Bearer' }),
              expires_in: z
                .int32()
                .min(60)
                .max(86400)
                .openapi({
                  description:
                    "How many seconds the access token is valid for. For token exchange, this is the workload identity provider's `session_lifetime_seconds`.",
                  example: 3600,
                }),
            })
            .openapi({
              required: ['access_token', 'issued_token_type', 'token_type', 'expires_in'],
            }),
        },
      },
      headers: z.object({
        'Cache-Control': z
          .string()
          .max(32)
          .exactOptional()
          .openapi({ description: 'Always `no-store`', param: { required: false } }),
        Pragma: z
          .string()
          .max(32)
          .exactOptional()
          .openapi({ description: 'Always `no-cache`', param: { required: false } }),
      }),
    },
    400: {
      description:
        'The request was refused. An unsupported grant yields `unsupported_grant_type`, every other refusal yields `invalid_request`.',
      content: {
        'application/json': {
          schema: z
            .object({
              error: z
                .string()
                .max(64)
                .openapi({
                  description:
                    'The RFC 6749 error code, either `invalid_request` or `unsupported_grant_type`.',
                  example: 'invalid_request',
                }),
              error_description: z
                .string()
                .max(256)
                .exactOptional()
                .openapi({ description: 'A short, generic description of the error.' }),
            })
            .openapi({ required: ['error'] }),
        },
      },
      headers: z.object({
        'Cache-Control': z
          .string()
          .max(32)
          .exactOptional()
          .openapi({ description: 'Always `no-store`', param: { required: false } }),
        Pragma: z
          .string()
          .max(32)
          .exactOptional()
          .openapi({ description: 'Always `no-cache`', param: { required: false } }),
      }),
    },
    503: {
      description:
        'The grant cannot be processed because a dependency is unavailable, such as the keys to verify a subject token. Retrying later may succeed.',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
  security: [],
})

export const getProjectsRoute = createRoute({
  method: 'get',
  path: '/projects',
  tags: ['Projects'],
  summary: 'List all projects',
  description:
    'Retrieves a paginated list of projects matching the provided filter criteria.\n\nText filters are case-insensitive. When portfolio access control is enabled,\nonly projects accessible to the caller are returned.\n\nResults are sorted by `name` ascending when `sort_by` is omitted.\n\nReports `EXACT` total counts for up to 500 items, and `AT_LEAST` past that.\n\n### Sortable fields\n\nSorting is supported for the following fields:\n\n* `name`\n* `group`\n* `last_bom_import`\n* `last_inherited_risk_score`\n\n### Expandable fields\n\nThe following fields can be included via `expand`:\n\n* `metrics`\n* `parent`\n* `teams`\n\nRequires permission `VIEW_PORTFOLIO`.',
  operationId: 'listProjects',
  request: {
    query: z.object({
      name_contains: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'name_contains',
            in: 'query',
            description:
              'Filter by name (substring match).\n\nLeading and trailing whitespace is ignored. Values that are empty or\nwhitespace-only are treated as if the parameter was omitted.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      version_contains: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'version_contains',
            in: 'query',
            description:
              'Filter by version (substring match).\n\nLeading and trailing whitespace is ignored. Values that are empty or\nwhitespace-only are treated as if the parameter was omitted.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      tags_all: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'tags_all',
            in: 'query',
            description:
              'Filter by tag names (exact match, case-insensitive).\nWhen multiple values are provided, only projects matching **all** tags are returned.',
            schema: { type: 'array', items: { type: 'string' } },
            style: 'form',
            explode: true,
            required: false,
          },
        }),
      teams_any: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'teams_any',
            in: 'query',
            description:
              'Filter by team names (exact match, case-insensitive).\nWhen multiple values are provided, projects matching **any** of the teams are returned.',
            schema: { type: 'array', items: { type: 'string' } },
            style: 'form',
            explode: true,
            required: false,
          },
        }),
      parent_uuid: z
        .uuid()
        .exactOptional()
        .openapi({
          param: {
            name: 'parent_uuid',
            in: 'query',
            description:
              'Filter by parent project UUID.\n\nReturns only direct children of the given parent (one hierarchy level).\n\nWhen portfolio access control is enabled and the caller does not have\naccess to the parent project, an empty result set is returned.\n\nFor all descendants at any depth under a root or other ancestor,\nuse `ancestor_uuid` instead.',
            schema: { type: 'string', format: 'uuid' },
            required: false,
          },
        }),
      ancestor_uuid: z
        .uuid()
        .exactOptional()
        .openapi({
          param: {
            name: 'ancestor_uuid',
            in: 'query',
            description:
              "Filter by ancestor project UUID.\n\nReturns all descendants of the given project at any depth\n(excluding the ancestor itself).\n\nWhen portfolio access control is enabled and the caller does not have\naccess to the ancestor project, an empty result set is returned.\nIndividual descendants remain subject to the caller's project ACL.",
            schema: { type: 'string', format: 'uuid' },
            required: false,
          },
        }),
      only_root: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            name: 'only_root',
            in: 'query',
            description: 'When `true`, return only root projects (those without a parent).',
            schema: { type: 'boolean' },
            required: false,
          },
        }),
      state: z
        .enum(['ACTIVE', 'INACTIVE'])
        .exactOptional()
        .openapi({
          param: {
            name: 'state',
            in: 'query',
            description:
              'Filter by project active state.\n\nOmit to include projects regardless of active state.',
            schema: { type: 'string', enum: ['ACTIVE', 'INACTIVE'] },
            required: false,
          },
        }),
      is_latest: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            name: 'is_latest',
            in: 'query',
            description:
              'When `true`, return only latest-version projects.\nWhen `false`, return only non-latest projects.\nOmit to include projects regardless of the flag.',
            schema: { type: 'boolean' },
            required: false,
          },
        }),
      last_bom_import_since: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'last_bom_import_since',
            in: 'query',
            description:
              'Filter by last BOM import time (inclusive lower bound).\n\nProjects that have never imported a BOM are excluded whenever\n`last_bom_import_since` or `last_bom_import_before` is set.',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
              example: 1752209050377,
            },
            required: false,
          },
          description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
          example: 1752209050377,
        }),
      last_bom_import_before: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'last_bom_import_before',
            in: 'query',
            description: 'Filter by last BOM import time (exclusive upper bound).',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
              example: 1752209050377,
            },
            required: false,
          },
          description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
          example: 1752209050377,
        }),
      classifier: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'APPLICATION',
              'FRAMEWORK',
              'LIBRARY',
              'CONTAINER',
              'OPERATING_SYSTEM',
              'DEVICE',
              'FIRMWARE',
              'FILE',
              'PLATFORM',
              'DEVICE_DRIVER',
              'MACHINE_LEARNING_MODEL',
              'DATA',
              'CRYPTOGRAPHIC_ASSET',
            ]),
          ),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'classifier',
            in: 'query',
            description:
              'Filter by project classifier (exact match).\nWhen multiple values are provided, projects matching **any** of the classifiers are returned.\n\nValues must match the shared classifier schema. Unknown values result in `400 Bad Request`.',
            schema: {
              type: 'array',
              items: {
                type: 'string',
                enum: [
                  'APPLICATION',
                  'FRAMEWORK',
                  'LIBRARY',
                  'CONTAINER',
                  'OPERATING_SYSTEM',
                  'DEVICE',
                  'FIRMWARE',
                  'FILE',
                  'PLATFORM',
                  'DEVICE_DRIVER',
                  'MACHINE_LEARNING_MODEL',
                  'DATA',
                  'CRYPTOGRAPHIC_ASSET',
                ],
              },
            },
            style: 'form',
            explode: true,
            required: false,
          },
        }),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'expand',
            in: 'query',
            description:
              'Optional fields to include in each project response item. Unknown values are silently ignored.',
            schema: { type: 'array', items: { type: 'string' } },
            style: 'form',
            explode: true,
            required: false,
          },
        }),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      sort_direction: z
        .enum(['ASC', 'DESC'])
        .exactOptional()
        .openapi({
          param: {
            name: 'sort_direction',
            description: 'Direction to sort in.',
            in: 'query',
            schema: { type: 'string', enum: ['ASC', 'DESC'] },
            required: false,
          },
        }),
      sort_by: z
        .string()
        .min(1)
        .max(255)
        .exactOptional()
        .openapi({
          param: {
            name: 'sort_by',
            description:
              'Field to sort by. Refer to the operation description for information about which fields are sortable.',
            in: 'query',
            schema: { type: 'string', minLength: 1, maxLength: 255 },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A list of projects matching the provided filters',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        uuid: z.uuid(),
                        name: z.string().max(255),
                        version: z.string().max(255).exactOptional(),
                        group: z.string().max(255).exactOptional(),
                        classifier: z
                          .enum([
                            'APPLICATION',
                            'FRAMEWORK',
                            'LIBRARY',
                            'CONTAINER',
                            'OPERATING_SYSTEM',
                            'DEVICE',
                            'FIRMWARE',
                            'FILE',
                            'PLATFORM',
                            'DEVICE_DRIVER',
                            'MACHINE_LEARNING_MODEL',
                            'DATA',
                            'CRYPTOGRAPHIC_ASSET',
                          ])
                          .exactOptional(),
                        is_latest: z.boolean(),
                        state: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
                        last_bom_import: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        last_bom_import_format: z.string().max(255).exactOptional(),
                        last_inherited_risk_score: z.float64().exactOptional(),
                        tags: z
                          .array(z.string())
                          .exactOptional()
                          .openapi({
                            description:
                              'Tag names assigned to the project. Empty when no tags are assigned.',
                          }),
                        collection_logic: z
                          .enum([
                            'AGGREGATE_DIRECT_CHILDREN',
                            'AGGREGATE_DIRECT_CHILDREN_WITH_TAG',
                            'AGGREGATE_LATEST_VERSION_CHILDREN',
                          ])
                          .exactOptional(),
                        collection_tag: z
                          .string()
                          .exactOptional()
                          .openapi({
                            description: 'Tag name used by collection logic, when applicable.',
                          }),
                        teams: z
                          .array(z.string())
                          .exactOptional()
                          .openapi({
                            description:
                              'Team names with access to the project. Only present when `expand=teams` is requested. Empty array when expanded and no teams are assigned.',
                          }),
                        parent: z
                          .object({
                            name: z.string().max(255).exactOptional(),
                            version: z.string().max(255).exactOptional(),
                            uuid: z.uuid().exactOptional(),
                          })
                          .exactOptional()
                          .openapi({ required: [] }),
                        has_children: z
                          .boolean()
                          .openapi({
                            description:
                              'Whether the project has at least one direct child. When portfolio access control is disabled, this reflects all direct children in the database.',
                          }),
                        metrics: z
                          .object({
                            components: z.int32().exactOptional(),
                            vulnerable_components: z.int32().exactOptional(),
                            critical: z.int32().exactOptional(),
                            high: z.int32().exactOptional(),
                            medium: z.int32().exactOptional(),
                            low: z.int32().exactOptional(),
                            unassigned: z.int32().exactOptional(),
                            kev: z.int32().exactOptional(),
                            vulnerabilities: z.int32().exactOptional(),
                            suppressed: z.int32().exactOptional(),
                            inherited_risk_score: z.float64().exactOptional(),
                            findings_total: z.int32().exactOptional(),
                            findings_audited: z.int32().exactOptional(),
                            findings_unaudited: z.int32().exactOptional(),
                            policy_violations_fail: z.int32().exactOptional(),
                            policy_violations_warn: z.int32().exactOptional(),
                            policy_violations_info: z.int32().exactOptional(),
                            policy_violations_total: z.int32().exactOptional(),
                            policy_violations_audited: z.int32().exactOptional(),
                            policy_violations_unaudited: z.int32().exactOptional(),
                            policy_violations_security_total: z.int32().exactOptional(),
                            policy_violations_security_audited: z.int32().exactOptional(),
                            policy_violations_security_unaudited: z.int32().exactOptional(),
                            policy_violations_license_total: z.int32().exactOptional(),
                            policy_violations_license_audited: z.int32().exactOptional(),
                            policy_violations_license_unaudited: z.int32().exactOptional(),
                            policy_violations_operational_total: z.int32().exactOptional(),
                            policy_violations_operational_audited: z.int32().exactOptional(),
                            policy_violations_operational_unaudited: z.int32().exactOptional(),
                          })
                          .exactOptional()
                          .openapi({ required: [] }),
                      })
                      .openapi({ required: ['uuid', 'name', 'is_latest', 'has_children'] }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    invalid_field: z
                      .string()
                      .openapi({
                        description: 'Name of the field for which sorting is not supported.',
                      }),
                    supported_fields: z
                      .array(z.string())
                      .exactOptional()
                      .openapi({
                        description:
                          "Names of fields for which sorting is supported.\nWhen empty, sorting is explicitly *not* supported.\nWhen absent, sorting may be supported, but no definitive guarantees exist.\nConsult the operation's description.",
                      }),
                  })
                  .openapi({ required: ['invalid_field'] }),
              )
              .openapi({ required: ['invalid_field'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postProjectsUuidCloneRoute = createRoute({
  method: 'post',
  path: '/projects/{uuid}/clone',
  tags: ['Projects'],
  summary: 'Clones a given project.',
  description: 'Requires permission `PORTFOLIO_MANAGEMENT` or `PORTFOLIO_MANAGEMENT_CREATE`',
  operationId: 'cloneProject',
  request: {
    params: z.object({
      uuid: z
        .uuid()
        .openapi({
          param: {
            name: 'uuid',
            in: 'path',
            description: 'The UUID of the project to clone',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              version: z.string().min(1).openapi({ description: 'Version of the cloned project.' }),
              version_is_latest: z
                .boolean()
                .default(false)
                .exactOptional()
                .openapi({
                  description:
                    'Whether to mark the cloned project version as latest. If another version is already marked as latest, it will be atomically un-unmarked as part of the cloning operation.',
                }),
              includes: z
                .array(
                  z.enum([
                    'ACL',
                    'COMPONENTS',
                    'FINDINGS',
                    'FINDINGS_AUDIT_HISTORY',
                    'POLICY_VIOLATIONS',
                    'POLICY_VIOLATIONS_AUDIT_HISTORY',
                    'PROPERTIES',
                    'SERVICES',
                    'TAGS',
                  ]),
                )
                .superRefine((items, ctx) => {
                  const seen = new Map()
                  for (const [i, val] of items.entries()) {
                    const key = JSON.stringify(val)
                    if (seen.has(key)) ctx.addIssue({ code: 'custom', path: [i] })
                    else seen.set(key, i)
                  }
                })
                .default([])
                .exactOptional()
                .openapi({
                  description:
                    'List of items to include in the clone:\n\n  * `ACL`: Include portfolio ACL definitions.\n  * `COMPONENTS`: Include components.\n  * `FINDINGS`: Include findings.\n      * Has no effect unless `COMPONENTS` is also included.\n  * `FINDINGS_AUDIT_HISTORY`: Include audit history of findings.\n      * Has no effect unless `FINDINGS` is also included.\n  * `POLICY_VIOLATIONS`: Include policy violations.\n      * Has no effect unless `COMPONENTS` is also included.\n  * `POLICY_VIOLATIONS_AUDIT_HISTORY`: Include audit history of policy violations.\n      * Has no effect unless `POLICY_VIOLATIONS` is also included.\n  * `PROPERTIES`: Include project properties.\n  * `SERVICES`: Include services.\n  * `TAGS`: Include project tags.',
                }),
            })
            .openapi({ required: ['version'] }),
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Project cloned',
      content: {
        'application/json': {
          schema: z
            .object({ uuid: z.uuid().openapi({ description: 'UUID of the cloned project.' }) })
            .openapi({ required: ['uuid'] }),
        },
      },
      headers: z.object({
        Location: z
          .url()
          .exactOptional()
          .openapi({ description: 'URL of the cloned project', param: { required: false } }),
      }),
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    409: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 409,
            title: 'Conflict',
            detail: 'The resource already exists.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getProjectsUuidComponentsRoute = createRoute({
  method: 'get',
  path: '/projects/{uuid}/components',
  tags: ['Projects'],
  summary: 'Retrieves a list of all components for a given project.',
  description:
    'Requires permission `VIEW_PORTFOLIO`\n\n### Sortable fields\n\nSorting is supported for the following fields:\n\n* `name`\n* `group`\n* `last_inherited_risk_score`\n* `package_artifact_metadata.published_at`\n\nComponents without resolved artifact metadata, or whose upstream registry did not\nreport a publication date, are placed at the end of the result for both sort\ndirections when sorting by `package_artifact_metadata.published_at`.\n\n### Expandable fields\n\nThe following fields can be included via `expand`:\n\n* `metrics`\n* `package_metadata`\n* `package_artifact_metadata`\n* `occurrence_count`',
  operationId: 'listProjectComponents',
  request: {
    params: z.object({
      uuid: z
        .uuid()
        .openapi({
          param: {
            name: 'uuid',
            in: 'path',
            description: 'The UUID of the project to retrieve components for',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        }),
    }),
    query: z.object({
      only_outdated: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            name: 'only_outdated',
            in: 'query',
            description:
              'Optionally exclude recent components so only outdated components are returned',
            schema: { type: 'boolean' },
            required: false,
          },
        }),
      only_direct: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            name: 'only_direct',
            in: 'query',
            description:
              'Optionally exclude transitive dependencies so only direct dependencies are returned',
            schema: { type: 'boolean' },
            required: false,
          },
        }),
      q: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'q',
            in: 'query',
            description:
              'Optional free-text search term. Matches components whose `group` or `name` contains the given value (case-insensitive).',
            schema: { type: 'string' },
            required: false,
          },
        }),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'expand',
            in: 'query',
            description:
              'Optional fields to include in each component response item. Unknown values are silently ignored.',
            schema: { type: 'array', items: { type: 'string' } },
            style: 'form',
            explode: true,
            required: false,
          },
        }),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      sort_direction: z
        .enum(['ASC', 'DESC'])
        .exactOptional()
        .openapi({
          param: {
            name: 'sort_direction',
            description: 'Direction to sort in.',
            in: 'query',
            schema: { type: 'string', enum: ['ASC', 'DESC'] },
            required: false,
          },
        }),
      sort_by: z
        .string()
        .min(1)
        .max(255)
        .exactOptional()
        .openapi({
          param: {
            name: 'sort_by',
            description:
              'Field to sort by. Refer to the operation description for information about which fields are sortable.',
            in: 'query',
            schema: { type: 'string', minLength: 1, maxLength: 255 },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A list of all components for a given project',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        name: z.string().max(255),
                        version: z.string().max(255).exactOptional(),
                        group: z.string().max(255).exactOptional(),
                        classifier: z.string().max(255).exactOptional(),
                        hashes: z
                          .object({
                            sha1: z.string().max(40).exactOptional(),
                            sha256: z.string().max(64).exactOptional(),
                            sha384: z.string().max(96).exactOptional(),
                            sha512: z.string().max(128).exactOptional(),
                            sha3_256: z.string().max(64).exactOptional(),
                            sha3_384: z.string().max(96).exactOptional(),
                            sha3_512: z.string().max(128).exactOptional(),
                            blake2b_256: z.string().max(64).exactOptional(),
                            blake2b_384: z.string().max(96).exactOptional(),
                            blake2b_512: z.string().max(128).exactOptional(),
                            blake3: z.string().max(255).exactOptional(),
                            streebog_256: z.string().max(64).exactOptional(),
                            streebog_512: z.string().max(128).exactOptional(),
                            md5: z.string().max(32).exactOptional(),
                          })
                          .exactOptional()
                          .openapi({ required: [] }),
                        cpe: z.string().max(255).exactOptional(),
                        purl: z.string().max(1024).exactOptional(),
                        swid_tag_id: z.string().max(255).exactOptional(),
                        internal: z.boolean().exactOptional(),
                        copyright: z.string().max(255).exactOptional(),
                        license: z.string().max(255).exactOptional(),
                        license_expression: z.string().max(255).exactOptional(),
                        license_url: z.string().max(255).exactOptional(),
                        resolved_license: z
                          .object({
                            name: z.string().max(255).exactOptional(),
                            license_id: z.string().max(255).exactOptional(),
                            uuid: z.uuid().exactOptional(),
                            osi_approved: z.boolean().exactOptional(),
                            fsf_libre: z.boolean().exactOptional(),
                            custom_license: z.boolean().exactOptional(),
                          })
                          .exactOptional()
                          .openapi({ required: [] }),
                        occurrence_count: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64().min(0n),
                          )
                          .exactOptional()
                          .openapi({ type: 'integer', format: 'int64', minimum: 0 }),
                        scope: z.enum(['REQUIRED', 'OPTIONAL', 'EXCLUDED']).exactOptional(),
                        last_inherited_risk_score: z.float64().exactOptional(),
                        uuid: z.uuid(),
                        metrics: z
                          .object({
                            critical: z.int32().exactOptional(),
                            high: z.int32().exactOptional(),
                            medium: z.int32().exactOptional(),
                            low: z.int32().exactOptional(),
                            unassigned: z.int32().exactOptional(),
                            kev: z.int32().exactOptional(),
                            vulnerabilities: z.int32().exactOptional(),
                            suppressed: z.int32().exactOptional(),
                            inherited_risk_score: z.float64().exactOptional(),
                            findings_total: z.int32().exactOptional(),
                            findings_audited: z.int32().exactOptional(),
                            findings_unaudited: z.int32().exactOptional(),
                            policy_violations_fail: z.int32().exactOptional(),
                            policy_violations_warn: z.int32().exactOptional(),
                            policy_violations_info: z.int32().exactOptional(),
                            policy_violations_total: z.int32().exactOptional(),
                            policy_violations_audited: z.int32().exactOptional(),
                            policy_violations_unaudited: z.int32().exactOptional(),
                            policy_violations_security_total: z.int32().exactOptional(),
                            policy_violations_security_audited: z.int32().exactOptional(),
                            policy_violations_security_unaudited: z.int32().exactOptional(),
                            policy_violations_license_total: z.int32().exactOptional(),
                            policy_violations_license_audited: z.int32().exactOptional(),
                            policy_violations_license_unaudited: z.int32().exactOptional(),
                            policy_violations_operational_total: z.int32().exactOptional(),
                            policy_violations_operational_audited: z.int32().exactOptional(),
                            policy_violations_operational_unaudited: z.int32().exactOptional(),
                          })
                          .exactOptional()
                          .openapi({ required: [] }),
                        package_metadata: z
                          .object({
                            latest_version: z
                              .string()
                              .nullable()
                              .exactOptional()
                              .openapi({
                                description:
                                  'Latest known version in the configured registries. Null when the resolver ran but returned no version.\n',
                              }),
                            latest_version_published_at: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'number' && Number.isSafeInteger(val)
                                    ? BigInt(val)
                                    : typeof val === 'string' && /^-?\d+$/.test(val)
                                      ? BigInt(val)
                                      : val,
                                z.int64(),
                              )
                              .openapi({
                                type: 'integer',
                                format: 'int64',
                                description:
                                  'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                                example: 1752209050377,
                              })
                              .nullable()
                              .exactOptional()
                              .openapi({
                                description:
                                  'When the latest version was published. May be null even when latest_version is non-null, as some registries do not report publication dates.\n',
                              }),
                            resolved_at: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'number' && Number.isSafeInteger(val)
                                    ? BigInt(val)
                                    : typeof val === 'string' && /^-?\d+$/.test(val)
                                      ? BigInt(val)
                                      : val,
                                z.int64(),
                              )
                              .openapi({
                                type: 'integer',
                                format: 'int64',
                                description:
                                  'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                                example: 1752209050377,
                              })
                              .openapi({
                                description:
                                  'When package metadata was last resolved from the upstream repository.',
                              }),
                          })
                          .exactOptional()
                          .openapi({
                            description:
                              'Latest version information from configured package registries. Only present when the component has a PURL with a type supported by at least one configured repository, and metadata has been successfully resolved from an upstream repository. Metadata resolution is asynchronous and runs in the background after a component is created or updated. This field may be absent for recently created components until resolution completes.\n',
                            required: ['resolved_at'],
                          }),
                        package_artifact_metadata: z
                          .object({
                            hashes: z
                              .object({
                                sha1: z.string().max(40).exactOptional(),
                                sha256: z.string().max(64).exactOptional(),
                                sha384: z.string().max(96).exactOptional(),
                                sha512: z.string().max(128).exactOptional(),
                                sha3_256: z.string().max(64).exactOptional(),
                                sha3_384: z.string().max(96).exactOptional(),
                                sha3_512: z.string().max(128).exactOptional(),
                                blake2b_256: z.string().max(64).exactOptional(),
                                blake2b_384: z.string().max(96).exactOptional(),
                                blake2b_512: z.string().max(128).exactOptional(),
                                blake3: z.string().max(255).exactOptional(),
                                streebog_256: z.string().max(64).exactOptional(),
                                streebog_512: z.string().max(128).exactOptional(),
                                md5: z.string().max(32).exactOptional(),
                              })
                              .exactOptional()
                              .openapi({ required: [] }),
                            published_at: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'number' && Number.isSafeInteger(val)
                                    ? BigInt(val)
                                    : typeof val === 'string' && /^-?\d+$/.test(val)
                                      ? BigInt(val)
                                      : val,
                                z.int64(),
                              )
                              .openapi({
                                type: 'integer',
                                format: 'int64',
                                description:
                                  'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                                example: 1752209050377,
                              })
                              .nullable()
                              .exactOptional()
                              .openapi({
                                description: 'When this artifact was published to the repository.',
                              }),
                            resolved_from: z
                              .string()
                              .nullable()
                              .exactOptional()
                              .openapi({
                                description:
                                  'Identifier of the repository from which artifact metadata was fetched.',
                              }),
                            resolved_at: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'number' && Number.isSafeInteger(val)
                                    ? BigInt(val)
                                    : typeof val === 'string' && /^-?\d+$/.test(val)
                                      ? BigInt(val)
                                      : val,
                                z.int64(),
                              )
                              .openapi({
                                type: 'integer',
                                format: 'int64',
                                description:
                                  'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                                example: 1752209050377,
                              })
                              .nullable()
                              .exactOptional()
                              .openapi({
                                description:
                                  'When artifact metadata was last resolved from the upstream repository.',
                              }),
                          })
                          .exactOptional()
                          .openapi({
                            description:
                              "Artifact-level metadata for the component's exact version from configured package repositories. Only present when the component has a PURL with a version, the PURL type is supported by at least one configured repository, and artifact metadata has been successfully resolved from an upstream repository. Metadata resolution is asynchronous and runs in the background after a component is created or updated. This field may be absent for recently created components until resolution completes.\n",
                            required: [],
                          }),
                      })
                      .openapi({ required: ['uuid', 'name'] }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    invalid_field: z
                      .string()
                      .openapi({
                        description: 'Name of the field for which sorting is not supported.',
                      }),
                    supported_fields: z
                      .array(z.string())
                      .exactOptional()
                      .openapi({
                        description:
                          "Names of fields for which sorting is supported.\nWhen empty, sorting is explicitly *not* supported.\nWhen absent, sorting may be supported, but no definitive guarantees exist.\nConsult the operation's description.",
                      }),
                  })
                  .openapi({ required: ['invalid_field'] }),
              )
              .openapi({ required: ['invalid_field'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getProjectsUuidDependencyGraphRoute = createRoute({
  method: 'get',
  path: '/projects/{uuid}/dependency-graph',
  tags: ['Projects'],
  summary: 'Get project dependency graph',
  description:
    'Retrieves the entire dependency graph of a given project.\n\n`nodes` contains the project itself, and all of its components and services,\nincluding those that are not reachable from the project.\n\nExactly one node has the type `PROJECT`. Its UUID is the UUID of the requested project.\nEvery UUID in a `direct_dependencies` array refers to an item in `nodes`.\nNote that the graph may contain cycles.\n\nRequires permission `VIEW_PORTFOLIO`.',
  operationId: 'getProjectDependencyGraph',
  request: {
    params: z.object({
      uuid: z
        .uuid()
        .openapi({
          param: {
            name: 'uuid',
            in: 'path',
            description: 'The UUID of the project to retrieve the dependency graph for',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'The dependency graph of the project',
      content: {
        'application/json': {
          schema: z
            .object({
              nodes: z.array(
                z
                  .object({
                    uuid: z.uuid(),
                    type: z.enum(['PROJECT', 'COMPONENT', 'SERVICE']),
                    group: z.string().max(255).exactOptional(),
                    name: z.string().max(255),
                    version: z.string().max(255).exactOptional(),
                    direct_dependencies: z
                      .array(z.uuid())
                      .openapi({
                        description:
                          'UUIDs of the nodes this node directly depends on. An empty array does not mean the node has no dependencies, only that none are known.',
                      }),
                  })
                  .openapi({ required: ['uuid', 'type', 'name', 'direct_dependencies'] }),
              ),
            })
            .openapi({ required: ['nodes'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getSecretsRoute = createRoute({
  method: 'get',
  path: '/secrets',
  tags: ['Secrets'],
  summary: 'List secret metadata',
  description:
    'Returns a paginated list of secret metadata.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.',
  operationId: 'listSecretMetadata',
  request: {
    query: z.object({
      q: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'q',
            description:
              'Optional search text to filter secrets by. Filtering uses case-insensitive "starts with" semantics on the secret name.',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Paginated list of secret metadata',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        name: z
                          .string()
                          .regex(/^[a-zA-Z0-9_-]{1,64}$/)
                          .openapi({ example: 'MY_SECRET' }),
                        description: z.string().exactOptional(),
                        created_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        updated_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                      })
                      .openapi({ required: ['name'] }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postSecretsRoute = createRoute({
  method: 'post',
  path: '/secrets',
  tags: ['Secrets'],
  summary: 'Create a secret',
  description:
    'Creates a new secret.\n\nRequires the `SECRET_MANAGEMENT` or `SECRET_MANAGEMENT_CREATE` permission.\n\nAdministrators can configure the secret manager to be read-only.\nIn that case, create requests will be rejected with status code `400`.',
  operationId: 'createSecret',
  request: {
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              name: z
                .string()
                .regex(/^[a-zA-Z0-9_-]{1,64}$/)
                .openapi({ example: 'MY_SECRET' }),
              description: z.string().max(255).exactOptional(),
              value: z.string().min(1).max(4096),
            })
            .openapi({ required: ['name', 'value'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'Secret created',
      headers: z.object({
        Location: z
          .url()
          .exactOptional()
          .openapi({ description: 'URL of the created secret', param: { required: false } }),
      }),
    },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    409: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 409,
            title: 'Conflict',
            detail: 'The resource already exists.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getSecretsNameRoute = createRoute({
  method: 'get',
  path: '/secrets/{name}',
  tags: ['Secrets'],
  summary: 'Get secret metadata',
  description:
    'Returns metadata about a given secret.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.',
  operationId: 'getSecretMetadata',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^[a-zA-Z0-9_-]{1,64}$/)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the secret',
            required: true,
            schema: { type: 'string', pattern: '^[a-zA-Z0-9_-]{1,64}$', example: 'MY_SECRET' },
          },
          example: 'MY_SECRET',
        }),
    }),
  },
  responses: {
    200: {
      description: 'Secret metadata',
      content: {
        'application/json': {
          schema: z
            .object({
              name: z
                .string()
                .regex(/^[a-zA-Z0-9_-]{1,64}$/)
                .openapi({ example: 'MY_SECRET' }),
              description: z.string().exactOptional(),
              created_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              updated_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
            })
            .openapi({ required: ['name'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const deleteSecretsNameRoute = createRoute({
  method: 'delete',
  path: '/secrets/{name}',
  tags: ['Secrets'],
  summary: 'Delete a secret',
  description:
    'Deletes an existing secret.\n\nRequires the `SECRET_MANAGEMENT` or `SECRET_MANAGEMENT_DELETE` permission.\n\nAdministrators can configure the secret manager to be read-only.\nIn that case, delete requests will be rejected with status code `400`.',
  operationId: 'deleteSecret',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^[a-zA-Z0-9_-]{1,64}$/)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the secret',
            required: true,
            schema: { type: 'string', pattern: '^[a-zA-Z0-9_-]{1,64}$', example: 'MY_SECRET' },
          },
          example: 'MY_SECRET',
        }),
    }),
  },
  responses: {
    204: { description: 'Secret deleted' },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const patchSecretsNameRoute = createRoute({
  method: 'patch',
  path: '/secrets/{name}',
  tags: ['Secrets'],
  summary: 'Update a secret',
  description:
    'Updates an existing secret.\n\nRequires the `SECRET_MANAGEMENT` or `SECRET_MANAGEMENT_UPDATE` permission.\n\nAdministrators can configure the secret manager to be read-only.\nIn that case, update requests will be rejected with status code `400`.',
  operationId: 'updateSecret',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^[a-zA-Z0-9_-]{1,64}$/)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the secret',
            required: true,
            schema: { type: 'string', pattern: '^[a-zA-Z0-9_-]{1,64}$', example: 'MY_SECRET' },
          },
          example: 'MY_SECRET',
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              description: z
                .string()
                .max(255)
                .exactOptional()
                .openapi({
                  description:
                    'The new description. Omit this field to retain the current description.',
                }),
              value: z
                .string()
                .min(1)
                .max(4096)
                .exactOptional()
                .openapi({
                  description: 'The new value. Omit this field to retain the current value.',
                }),
            })
            .openapi({ required: [] }),
        },
      },
      required: true,
    },
  },
  responses: {
    204: { description: 'Secret updated' },
    304: { description: 'Not modified' },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getServiceAccountsRoute = createRoute({
  method: 'get',
  path: '/service-accounts',
  tags: ['Service Accounts'],
  summary: 'List service accounts',
  description:
    'Returns a paginated list of service accounts, ordered by name.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.',
  operationId: 'listServiceAccounts',
  request: {
    query: z.object({
      q: z
        .string()
        .max(59)
        .exactOptional()
        .openapi({
          param: {
            name: 'q',
            description:
              'Optional search text to filter service accounts by. Filtering uses case-insensitive "contains" semantics on the name.',
            in: 'query',
            schema: { type: 'string', maxLength: 59 },
            required: false,
          },
        }),
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Paginated list of service accounts',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        name: z
                          .string()
                          .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
                          .max(59)
                          .openapi({
                            description:
                              'The name of the service account, without the reserved `svc:` prefix.',
                            example: 'ci-pipeline',
                          }),
                        username: z
                          .string()
                          .max(63)
                          .openapi({
                            description:
                              'The full username of the service account, i.e. the name with the reserved `svc:` prefix.',
                            example: 'svc:ci-pipeline',
                          }),
                        email: z.string().max(255).exactOptional(),
                        suspended: z
                          .boolean()
                          .openapi({ description: 'Whether the service account is suspended.' }),
                      })
                      .openapi({ required: ['name', 'username', 'suspended'] }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    400: {
      description: 'Bad request',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            })
            .and(
              z
                .object({
                  errors: z.array(
                    z
                      .object({
                        path: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Path to the invalid field in the request' }),
                        value: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'The invalid value' }),
                        message: z
                          .string()
                          .openapi({ description: 'Message explaining the error' }),
                      })
                      .openapi({ required: ['message'] }),
                  ),
                })
                .openapi({ required: ['errors'] }),
            )
            .openapi({ required: ['errors'] }),
          example: {
            type: 'about:blank',
            status: 400,
            title: 'Bad Request',
            detail: 'The request could not be processed because it failed validation.',
            errors: [{ path: 'foo.bar', value: 'baz', message: 'Must be a number' }],
          },
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postServiceAccountsRoute = createRoute({
  method: 'post',
  path: '/service-accounts',
  tags: ['Service Accounts'],
  summary: 'Create a service account',
  description:
    "Creates a new service account.\n\nThe account's username is the given name, prefixed with `svc:`.\n\nA new service account has no permissions and no team memberships.\nGrant those through the REST API v1 endpoints `POST /api/v1/{permission}/user/{username}`\nand `PUT /api/v1/user/membership`.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_CREATE` permission.",
  operationId: 'createServiceAccount',
  request: {
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              name: z
                .string()
                .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
                .max(59)
                .openapi({
                  description:
                    'The name of the service account, without the reserved `svc:` prefix.',
                  example: 'ci-pipeline',
                }),
              email: z.string().max(255).exactOptional(),
            })
            .openapi({ required: ['name'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'Service account created',
      headers: z.object({
        Location: z
          .url()
          .exactOptional()
          .openapi({
            description: 'URL of the created service account',
            param: { required: false },
          }),
      }),
    },
    400: {
      description: 'Bad request',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            })
            .and(
              z
                .object({
                  errors: z.array(
                    z
                      .object({
                        path: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Path to the invalid field in the request' }),
                        value: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'The invalid value' }),
                        message: z
                          .string()
                          .openapi({ description: 'Message explaining the error' }),
                      })
                      .openapi({ required: ['message'] }),
                  ),
                })
                .openapi({ required: ['errors'] }),
            )
            .openapi({ required: ['errors'] }),
          example: {
            type: 'about:blank',
            status: 400,
            title: 'Bad Request',
            detail: 'The request could not be processed because it failed validation.',
            errors: [{ path: 'foo.bar', value: 'baz', message: 'Must be a number' }],
          },
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    409: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 409,
            title: 'Conflict',
            detail: 'The resource already exists.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getServiceAccountsNameRoute = createRoute({
  method: 'get',
  path: '/service-accounts/{name}',
  tags: ['Service Accounts'],
  summary: 'Get a service account',
  description:
    'Returns details about a service account.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.',
  operationId: 'getServiceAccount',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
        .max(59)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the service account, without the `svc:` prefix',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the service account, without the reserved `svc:` prefix.',
              pattern: '^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$',
              maxLength: 59,
              example: 'ci-pipeline',
            },
          },
          description: 'The name of the service account, without the reserved `svc:` prefix.',
          example: 'ci-pipeline',
        }),
    }),
  },
  responses: {
    200: {
      description: 'The service account',
      content: {
        'application/json': {
          schema: z
            .object({
              name: z
                .string()
                .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
                .max(59)
                .openapi({
                  description:
                    'The name of the service account, without the reserved `svc:` prefix.',
                  example: 'ci-pipeline',
                }),
              username: z
                .string()
                .max(63)
                .openapi({
                  description:
                    'The full username of the service account, i.e. the name with the reserved `svc:` prefix.',
                  example: 'svc:ci-pipeline',
                }),
              email: z.string().max(255).exactOptional(),
              suspended: z
                .boolean()
                .openapi({ description: 'Whether the service account is suspended.' }),
            })
            .openapi({ required: ['name', 'username', 'suspended'] })
            .and(
              z
                .object({
                  teams: z
                    .array(
                      z
                        .object({ uuid: z.uuid(), name: z.string().max(255) })
                        .openapi({ required: ['uuid', 'name'] }),
                    )
                    .openapi({
                      description: 'The teams the service account is a member of, ordered by name.',
                    }),
                  permissions: z
                    .array(z.string().max(255))
                    .openapi({
                      description:
                        'The permissions granted to the service account directly, ordered by name. Permissions it inherits from its teams are not included.',
                    }),
                })
                .openapi({ required: ['teams', 'permissions'] }),
            )
            .openapi({ required: ['teams', 'permissions'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const deleteServiceAccountsNameRoute = createRoute({
  method: 'delete',
  path: '/service-accounts/{name}',
  tags: ['Service Accounts'],
  summary: 'Delete a service account',
  description:
    'Deletes a service account.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_DELETE` permission.',
  operationId: 'deleteServiceAccount',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
        .max(59)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the service account, without the `svc:` prefix',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the service account, without the reserved `svc:` prefix.',
              pattern: '^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$',
              maxLength: 59,
              example: 'ci-pipeline',
            },
          },
          description: 'The name of the service account, without the reserved `svc:` prefix.',
          example: 'ci-pipeline',
        }),
    }),
  },
  responses: {
    204: { description: 'Service account deleted' },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const patchServiceAccountsNameRoute = createRoute({
  method: 'patch',
  path: '/service-accounts/{name}',
  tags: ['Service Accounts'],
  summary: 'Update a service account',
  description:
    'Updates a service account.\n\nSuspending an account stops its API keys from authenticating immediately.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_UPDATE` permission.',
  operationId: 'updateServiceAccount',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
        .max(59)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the service account, without the `svc:` prefix',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the service account, without the reserved `svc:` prefix.',
              pattern: '^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$',
              maxLength: 59,
              example: 'ci-pipeline',
            },
          },
          description: 'The name of the service account, without the reserved `svc:` prefix.',
          example: 'ci-pipeline',
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              email: z
                .string()
                .max(255)
                .exactOptional()
                .openapi({
                  description:
                    'The new email address. Omit this field to retain the current address, or set it to an empty string to remove the current address.',
                }),
              suspended: z
                .boolean()
                .exactOptional()
                .openapi({
                  description:
                    'Whether the service account is suspended. Omit this field to retain the current state.',
                }),
            })
            .openapi({ required: [] }),
        },
      },
      required: true,
    },
  },
  responses: {
    204: { description: 'Service account updated' },
    400: {
      description: 'Bad request',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            })
            .and(
              z
                .object({
                  errors: z.array(
                    z
                      .object({
                        path: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Path to the invalid field in the request' }),
                        value: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'The invalid value' }),
                        message: z
                          .string()
                          .openapi({ description: 'Message explaining the error' }),
                      })
                      .openapi({ required: ['message'] }),
                  ),
                })
                .openapi({ required: ['errors'] }),
            )
            .openapi({ required: ['errors'] }),
          example: {
            type: 'about:blank',
            status: 400,
            title: 'Bad Request',
            detail: 'The request could not be processed because it failed validation.',
            errors: [{ path: 'foo.bar', value: 'baz', message: 'Must be a number' }],
          },
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getServiceAccountsNameApiKeysRoute = createRoute({
  method: 'get',
  path: '/service-accounts/{name}/api-keys',
  tags: ['Service Accounts'],
  summary: 'List the API keys of a service account',
  description:
    'Returns a paginated list of the API keys a service account owns, newest first.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.',
  operationId: 'listServiceAccountApiKeys',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
        .max(59)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the service account, without the `svc:` prefix',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the service account, without the reserved `svc:` prefix.',
              pattern: '^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$',
              maxLength: 59,
              example: 'ci-pipeline',
            },
          },
          description: 'The name of the service account, without the reserved `svc:` prefix.',
          example: 'ci-pipeline',
        }),
    }),
    query: z.object({
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Paginated list of API keys',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        public_id: z
                          .string()
                          .max(8)
                          .openapi({
                            description: 'The public, non-secret portion of the key.',
                            example: 'a1b2c3d4',
                          }),
                        comment: z.string().max(255).exactOptional(),
                        created_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        last_used_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        expires_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          })
                          .exactOptional()
                          .openapi({ description: 'When the key expires.' }),
                      })
                      .openapi({ required: ['public_id'] }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    400: {
      description: 'Bad request',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            })
            .and(
              z
                .object({
                  errors: z.array(
                    z
                      .object({
                        path: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Path to the invalid field in the request' }),
                        value: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'The invalid value' }),
                        message: z
                          .string()
                          .openapi({ description: 'Message explaining the error' }),
                      })
                      .openapi({ required: ['message'] }),
                  ),
                })
                .openapi({ required: ['errors'] }),
            )
            .openapi({ required: ['errors'] }),
          example: {
            type: 'about:blank',
            status: 400,
            title: 'Bad Request',
            detail: 'The request could not be processed because it failed validation.',
            errors: [{ path: 'foo.bar', value: 'baz', message: 'Must be a number' }],
          },
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postServiceAccountsNameApiKeysRoute = createRoute({
  method: 'post',
  path: '/service-accounts/{name}/api-keys',
  tags: ['Service Accounts'],
  summary: 'Create an API key for a service account',
  description:
    'Creates a new API key owned by the given service account.\n\nThe plain text key is returned exactly once, in the response body.\nIt cannot be retrieved afterwards, because only its hash is stored.\n\nNo API keys can be created for a suspended service account.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_CREATE` permission.',
  operationId: 'createServiceAccountApiKey',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
        .max(59)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the service account, without the `svc:` prefix',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the service account, without the reserved `svc:` prefix.',
              pattern: '^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$',
              maxLength: 59,
              example: 'ci-pipeline',
            },
          },
          description: 'The name of the service account, without the reserved `svc:` prefix.',
          example: 'ci-pipeline',
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              comment: z.string().max(255).exactOptional(),
              expires_in_days: z
                .int32()
                .min(1)
                .exactOptional()
                .openapi({
                  description:
                    'Number of days from now after which the key expires. Must not exceed the maximum lifetime configured with `dt.api-key.max-lifetime-days` (366 days by default). Defaults to 30 days, or the maximum lifetime if that is shorter.',
                }),
            })
            .openapi({ required: [] }),
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'API key created',
      content: {
        'application/json': {
          schema: z
            .object({
              public_id: z.string().max(8).openapi({ example: 'a1b2c3d4' }),
              key: z
                .string()
                .max(128)
                .openapi({
                  description:
                    'The full, plain text key. It is returned exactly once, at creation time, and cannot be retrieved again.',
                }),
              expires_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                })
                .openapi({ description: 'When the key expires.' }),
            })
            .openapi({ required: ['public_id', 'key', 'expires_at'] }),
        },
      },
      headers: z.object({
        Location: z
          .url()
          .exactOptional()
          .openapi({ description: 'URL of the created API key', param: { required: false } }),
      }),
    },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    409: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 409,
            title: 'Conflict',
            detail: 'The resource already exists.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const deleteServiceAccountsNameApiKeysPublicIdRoute = createRoute({
  method: 'delete',
  path: '/service-accounts/{name}/api-keys/{public_id}',
  tags: ['Service Accounts'],
  summary: 'Delete an API key of a service account',
  description:
    'Deletes a single API key owned by the given service account.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_DELETE` permission.',
  operationId: 'deleteServiceAccountApiKey',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
        .max(59)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the service account, without the `svc:` prefix',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the service account, without the reserved `svc:` prefix.',
              pattern: '^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$',
              maxLength: 59,
              example: 'ci-pipeline',
            },
          },
          description: 'The name of the service account, without the reserved `svc:` prefix.',
          example: 'ci-pipeline',
        }),
      public_id: z
        .string()
        .max(8)
        .openapi({
          param: {
            name: 'public_id',
            in: 'path',
            description: 'The public ID of the API key',
            required: true,
            schema: { type: 'string', maxLength: 8 },
          },
        }),
    }),
  },
  responses: {
    204: { description: 'API key deleted' },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getServiceAccountsNameWorkloadIdentityBindingsRoute = createRoute({
  method: 'get',
  path: '/service-accounts/{name}/workload-identity-bindings',
  tags: ['Service Accounts'],
  summary: 'List the workload identity bindings of a service account',
  description:
    'Returns a paginated list of the workload identity bindings for a service account,\nordered by provider name and subject.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.',
  operationId: 'listServiceAccountWorkloadIdentityBindings',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
        .max(59)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the service account, without the `svc:` prefix',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the service account, without the reserved `svc:` prefix.',
              pattern: '^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$',
              maxLength: 59,
              example: 'ci-pipeline',
            },
          },
          description: 'The name of the service account, without the reserved `svc:` prefix.',
          example: 'ci-pipeline',
        }),
    }),
    query: z.object({
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Paginated list of workload identity bindings',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        uuid: z.uuid().openapi({ description: 'The identifier of the binding.' }),
                        provider_name: z
                          .string()
                          .max(63)
                          .openapi({
                            description:
                              'The name of the workload identity provider the binding belongs to.',
                            example: 'github-actions',
                          }),
                        subject: z
                          .string()
                          .regex(/^[^*]+(?:[:\/]\*)?$/)
                          .max(512)
                          .openapi({
                            description:
                              'The `sub` claim the binding matches. A trailing `*` makes it a prefix match.',
                            example: 'repo:acme/app:*',
                          }),
                        condition: z
                          .string()
                          .max(2048)
                          .exactOptional()
                          .openapi({
                            description:
                              "A CEL expression over the token's claims that must evaluate to `true`. Absent when the binding matches on the subject alone.",
                            example: 'claims.ref == "refs/heads/main"',
                          }),
                        created_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        last_used_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          })
                          .exactOptional()
                          .openapi({
                            description:
                              'When a token was last exchanged through the binding. Absent when it was never used.',
                          }),
                      })
                      .openapi({ required: ['uuid', 'provider_name', 'subject', 'created_at'] }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    400: {
      description: 'Bad request',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            })
            .and(
              z
                .object({
                  errors: z.array(
                    z
                      .object({
                        path: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Path to the invalid field in the request' }),
                        value: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'The invalid value' }),
                        message: z
                          .string()
                          .openapi({ description: 'Message explaining the error' }),
                      })
                      .openapi({ required: ['message'] }),
                  ),
                })
                .openapi({ required: ['errors'] }),
            )
            .openapi({ required: ['errors'] }),
          example: {
            type: 'about:blank',
            status: 400,
            title: 'Bad Request',
            detail: 'The request could not be processed because it failed validation.',
            errors: [{ path: 'foo.bar', value: 'baz', message: 'Must be a number' }],
          },
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postServiceAccountsNameWorkloadIdentityBindingsRoute = createRoute({
  method: 'post',
  path: '/service-accounts/{name}/workload-identity-bindings',
  tags: ['Service Accounts'],
  summary: 'Create a workload identity binding for a service account',
  description:
    'Creates a workload identity binding for a service account.\n\nA trailing `*` in `subject` makes it a prefix match, for example `repo:acme/app:*`.\nFor `SPIFFE` providers, the prefix must end with `/`.\n\nFor multi-tenant issuers like GitHub and GitLab, ensure that the prefix contains\n*at least* your organization to prevent cross-tenant abuse. For example:\n\n```json\n{\n  "provider_name": "github-actions",\n  "subject": "repo:acme-inc/*"\n}\n```\n\nTo match a prefix within a name, add a `condition` such as `claims.sub.startsWith("repo:acme/app-")`.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_CREATE` permission.',
  operationId: 'createServiceAccountWorkloadIdentityBinding',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
        .max(59)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the service account, without the `svc:` prefix',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the service account, without the reserved `svc:` prefix.',
              pattern: '^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$',
              maxLength: 59,
              example: 'ci-pipeline',
            },
          },
          description: 'The name of the service account, without the reserved `svc:` prefix.',
          example: 'ci-pipeline',
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              provider_name: z
                .string()
                .max(63)
                .openapi({
                  description:
                    'The name of the workload identity provider to trust the subject of. The provider must exist.',
                  example: 'github-actions',
                }),
              subject: z
                .string()
                .regex(/^[^*]+(?:[:\/]\*)?$/)
                .max(512)
                .openapi({
                  description:
                    'The `sub` claim to match. A trailing `*` makes it a prefix match, whose prefix must not be empty and must end with `:` or `/`.',
                  example: 'repo:acme/app:*',
                }),
              condition: z
                .string()
                .max(2048)
                .exactOptional()
                .openapi({
                  description:
                    'An optional CEL expression over the token\'s claims that must evaluate to `true`. The claims are available as the `claims` map, for example `claims.ref == "refs/heads/main"`. Use it when the subject alone cannot express the rule.',
                  example: 'claims.ref == "refs/heads/main"',
                }),
            })
            .openapi({ required: ['provider_name', 'subject'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'Workload identity binding created',
      content: {
        'application/json': {
          schema: z
            .object({
              uuid: z.uuid().openapi({ description: 'The identifier of the created binding.' }),
            })
            .openapi({ required: ['uuid'] }),
        },
      },
      headers: z.object({
        Location: z
          .url()
          .exactOptional()
          .openapi({
            description: 'URL of the created workload identity binding',
            param: { required: false },
          }),
      }),
    },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          line: z
                            .int32()
                            .openapi({ description: 'Line number where the error occurred' }),
                          column: z
                            .int32()
                            .openapi({ description: 'Column number where the error occurred' }),
                          message: z.string().openapi({ description: 'Description of the error' }),
                        })
                        .openapi({ required: ['line', 'column', 'message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const deleteServiceAccountsNameWorkloadIdentityBindingsBindingIdRoute = createRoute({
  method: 'delete',
  path: '/service-accounts/{name}/workload-identity-bindings/{binding_id}',
  tags: ['Service Accounts'],
  summary: 'Delete a workload identity binding of a service account',
  description:
    "Deletes a service account's workload identity binding.\n\nSessions already created stay valid until they expire.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_DELETE` permission.",
  operationId: 'deleteServiceAccountWorkloadIdentityBinding',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$/)
        .max(59)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the service account, without the `svc:` prefix',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the service account, without the reserved `svc:` prefix.',
              pattern: '^(?![sS][vV][cC]:)[a-zA-Z0-9][a-zA-Z0-9+=,.:@_-]*$',
              maxLength: 59,
              example: 'ci-pipeline',
            },
          },
          description: 'The name of the service account, without the reserved `svc:` prefix.',
          example: 'ci-pipeline',
        }),
      binding_id: z
        .uuid()
        .openapi({
          param: {
            name: 'binding_id',
            in: 'path',
            description: 'The identifier of the workload identity binding',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        }),
    }),
  },
  responses: {
    204: { description: 'Workload identity binding deleted' },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getWorkloadIdentityProvidersRoute = createRoute({
  method: 'get',
  path: '/workload-identity-providers',
  tags: ['Workload Identity Providers'],
  summary: 'List workload identity providers',
  description:
    'Returns a paginated list of workload identity providers, ordered by name.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.',
  operationId: 'listWorkloadIdentityProviders',
  request: {
    query: z.object({
      q: z
        .string()
        .max(63)
        .exactOptional()
        .openapi({
          param: {
            name: 'q',
            description:
              'Optional search text to filter providers by. Filtering uses case-insensitive "contains" semantics on the name.',
            in: 'query',
            schema: { type: 'string', maxLength: 63 },
            required: false,
          },
        }),
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Paginated list of workload identity providers',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        name: z
                          .string()
                          .regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/)
                          .max(63)
                          .openapi({
                            description: 'The name of the workload identity provider.',
                            example: 'github-actions',
                          }),
                        type: z
                          .enum(['OIDC', 'SPIFFE'])
                          .openapi({
                            description:
                              "The type of issuer the provider trusts.\n\n* `OIDC`: an OpenID Connect issuer. Tokens must carry an `iss` claim equal to the provider's issuer.\n* `SPIFFE`: a SPIFFE trust domain. The `iss` claim is ignored, and `sub` must be a SPIFFE ID of that trust domain.",
                            example: 'OIDC',
                          }),
                        issuer: z
                          .string()
                          .max(255)
                          .openapi({
                            description:
                              'The expected `iss` claim for `OIDC` providers, or the SPIFFE trust domain for `SPIFFE` providers.',
                            example: 'https://token.actions.githubusercontent.com',
                          }),
                        audience: z
                          .string()
                          .max(255)
                          .openapi({
                            description: "The value that the token's `aud` claim must contain.",
                            example: 'https://dependency-track.example.com',
                          }),
                        jwks_url: z
                          .string()
                          .max(2048)
                          .exactOptional()
                          .openapi({
                            description:
                              "The URL the signing keys are fetched from. For `OIDC` providers, this is the `jwks_uri` resolved from the issuer's discovery document. Absent when the keys were provided inline.",
                          }),
                        jwks_key_ids: z
                          .array(z.string().max(255))
                          .max(64)
                          .exactOptional()
                          .openapi({
                            description:
                              'The key IDs of the inline key set. Absent when the keys are fetched from a URL.',
                          }),
                        session_lifetime_seconds: z
                          .int32()
                          .min(60)
                          .max(86400)
                          .openapi({
                            description:
                              'The lifetime of sessions created through this provider, unless a binding sets its own.',
                            example: 3600,
                          }),
                        created_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                      })
                      .openapi({
                        required: [
                          'name',
                          'type',
                          'issuer',
                          'audience',
                          'session_lifetime_seconds',
                          'created_at',
                        ],
                      }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    400: {
      description: 'Bad request',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            })
            .and(
              z
                .object({
                  errors: z.array(
                    z
                      .object({
                        path: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Path to the invalid field in the request' }),
                        value: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'The invalid value' }),
                        message: z
                          .string()
                          .openapi({ description: 'Message explaining the error' }),
                      })
                      .openapi({ required: ['message'] }),
                  ),
                })
                .openapi({ required: ['errors'] }),
            )
            .openapi({ required: ['errors'] }),
          example: {
            type: 'about:blank',
            status: 400,
            title: 'Bad Request',
            detail: 'The request could not be processed because it failed validation.',
            errors: [{ path: 'foo.bar', value: 'baz', message: 'Must be a number' }],
          },
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postWorkloadIdentityProvidersRoute = createRoute({
  method: 'post',
  path: '/workload-identity-providers',
  tags: ['Workload Identity Providers'],
  summary: 'Create a workload identity provider',
  description:
    "Creates a new workload identity provider.\n\nUse an `audience` unique to this Dependency-Track instance, such as its URL.\n\nThe signing keys come either from a URL, or inline.\n\nFor `OIDC` providers, omit both `jwks_url` and `jwks` to have the server read the issuer's\ndiscovery document and store the `jwks_uri` it names. For `SPIFFE` providers, `jwks_url` is\nthe trust domain's bundle endpoint.\n\nProvide `jwks` for issuers the server cannot reach, such as a self-managed Kubernetes cluster.\nInline keys are never refreshed. When the issuer rotates its keys, update the provider.\n\nUnless keys are provided inline, the server fetches them and rejects the request if that fails,\nor if the URL resolves to a loopback or link-local address.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_CREATE` permission.",
  operationId: 'createWorkloadIdentityProvider',
  request: {
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              name: z
                .string()
                .regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/)
                .max(63)
                .openapi({
                  description: 'The name of the workload identity provider.',
                  example: 'github-actions',
                }),
              type: z
                .enum(['OIDC', 'SPIFFE'])
                .openapi({
                  description:
                    "The type of issuer the provider trusts.\n\n* `OIDC`: an OpenID Connect issuer. Tokens must carry an `iss` claim equal to the provider's issuer.\n* `SPIFFE`: a SPIFFE trust domain. The `iss` claim is ignored, and `sub` must be a SPIFFE ID of that trust domain.",
                  example: 'OIDC',
                }),
              issuer: z
                .string()
                .max(255)
                .openapi({
                  description:
                    'The expected `iss` claim for `OIDC` providers, or the SPIFFE trust domain for `SPIFFE` providers, such as `example.org`.',
                  example: 'https://token.actions.githubusercontent.com',
                }),
              audience: z
                .string()
                .max(255)
                .openapi({
                  description: "The value that the token's `aud` claim must contain.",
                  example: 'https://dependency-track.example.com',
                }),
              jwks_url: z
                .string()
                .max(2048)
                .exactOptional()
                .openapi({
                  description: 'The URL to fetch the signing keys from. Must be `https`.',
                  example: 'https://example.org/keys',
                }),
              jwks: z
                .looseObject({})
                .exactOptional()
                .openapi({
                  description:
                    "An RFC 7517 JSON Web Key Set holding the issuer's public signing keys.",
                }),
              session_lifetime_seconds: z
                .int32()
                .min(60)
                .max(86400)
                .default(3600)
                .exactOptional()
                .openapi({
                  description:
                    'The lifetime of sessions created through this provider, unless a binding sets its own.',
                  example: 3600,
                }),
            })
            .openapi({ required: ['name', 'type', 'issuer', 'audience'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'Workload identity provider created',
      headers: z.object({
        Location: z
          .url()
          .exactOptional()
          .openapi({
            description: 'URL of the created workload identity provider',
            param: { required: false },
          }),
      }),
    },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    409: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 409,
            title: 'Conflict',
            detail: 'The resource already exists.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getWorkloadIdentityProvidersNameRoute = createRoute({
  method: 'get',
  path: '/workload-identity-providers/{name}',
  tags: ['Workload Identity Providers'],
  summary: 'Get a workload identity provider',
  description:
    'Returns details about a workload identity provider.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_READ` permission.',
  operationId: 'getWorkloadIdentityProvider',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/)
        .max(63)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the workload identity provider',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the workload identity provider.',
              pattern: '^[a-zA-Z0-9][a-zA-Z0-9_-]*$',
              maxLength: 63,
              example: 'github-actions',
            },
          },
          description: 'The name of the workload identity provider.',
          example: 'github-actions',
        }),
    }),
  },
  responses: {
    200: {
      description: 'The workload identity provider',
      content: {
        'application/json': {
          schema: z
            .object({
              name: z
                .string()
                .regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/)
                .max(63)
                .openapi({
                  description: 'The name of the workload identity provider.',
                  example: 'github-actions',
                }),
              type: z
                .enum(['OIDC', 'SPIFFE'])
                .openapi({
                  description:
                    "The type of issuer the provider trusts.\n\n* `OIDC`: an OpenID Connect issuer. Tokens must carry an `iss` claim equal to the provider's issuer.\n* `SPIFFE`: a SPIFFE trust domain. The `iss` claim is ignored, and `sub` must be a SPIFFE ID of that trust domain.",
                  example: 'OIDC',
                }),
              issuer: z
                .string()
                .max(255)
                .openapi({
                  description:
                    'The expected `iss` claim for `OIDC` providers, or the SPIFFE trust domain for `SPIFFE` providers.',
                  example: 'https://token.actions.githubusercontent.com',
                }),
              audience: z
                .string()
                .max(255)
                .openapi({
                  description: "The value that the token's `aud` claim must contain.",
                  example: 'https://dependency-track.example.com',
                }),
              jwks_url: z
                .string()
                .max(2048)
                .exactOptional()
                .openapi({
                  description:
                    "The URL the signing keys are fetched from. For `OIDC` providers, this is the `jwks_uri` resolved from the issuer's discovery document. Absent when the keys were provided inline.",
                }),
              jwks_key_ids: z
                .array(z.string().max(255))
                .max(64)
                .exactOptional()
                .openapi({
                  description:
                    'The key IDs of the inline key set. Absent when the keys are fetched from a URL.',
                }),
              session_lifetime_seconds: z
                .int32()
                .min(60)
                .max(86400)
                .openapi({
                  description:
                    'The lifetime of sessions created through this provider, unless a binding sets its own.',
                  example: 3600,
                }),
              created_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
            })
            .openapi({
              required: [
                'name',
                'type',
                'issuer',
                'audience',
                'session_lifetime_seconds',
                'created_at',
              ],
            }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const deleteWorkloadIdentityProvidersNameRoute = createRoute({
  method: 'delete',
  path: '/workload-identity-providers/{name}',
  tags: ['Workload Identity Providers'],
  summary: 'Delete a workload identity provider',
  description:
    'Deletes a workload identity provider and cascade-deletes its bindings. Sessions already created stay valid until they expire.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_DELETE` permission.',
  operationId: 'deleteWorkloadIdentityProvider',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/)
        .max(63)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the workload identity provider',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the workload identity provider.',
              pattern: '^[a-zA-Z0-9][a-zA-Z0-9_-]*$',
              maxLength: 63,
              example: 'github-actions',
            },
          },
          description: 'The name of the workload identity provider.',
          example: 'github-actions',
        }),
    }),
  },
  responses: {
    204: { description: 'Workload identity provider deleted' },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const patchWorkloadIdentityProvidersNameRoute = createRoute({
  method: 'patch',
  path: '/workload-identity-providers/{name}',
  tags: ['Workload Identity Providers'],
  summary: 'Update a workload identity provider',
  description:
    "Updates a workload identity provider.\n\nOnly the given fields are changed. The name and type of a provider cannot change.\n\nProviding `jwks_url` switches the provider to that URL. Providing `jwks` switches it to inline keys.\nChanging the `issuer` of an `OIDC` provider that fetches its keys from a URL re-reads the new issuer's\ndiscovery document and replaces the stored `jwks_url`, unless `jwks_url` or `jwks` is given as well.\nBindings of a `SPIFFE` provider stop matching when its trust domain changes.\nWhen the key source changes, the server fetches the new keys and rejects the request if that fails.\n\nRequires the `ACCESS_MANAGEMENT` or `ACCESS_MANAGEMENT_UPDATE` permission.",
  operationId: 'updateWorkloadIdentityProvider',
  request: {
    params: z.object({
      name: z
        .string()
        .regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/)
        .max(63)
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'The name of the workload identity provider',
            required: true,
            schema: {
              type: 'string',
              description: 'The name of the workload identity provider.',
              pattern: '^[a-zA-Z0-9][a-zA-Z0-9_-]*$',
              maxLength: 63,
              example: 'github-actions',
            },
          },
          description: 'The name of the workload identity provider.',
          example: 'github-actions',
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              issuer: z
                .string()
                .max(255)
                .exactOptional()
                .openapi({
                  description:
                    'The expected `iss` claim for `OIDC` providers, or the SPIFFE trust domain for `SPIFFE` providers, such as `example.org`.',
                  example: 'https://token.actions.githubusercontent.com',
                }),
              audience: z
                .string()
                .max(255)
                .exactOptional()
                .openapi({
                  description: "The value that the token's `aud` claim must contain.",
                  example: 'https://dependency-track.example.com',
                }),
              jwks_url: z
                .string()
                .max(2048)
                .exactOptional()
                .openapi({
                  description: 'The URL to fetch the signing keys from. Must be `https`.',
                  example: 'https://example.org/keys',
                }),
              jwks: z
                .looseObject({})
                .exactOptional()
                .openapi({
                  description:
                    "An RFC 7517 JSON Web Key Set holding the issuer's public signing keys.",
                }),
              session_lifetime_seconds: z
                .int32()
                .min(60)
                .max(86400)
                .exactOptional()
                .openapi({
                  description:
                    'The lifetime of sessions created through this provider, unless a binding sets its own.',
                  example: 3600,
                }),
            })
            .openapi({ required: [] }),
        },
      },
      required: true,
    },
  },
  responses: {
    204: { description: 'Workload identity provider updated' },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getVulnPoliciesRoute = createRoute({
  method: 'get',
  path: '/vuln-policies',
  tags: ['Vuln Policies'],
  summary: 'List vulnerability policies',
  description:
    'Returns a paginated list of vulnerability policies, sorted by priority\n(ascending) and name (ascending).\n\nReports `EXACT` total counts for up to 500 items, and `AT_LEAST` past that.\n\nRequires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_READ`.',
  operationId: 'listVulnPolicies',
  request: {
    query: z.object({
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      name: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'name',
            in: 'query',
            description: 'Filter by name (partial match, case-insensitive)',
            schema: { type: 'string' },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Paginated list of vulnerability policies',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        uuid: z.uuid(),
                        name: z.string(),
                        description: z.string().exactOptional(),
                        author: z.string().exactOptional(),
                        priority: z.int32(),
                        operation_mode: z.enum(['DISABLED', 'APPLY', 'LOG']),
                        source: z.enum(['USER', 'BUNDLE']),
                      })
                      .openapi({
                        required: ['uuid', 'name', 'priority', 'operation_mode', 'source'],
                      }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    400: {
      description: 'Bad request',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            })
            .and(
              z
                .object({
                  errors: z.array(
                    z
                      .object({
                        path: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Path to the invalid field in the request' }),
                        value: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'The invalid value' }),
                        message: z
                          .string()
                          .openapi({ description: 'Message explaining the error' }),
                      })
                      .openapi({ required: ['message'] }),
                  ),
                })
                .openapi({ required: ['errors'] }),
            )
            .openapi({ required: ['errors'] }),
          example: {
            type: 'about:blank',
            status: 400,
            title: 'Bad Request',
            detail: 'The request could not be processed because it failed validation.',
            errors: [{ path: 'foo.bar', value: 'baz', message: 'Must be a number' }],
          },
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postVulnPoliciesRoute = createRoute({
  method: 'post',
  path: '/vuln-policies',
  tags: ['Vuln Policies'],
  summary: 'Create a vulnerability policy',
  description:
    'Creates a user-managed vulnerability policy.\n\nCEL conditions are compiled server-side. On compilation failure,\na 400 response with structured error details is returned.\n\nRequires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_CREATE`.',
  operationId: 'createVulnPolicy',
  request: {
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              name: z.string().min(1).max(255),
              description: z.string().max(512).exactOptional(),
              author: z.string().max(255).exactOptional(),
              condition: z.string().min(1).max(4096),
              analysis: z
                .object({
                  state: z.enum([
                    'EXPLOITABLE',
                    'IN_TRIAGE',
                    'FALSE_POSITIVE',
                    'NOT_AFFECTED',
                    'RESOLVED',
                  ]),
                  justification: z
                    .enum([
                      'CODE_NOT_PRESENT',
                      'CODE_NOT_REACHABLE',
                      'REQUIRES_CONFIGURATION',
                      'REQUIRES_DEPENDENCY',
                      'REQUIRES_ENVIRONMENT',
                      'PROTECTED_BY_COMPILER',
                      'PROTECTED_AT_RUNTIME',
                      'PROTECTED_AT_PERIMETER',
                      'PROTECTED_BY_MITIGATING_CONTROL',
                    ])
                    .exactOptional(),
                  vendor_response: z
                    .enum([
                      'CAN_NOT_FIX',
                      'WILL_NOT_FIX',
                      'UPDATE',
                      'ROLLBACK',
                      'WORKAROUND_AVAILABLE',
                    ])
                    .exactOptional(),
                  details: z.string().exactOptional(),
                  suppress: z.boolean().default(false).exactOptional(),
                })
                .openapi({ required: ['state'] }),
              ratings: z
                .array(
                  z
                    .object({
                      method: z.enum(['CVSSV2', 'CVSSV3', 'CVSSV4', 'OWASP']),
                      severity: z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO']),
                      vector: z.string().exactOptional(),
                      score: z.float64().exactOptional(),
                    })
                    .openapi({ required: ['method', 'severity'] }),
                )
                .max(3)
                .exactOptional(),
              operation_mode: z.enum(['DISABLED', 'APPLY', 'LOG']).exactOptional(),
              priority: z.int32().min(0).max(100).default(0).exactOptional(),
              valid_from: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              valid_until: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
            })
            .openapi({ required: ['name', 'condition', 'analysis'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'Policy created',
      content: {
        'application/json': {
          schema: z.object({ uuid: z.uuid() }).openapi({ required: ['uuid'] }),
        },
      },
      headers: z.object({
        Location: z
          .url()
          .exactOptional()
          .openapi({ description: 'URL of the created policy', param: { required: false } }),
      }),
    },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          line: z
                            .int32()
                            .openapi({ description: 'Line number where the error occurred' }),
                          column: z
                            .int32()
                            .openapi({ description: 'Column number where the error occurred' }),
                          message: z.string().openapi({ description: 'Description of the error' }),
                        })
                        .openapi({ required: ['line', 'column', 'message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    409: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 409,
            title: 'Conflict',
            detail: 'The resource already exists.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getVulnPoliciesUuidRoute = createRoute({
  method: 'get',
  path: '/vuln-policies/{uuid}',
  tags: ['Vuln Policies'],
  summary: 'Get a vulnerability policy',
  description:
    'Returns a vulnerability policy.\n\nRequires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_READ`.',
  operationId: 'getVulnPolicy',
  request: {
    params: z.object({
      uuid: z
        .uuid()
        .openapi({
          param: {
            name: 'uuid',
            in: 'path',
            description: 'UUID of the vulnerability policy',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'The vulnerability policy',
      content: {
        'application/json': {
          schema: z
            .object({
              uuid: z.uuid(),
              name: z.string(),
              description: z.string().exactOptional(),
              author: z.string().exactOptional(),
              condition: z.string(),
              analysis: z
                .object({
                  state: z.enum([
                    'EXPLOITABLE',
                    'IN_TRIAGE',
                    'FALSE_POSITIVE',
                    'NOT_AFFECTED',
                    'RESOLVED',
                  ]),
                  justification: z
                    .enum([
                      'CODE_NOT_PRESENT',
                      'CODE_NOT_REACHABLE',
                      'REQUIRES_CONFIGURATION',
                      'REQUIRES_DEPENDENCY',
                      'REQUIRES_ENVIRONMENT',
                      'PROTECTED_BY_COMPILER',
                      'PROTECTED_AT_RUNTIME',
                      'PROTECTED_AT_PERIMETER',
                      'PROTECTED_BY_MITIGATING_CONTROL',
                    ])
                    .exactOptional(),
                  vendor_response: z
                    .enum([
                      'CAN_NOT_FIX',
                      'WILL_NOT_FIX',
                      'UPDATE',
                      'ROLLBACK',
                      'WORKAROUND_AVAILABLE',
                    ])
                    .exactOptional(),
                  details: z.string().exactOptional(),
                  suppress: z.boolean().default(false).exactOptional(),
                })
                .openapi({ required: ['state'] }),
              ratings: z
                .array(
                  z
                    .object({
                      method: z.enum(['CVSSV2', 'CVSSV3', 'CVSSV4', 'OWASP']),
                      severity: z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO']),
                      vector: z.string().exactOptional(),
                      score: z.float64().exactOptional(),
                    })
                    .openapi({ required: ['method', 'severity'] }),
                )
                .max(3)
                .exactOptional(),
              operation_mode: z.enum(['DISABLED', 'APPLY', 'LOG']),
              priority: z.int32().min(0).max(100),
              source: z.enum(['USER', 'BUNDLE']),
              valid_from: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              valid_until: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              created: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                  readOnly: true,
                }),
              updated: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                  readOnly: true,
                }),
            })
            .openapi({
              required: [
                'uuid',
                'name',
                'condition',
                'analysis',
                'operation_mode',
                'priority',
                'source',
              ],
            }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const putVulnPoliciesUuidRoute = createRoute({
  method: 'put',
  path: '/vuln-policies/{uuid}',
  tags: ['Vuln Policies'],
  summary: 'Replace a vulnerability policy',
  description:
    'Replaces a user-managed vulnerability policy with the provided data.\n\nPolicies managed by a bundle can not be modified.\n\nRequires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_UPDATE`.',
  operationId: 'updateVulnPolicy',
  request: {
    params: z.object({
      uuid: z
        .uuid()
        .openapi({
          param: {
            name: 'uuid',
            in: 'path',
            description: 'UUID of the vulnerability policy',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              name: z.string().min(1).max(255),
              description: z.string().max(512).exactOptional(),
              author: z.string().max(255).exactOptional(),
              condition: z.string().min(1).max(4096),
              analysis: z
                .object({
                  state: z.enum([
                    'EXPLOITABLE',
                    'IN_TRIAGE',
                    'FALSE_POSITIVE',
                    'NOT_AFFECTED',
                    'RESOLVED',
                  ]),
                  justification: z
                    .enum([
                      'CODE_NOT_PRESENT',
                      'CODE_NOT_REACHABLE',
                      'REQUIRES_CONFIGURATION',
                      'REQUIRES_DEPENDENCY',
                      'REQUIRES_ENVIRONMENT',
                      'PROTECTED_BY_COMPILER',
                      'PROTECTED_AT_RUNTIME',
                      'PROTECTED_AT_PERIMETER',
                      'PROTECTED_BY_MITIGATING_CONTROL',
                    ])
                    .exactOptional(),
                  vendor_response: z
                    .enum([
                      'CAN_NOT_FIX',
                      'WILL_NOT_FIX',
                      'UPDATE',
                      'ROLLBACK',
                      'WORKAROUND_AVAILABLE',
                    ])
                    .exactOptional(),
                  details: z.string().exactOptional(),
                  suppress: z.boolean().default(false).exactOptional(),
                })
                .openapi({ required: ['state'] }),
              ratings: z
                .array(
                  z
                    .object({
                      method: z.enum(['CVSSV2', 'CVSSV3', 'CVSSV4', 'OWASP']),
                      severity: z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO']),
                      vector: z.string().exactOptional(),
                      score: z.float64().exactOptional(),
                    })
                    .openapi({ required: ['method', 'severity'] }),
                )
                .max(3)
                .exactOptional(),
              operation_mode: z.enum(['DISABLED', 'APPLY', 'LOG']).exactOptional(),
              priority: z.int32().min(0).max(100).default(0).exactOptional(),
              valid_from: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              valid_until: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
            })
            .openapi({ required: ['name', 'condition', 'analysis'] }),
        },
      },
      required: true,
    },
  },
  responses: {
    204: { description: 'Policy updated' },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          line: z
                            .int32()
                            .openapi({ description: 'Line number where the error occurred' }),
                          column: z
                            .int32()
                            .openapi({ description: 'Column number where the error occurred' }),
                          message: z.string().openapi({ description: 'Description of the error' }),
                        })
                        .openapi({ required: ['line', 'column', 'message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    409: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 409,
            title: 'Conflict',
            detail: 'The resource already exists.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const deleteVulnPoliciesUuidRoute = createRoute({
  method: 'delete',
  path: '/vuln-policies/{uuid}',
  tags: ['Vuln Policies'],
  summary: 'Delete a vulnerability policy',
  description:
    'Deletes a user-managed vulnerability policy.\n\nPolicies managed by a bundle can not be deleted.\n\nAnalysis records matched by this policy are reset upon deletion.\n\nRequires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_DELETE`.',
  operationId: 'deleteVulnPolicy',
  request: {
    params: z.object({
      uuid: z
        .uuid()
        .openapi({
          param: {
            name: 'uuid',
            in: 'path',
            description: 'UUID of the vulnerability policy',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        }),
    }),
  },
  responses: {
    204: { description: 'Policy deleted' },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getVulnPolicyBundlesRoute = createRoute({
  method: 'get',
  path: '/vuln-policy-bundles',
  tags: ['Vuln Policies'],
  summary: 'List vulnerability policy bundles',
  description:
    'Returns a list of vulnerability policy bundles.\n\nRequires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_READ`.',
  operationId: 'listVulnPolicyBundles',
  responses: {
    200: {
      description: 'List of vulnerability policy bundles',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        uuid: z.uuid(),
                        url: z.string(),
                        hash: z.string().exactOptional(),
                        last_successful_sync: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        created: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        updated: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                      })
                      .openapi({ required: ['uuid', 'url'] }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const deleteVulnPolicyBundlesUuidRoute = createRoute({
  method: 'delete',
  path: '/vuln-policy-bundles/{uuid}',
  tags: ['Vuln Policies'],
  summary: 'Delete a vulnerability policy bundle',
  description:
    'Deletes a vulnerability policy bundle and cascade-deletes all associated policies.\n\nAnalysis records matched by deleted policies are reset.\n\nRequires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_DELETE`.',
  operationId: 'deleteVulnPolicyBundle',
  request: {
    params: z.object({
      uuid: z
        .uuid()
        .openapi({
          param: {
            name: 'uuid',
            in: 'path',
            description: 'UUID of the vulnerability policy bundle',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        }),
    }),
  },
  responses: {
    204: { description: 'Bundle deleted' },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postVulnPolicyBundlesUuidSyncRunsRoute = createRoute({
  method: 'post',
  path: '/vuln-policy-bundles/{uuid}/sync-runs',
  tags: ['Vuln Policies'],
  summary: 'Trigger a vulnerability policy bundle sync run',
  description:
    'Triggers a synchronization run for the given vulnerability policy bundle.\n\nRequires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_UPDATE`.',
  operationId: 'triggerVulnPolicyBundleSyncRun',
  request: {
    params: z.object({
      uuid: z
        .uuid()
        .openapi({
          param: {
            name: 'uuid',
            in: 'path',
            description: 'UUID of the vulnerability policy bundle',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        }),
    }),
  },
  responses: {
    202: {
      description: 'Sync run triggered',
      headers: z.object({
        Location: z
          .url()
          .exactOptional()
          .openapi({
            description: 'URL of the latest sync run resource.',
            param: { required: false },
          }),
      }),
    },
    400: {
      description: 'Sync run cannot be started',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    409: {
      description: 'A sync run is already in progress',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getVulnPolicyBundlesUuidSyncRunsLatestRoute = createRoute({
  method: 'get',
  path: '/vuln-policy-bundles/{uuid}/sync-runs/latest',
  tags: ['Vuln Policies'],
  summary: 'Get the latest vulnerability policy bundle sync run',
  description:
    'Returns the status of the most recent synchronization run for a given\nvulnerability policy bundle.\n\nReturns 404 if no sync run is available\n(e.g. none has been triggered yet, or the most recent run\nis no longer retained), or if the bundle is unknown.\n\nRequires permission `POLICY_MANAGEMENT` or `POLICY_MANAGEMENT_READ`.',
  operationId: 'getLatestVulnPolicyBundleSyncRun',
  request: {
    params: z.object({
      uuid: z
        .uuid()
        .openapi({
          param: {
            name: 'uuid',
            in: 'path',
            description: 'UUID of the vulnerability policy bundle',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Sync run status',
      content: {
        'application/json': {
          schema: z
            .object({
              status: z
                .enum(['PENDING', 'RUNNING', 'COMPLETED', 'FAILED'])
                .openapi({ description: 'Status of the synchronization.' }),
              started_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              completed_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              failure_reason: z
                .string()
                .exactOptional()
                .openapi({ description: 'Reason for why the synchronization failed.' }),
            })
            .openapi({ required: ['status'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const postVulnDataSourcesNameMirrorRunsRoute = createRoute({
  method: 'post',
  path: '/vuln-data-sources/{name}/mirror-runs',
  tags: ['Vuln Data Sources'],
  summary: 'Trigger a vulnerability data source mirror run',
  description:
    'Triggers a mirror run for the given vulnerability data source.\n\nRequires permission `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_UPDATE`.',
  operationId: 'triggerVulnDataSourceMirrorRun',
  request: {
    params: z.object({
      name: z
        .string()
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'Name of the vulnerability data source (e.g. `nvd`, `osv`, `github`).',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    202: {
      description: 'Mirror run triggered',
      headers: z.object({
        Location: z
          .url()
          .exactOptional()
          .openapi({
            description: 'URL of the latest mirror run resource.',
            param: { required: false },
          }),
      }),
    },
    400: {
      description: 'Mirror run cannot be started',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    409: {
      description: 'A mirror run is already in progress',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getVulnDataSourcesNameMirrorRunsLatestRoute = createRoute({
  method: 'get',
  path: '/vuln-data-sources/{name}/mirror-runs/latest',
  tags: ['Vuln Data Sources'],
  summary: 'Get the latest vulnerability data source mirror run',
  description:
    'Returns the status of the most recent mirror run for a given\nvulnerability data source.\n\nReturns 404 if no mirror run is available\n(e.g. none has been triggered yet, or the most recent run\nis no longer retained), or if the data source is unknown.\n\nRequires permission `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ`.',
  operationId: 'getLatestVulnDataSourceMirrorRun',
  request: {
    params: z.object({
      name: z
        .string()
        .openapi({
          param: {
            name: 'name',
            in: 'path',
            description: 'Name of the vulnerability data source (e.g. `nvd`, `osv`, `github`).',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Mirror run status',
      content: {
        'application/json': {
          schema: z
            .object({
              status: z
                .enum(['PENDING', 'RUNNING', 'COMPLETED', 'FAILED'])
                .openapi({ description: 'Status of the mirror run.' }),
              started_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              completed_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              failure_reason: z
                .string()
                .exactOptional()
                .openapi({ description: 'Reason for why the mirror run failed.' }),
            })
            .openapi({ required: ['status'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getVulnsSourceVulnIdKevAssertionsRoute = createRoute({
  method: 'get',
  path: '/vulns/{source}/{vuln_id}/kev-assertions',
  tags: ['Vulns'],
  summary: 'Lists KEV assertions for a vulnerability',
  description:
    'Returns all Known Exploited Vulnerability (KEV) assertions for the given\nvulnerability, including those asserted for any of its aliases.\n\nRequires permission `VIEW_VULNERABILITY`.',
  operationId: 'listVulnKevAssertions',
  request: {
    params: z.object({
      source: z
        .string()
        .openapi({
          param: {
            name: 'source',
            in: 'path',
            description: 'Source of the vulnerability (e.g. `NVD`, `GITHUB`, `OSV`).',
            required: true,
            schema: { type: 'string' },
          },
        }),
      vuln_id: z
        .string()
        .openapi({
          param: {
            name: 'vuln_id',
            in: 'path',
            description: 'Identifier of the vulnerability (e.g. `CVE-2021-44228`).',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'A list of KEV assertions for the vulnerability',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        asserter: z
                          .string()
                          .openapi({
                            description:
                              'The entity that asserted the vulnerability is known to be exploited (e.g. `cisa`, `enisa`).',
                          }),
                        asserter_display_name: z
                          .string()
                          .openapi({
                            description:
                              'Human-readable name of the asserting entity (e.g. `CISA KEV`).',
                          }),
                        vuln_source: z
                          .string()
                          .openapi({
                            description:
                              'Source of the asserted vulnerability identifier (e.g. `NVD`).',
                          }),
                        vuln_id: z
                          .string()
                          .openapi({
                            description:
                              'The asserted vulnerability identifier (e.g. `CVE-2021-44228`).',
                          }),
                        published_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        required_action: z
                          .string()
                          .exactOptional()
                          .openapi({
                            description:
                              'Free-form remediation guidance provided by the source, if any.',
                          }),
                        known_ransomware: z
                          .boolean()
                          .exactOptional()
                          .openapi({
                            description:
                              'Whether the vulnerability is known to be used in ransomware campaigns. Absent when the source does not report this signal, which is distinct from an explicit `false`.',
                          }),
                        description: z
                          .string()
                          .exactOptional()
                          .openapi({
                            description: 'Short description provided by the source, if any.',
                          }),
                        created_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        updated_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                      })
                      .openapi({
                        description:
                          'A single assertion that a vulnerability is known to be exploited.',
                        required: [
                          'asserter',
                          'asserter_display_name',
                          'vuln_source',
                          'vuln_id',
                          'created_at',
                          'updated_at',
                        ],
                      }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getInternalSystemCapabilitiesRoute = createRoute({
  method: 'get',
  path: '/internal/system-capabilities',
  tags: ['System Capabilities'],
  summary: 'Get system capabilities',
  description: 'Returns the capabilities of the system.',
  operationId: 'getSystemCapabilities',
  responses: {
    200: {
      description: 'System capabilities',
      content: {
        'application/json': {
          schema: z
            .object({
              capabilities: z
                .record(z.string(), z.looseObject({}))
                .openapi({ description: 'Map of namespaces to capability flags.' }),
            })
            .openapi({
              required: ['capabilities'],
              example: { capabilities: { secret_management: { read_only: false } } },
            }),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getInternalSystemCapabilitiesPublicRoute = createRoute({
  method: 'get',
  path: '/internal/system-capabilities/public',
  tags: ['System Capabilities'],
  summary: 'Get public system capabilities',
  description:
    'Returns the capabilities of the system that clients need before they authenticate,\nfor example to decide which login methods to offer.\n\nThe response has the same shape as `GET /internal/system-capabilities`, but only contains\nnamespaces that are public. Authenticated clients receive these namespaces from\n`GET /internal/system-capabilities` as well.',
  operationId: 'getPublicSystemCapabilities',
  responses: {
    200: {
      description: 'Public system capabilities',
      content: {
        'application/json': {
          schema: z
            .object({
              capabilities: z
                .record(z.string(), z.looseObject({}))
                .openapi({ description: 'Map of namespaces to capability flags.' }),
            })
            .openapi({
              required: ['capabilities'],
              example: { capabilities: { secret_management: { read_only: false } } },
            }),
          example: { capabilities: { oidc: { disabled: false } } },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
  security: [],
})

export const getInternalTaskQueuesTypeRoute = createRoute({
  method: 'get',
  path: '/internal/task-queues/{type}',
  tags: ['Task Queues'],
  summary: 'List task queues',
  description:
    'Returns a paginated list of task queues of the given type.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.',
  operationId: 'listTaskQueues',
  request: {
    params: z.object({
      type: z
        .enum(['ACTIVITY', 'WORKFLOW'])
        .openapi({
          param: {
            name: 'type',
            description: 'Type of task queues to list',
            in: 'path',
            required: true,
            schema: { type: 'string', enum: ['ACTIVITY', 'WORKFLOW'] },
          },
        }),
    }),
    query: z.object({
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Paginated list of task queues',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        name: z.string(),
                        status: z.enum(['ACTIVE', 'PAUSED']),
                        capacity: z.int32().min(1),
                        depth: z.int32().min(0),
                        created_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        updated_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                      })
                      .openapi({ required: ['name', 'status', 'capacity', 'depth', 'created_at'] }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    400: {
      description: 'Bad request',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            })
            .and(
              z
                .object({
                  errors: z.array(
                    z
                      .object({
                        path: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Path to the invalid field in the request' }),
                        value: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'The invalid value' }),
                        message: z
                          .string()
                          .openapi({ description: 'Message explaining the error' }),
                      })
                      .openapi({ required: ['message'] }),
                  ),
                })
                .openapi({ required: ['errors'] }),
            )
            .openapi({ required: ['errors'] }),
          example: {
            type: 'about:blank',
            status: 400,
            title: 'Bad Request',
            detail: 'The request could not be processed because it failed validation.',
            errors: [{ path: 'foo.bar', value: 'baz', message: 'Must be a number' }],
          },
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const patchInternalTaskQueuesTypeNameRoute = createRoute({
  method: 'patch',
  path: '/internal/task-queues/{type}/{name}',
  tags: ['Task Queues'],
  summary: 'Update a task queue',
  description:
    'Updates the status and/or capacity of a task queue.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_UPDATE` permission.',
  operationId: 'updateTaskQueue',
  request: {
    params: z.object({
      type: z
        .enum(['ACTIVITY', 'WORKFLOW'])
        .openapi({
          param: {
            name: 'type',
            description: 'Type of the task queue',
            in: 'path',
            required: true,
            schema: { type: 'string', enum: ['ACTIVITY', 'WORKFLOW'] },
          },
        }),
      name: z
        .string()
        .openapi({
          param: {
            name: 'name',
            description: 'Name of the task queue',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z
            .object({
              status: z.enum(['ACTIVE', 'PAUSED']).exactOptional(),
              capacity: z.int32().min(1).exactOptional(),
            })
            .openapi({ required: [] }),
        },
      },
      required: true,
    },
  },
  responses: {
    204: { description: 'Task queue updated' },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getInternalWorkflowInstancesIdRoute = createRoute({
  method: 'get',
  path: '/internal/workflow-instances/{id}',
  tags: ['Workflows'],
  summary: 'Get a workflow instance',
  description:
    'Returns run metadata of a given workflow instance.\n\nMultiple runs can share an instance ID, but only a single run can exist\nin non-terminal state at any given time. Thus, this operation only\nreturns metadata if a run in non-terminal state exists.\n\nTo list all runs for an instance ID, including terminated ones,\nuse the `/internal/workflow-runs` endpoint and filter by `workflow_instance_id`.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.',
  operationId: 'getWorkflowInstance',
  request: {
    params: z.object({
      id: z
        .string()
        .openapi({
          param: {
            name: 'id',
            description: 'ID of the workflow instance',
            in: 'path',
            schema: { type: 'string' },
            required: true,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Workflow run metadata',
      content: {
        'application/json': {
          schema: z
            .object({
              id: z.uuid(),
              parent_id: z.uuid().exactOptional(),
              workflow_name: z.string(),
              workflow_version: z.int32().min(1).max(100),
              workflow_instance_id: z.string().exactOptional(),
              task_queue_name: z.string(),
              status: z.enum([
                'CREATED',
                'RUNNING',
                'SUSPENDED',
                'FAILED',
                'COMPLETED',
                'CANCELLED',
              ]),
              priority: z.int32().min(0).max(100),
              concurrency_key: z.string().exactOptional(),
              labels: z.record(z.string(), z.string()).exactOptional(),
              created_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              updated_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              started_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              completed_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
            })
            .openapi({
              required: [
                'id',
                'workflow_name',
                'workflow_version',
                'task_queue_name',
                'status',
                'priority',
                'created_at',
              ],
            }),
        },
      },
    },
    400: {
      description: 'Bad request',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            })
            .and(
              z
                .object({
                  errors: z.array(
                    z
                      .object({
                        path: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Path to the invalid field in the request' }),
                        value: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'The invalid value' }),
                        message: z
                          .string()
                          .openapi({ description: 'Message explaining the error' }),
                      })
                      .openapi({ required: ['message'] }),
                  ),
                })
                .openapi({ required: ['errors'] }),
            )
            .openapi({ required: ['errors'] }),
          example: {
            type: 'about:blank',
            status: 400,
            title: 'Bad Request',
            detail: 'The request could not be processed because it failed validation.',
            errors: [{ path: 'foo.bar', value: 'baz', message: 'Must be a number' }],
          },
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getInternalWorkflowRunsRoute = createRoute({
  method: 'get',
  path: '/internal/workflow-runs',
  tags: ['Workflows'],
  summary: 'List all workflow runs',
  description:
    'Returns a paginated list of workflow runs.\n\n### Sortable fields\n\nSorting is supported for the for the following fields:\n\n* `id`\n* `created_at`\n* `completed_at`\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.',
  operationId: 'listWorkflowRuns',
  request: {
    query: z.object({
      workflow_name: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'workflow_name',
            description: 'Name of the workflow to filter by. Must be an exact match.',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      workflow_version: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(100),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'workflow_version',
            description: 'Version of the workflow to filter by. Must be an exact match.',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 100 },
            required: false,
          },
        }),
      workflow_instance_id: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'workflow_instance_id',
            description: 'Workflow instance ID to filter by. Must be an exact match.',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      status: z
        .enum(['CREATED', 'RUNNING', 'SUSPENDED', 'FAILED', 'COMPLETED', 'CANCELLED'])
        .exactOptional()
        .openapi({
          param: {
            name: 'status',
            description: 'Status to filter by',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['CREATED', 'RUNNING', 'SUSPENDED', 'FAILED', 'COMPLETED', 'CANCELLED'],
            },
            required: false,
          },
        }),
      label: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().regex(/^[^=]+=.*$/)),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'label',
            description:
              'Filter by label in `key=value` form. Repeat to require multiple labels.\nA run matches only if it carries every supplied label.\nOn duplicate keys the last occurrence wins.',
            in: 'query',
            style: 'form',
            explode: true,
            schema: { type: 'array', items: { type: 'string', pattern: '^[^=]+=.*$' } },
            required: false,
          },
        }),
      created_since: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'created_since',
            description: 'Filter runs created on or after this timestamp.',
            in: 'query',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
              example: 1752209050377,
            },
            required: false,
          },
          description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
          example: 1752209050377,
        }),
      created_before: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'created_before',
            description: 'Filter runs created before this timestamp.',
            in: 'query',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
              example: 1752209050377,
            },
            required: false,
          },
          description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
          example: 1752209050377,
        }),
      completed_since: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'completed_since',
            description: 'Filter runs completed on or after this timestamp.',
            in: 'query',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
              example: 1752209050377,
            },
            required: false,
          },
          description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
          example: 1752209050377,
        }),
      completed_before: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            name: 'completed_before',
            description: 'Filter runs completed before this timestamp.',
            in: 'query',
            schema: {
              type: 'integer',
              format: 'int64',
              description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
              example: 1752209050377,
            },
            required: false,
          },
          description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
          example: 1752209050377,
        }),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      sort_direction: z
        .enum(['ASC', 'DESC'])
        .exactOptional()
        .openapi({
          param: {
            name: 'sort_direction',
            description: 'Direction to sort in.',
            in: 'query',
            schema: { type: 'string', enum: ['ASC', 'DESC'] },
            required: false,
          },
        }),
      sort_by: z
        .string()
        .min(1)
        .max(255)
        .exactOptional()
        .openapi({
          param: {
            name: 'sort_by',
            description:
              'Field to sort by. Refer to the operation description for information about which fields are sortable.',
            in: 'query',
            schema: { type: 'string', minLength: 1, maxLength: 255 },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Paginated list of workflow runs',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({
                        id: z.uuid(),
                        parent_id: z.uuid().exactOptional(),
                        workflow_name: z.string(),
                        workflow_version: z.int32().min(1).max(100),
                        workflow_instance_id: z.string().exactOptional(),
                        task_queue_name: z.string(),
                        status: z.enum([
                          'CREATED',
                          'RUNNING',
                          'SUSPENDED',
                          'FAILED',
                          'COMPLETED',
                          'CANCELLED',
                        ]),
                        priority: z.int32().min(0).max(100),
                        concurrency_key: z.string().exactOptional(),
                        labels: z.record(z.string(), z.string()).exactOptional(),
                        created_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        updated_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        started_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                        completed_at: z
                          .preprocess(
                            (val) =>
                              typeof val === 'number' && Number.isSafeInteger(val)
                                ? BigInt(val)
                                : typeof val === 'string' && /^-?\d+$/.test(val)
                                  ? BigInt(val)
                                  : val,
                            z.int64(),
                          )
                          .exactOptional()
                          .openapi({
                            type: 'integer',
                            format: 'int64',
                            description:
                              'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                            example: 1752209050377,
                          }),
                      })
                      .openapi({
                        required: [
                          'id',
                          'workflow_name',
                          'workflow_version',
                          'task_queue_name',
                          'status',
                          'priority',
                          'created_at',
                        ],
                      }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    400: {
      description: 'Bad Request',
      content: {
        'application/problem+json': {
          schema: z.union([
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    errors: z.array(
                      z
                        .object({
                          path: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'Path to the invalid field in the request' }),
                          value: z
                            .string()
                            .exactOptional()
                            .openapi({ description: 'The invalid value' }),
                          message: z
                            .string()
                            .openapi({ description: 'Message explaining the error' }),
                        })
                        .openapi({ required: ['message'] }),
                    ),
                  })
                  .openapi({ required: ['errors'] }),
              )
              .openapi({ required: ['errors'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              })
              .and(
                z
                  .object({
                    invalid_field: z
                      .string()
                      .openapi({
                        description: 'Name of the field for which sorting is not supported.',
                      }),
                    supported_fields: z
                      .array(z.string())
                      .exactOptional()
                      .openapi({
                        description:
                          "Names of fields for which sorting is supported.\nWhen empty, sorting is explicitly *not* supported.\nWhen absent, sorting may be supported, but no definitive guarantees exist.\nConsult the operation's description.",
                      }),
                  })
                  .openapi({ required: ['invalid_field'] }),
              )
              .openapi({ required: ['invalid_field'] }),
            z
              .object({
                type: z
                  .string()
                  .default('about:blank')
                  .openapi({ description: 'A URI reference that identifies the problem type' }),
                status: z
                  .int32()
                  .min(400)
                  .max(599)
                  .exactOptional()
                  .openapi({
                    example: 500,
                    description:
                      'HTTP status code generated by the origin server for this occurrence of the problem',
                  }),
                title: z
                  .string()
                  .max(255)
                  .openapi({ description: 'Short, human-readable summary of the problem type' }),
                detail: z
                  .string()
                  .max(1024)
                  .openapi({
                    description:
                      'Human-readable explanation specific to this occurrence of the problem',
                  }),
                instance: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'Reference URI that identifies the specific occurrence of the problem',
                  }),
              })
              .openapi({
                description: 'An RFC 9457 problem object.',
                externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
                required: ['type', 'title', 'detail'],
                'x-parent': true,
              }),
          ]),
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getInternalWorkflowRunsIdRoute = createRoute({
  method: 'get',
  path: '/internal/workflow-runs/{id}',
  tags: ['Workflows'],
  summary: 'Get a workflow run',
  description:
    'Returns metadata of a given workflow run.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.',
  operationId: 'getWorkflowRun',
  request: {
    params: z.object({
      id: z
        .uuid()
        .openapi({
          param: {
            name: 'id',
            description: 'ID of the workflow run',
            in: 'path',
            schema: { type: 'string', format: 'uuid' },
            required: true,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Workflow run metadata',
      content: {
        'application/json': {
          schema: z
            .object({
              id: z.uuid(),
              parent_id: z.uuid().exactOptional(),
              workflow_name: z.string(),
              workflow_version: z.int32().min(1).max(100),
              workflow_instance_id: z.string().exactOptional(),
              task_queue_name: z.string(),
              status: z.enum([
                'CREATED',
                'RUNNING',
                'SUSPENDED',
                'FAILED',
                'COMPLETED',
                'CANCELLED',
              ]),
              priority: z.int32().min(0).max(100),
              concurrency_key: z.string().exactOptional(),
              labels: z.record(z.string(), z.string()).exactOptional(),
              created_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              updated_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              started_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
              completed_at: z
                .preprocess(
                  (val) =>
                    typeof val === 'number' && Number.isSafeInteger(val)
                      ? BigInt(val)
                      : typeof val === 'string' && /^-?\d+$/.test(val)
                        ? BigInt(val)
                        : val,
                  z.int64(),
                )
                .exactOptional()
                .openapi({
                  type: 'integer',
                  format: 'int64',
                  description: 'Epoch timestamp in milliseconds since January 1, 1970 UTC.',
                  example: 1752209050377,
                }),
            })
            .openapi({
              required: [
                'id',
                'workflow_name',
                'workflow_version',
                'task_queue_name',
                'status',
                'priority',
                'created_at',
              ],
            }),
        },
      },
    },
    400: {
      description: 'Bad request',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            })
            .and(
              z
                .object({
                  errors: z.array(
                    z
                      .object({
                        path: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Path to the invalid field in the request' }),
                        value: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'The invalid value' }),
                        message: z
                          .string()
                          .openapi({ description: 'Message explaining the error' }),
                      })
                      .openapi({ required: ['message'] }),
                  ),
                })
                .openapi({ required: ['errors'] }),
            )
            .openapi({ required: ['errors'] }),
          example: {
            type: 'about:blank',
            status: 400,
            title: 'Bad Request',
            detail: 'The request could not be processed because it failed validation.',
            errors: [{ path: 'foo.bar', value: 'baz', message: 'Must be a number' }],
          },
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    404: {
      description: 'Not found',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 404,
            title: 'Not Found',
            detail: 'The requested resource could not be found.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})

export const getInternalWorkflowRunsIdEventsRoute = createRoute({
  method: 'get',
  path: '/internal/workflow-runs/{id}/events',
  tags: ['Workflows'],
  summary: 'List all events of a workflow run',
  description:
    'Returns a paginated list of workflow run events, sorted by sequence number.\n\nRequires the `SYSTEM_CONFIGURATION` or `SYSTEM_CONFIGURATION_READ` permission.',
  operationId: 'listWorkflowRunEvents',
  request: {
    params: z.object({
      id: z
        .uuid()
        .openapi({
          param: {
            name: 'id',
            description: 'ID of the workflow run',
            in: 'path',
            schema: { type: 'string', format: 'uuid' },
            required: true,
          },
        }),
    }),
    query: z.object({
      from_sequence_number: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(0),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'from_sequence_number',
            description:
              'Sequence number of the last seen event.\nMay be used to continuously poll for new events.\nCan not be used together with `page_token`.',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 0 },
            required: false,
          },
        }),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional()
        .openapi({
          param: {
            name: 'limit',
            description: 'Maximum number of items to retrieve from the collection',
            in: 'query',
            schema: { type: 'integer', format: 'int32', minimum: 1, maximum: 1000, default: 100 },
            required: false,
          },
        }),
      page_token: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'page_token',
            description: 'Opaque token pointing to a specific position in a collection',
            in: 'query',
            schema: { type: 'string' },
            required: false,
          },
        }),
      sort_direction: z
        .enum(['ASC', 'DESC'])
        .exactOptional()
        .openapi({
          param: {
            name: 'sort_direction',
            description: 'Direction to sort in.',
            in: 'query',
            schema: { type: 'string', enum: ['ASC', 'DESC'] },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Paginated list of workflow run events',
      content: {
        'application/json': {
          schema: z
            .object({
              next_page_token: z
                .string()
                .exactOptional()
                .openapi({
                  description: 'Token to retrieve the next page. Absent when no more items exist.',
                }),
              total: z
                .object({
                  count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'number' && Number.isSafeInteger(val)
                          ? BigInt(val)
                          : typeof val === 'string' && /^-?\d+$/.test(val)
                            ? BigInt(val)
                            : val,
                      z.int64().min(0n),
                    )
                    .openapi({
                      type: 'integer',
                      format: 'int64',
                      minimum: 0,
                      description:
                        'The total number of records across all pages. Might be an exact count, or a lower bound. Refer to the `type` field for the applicable semantics.',
                    }),
                  type: z.enum(['AT_LEAST', 'EXACT']),
                })
                .openapi({ required: ['count', 'type'] }),
            })
            .openapi({ required: ['total'], 'x-parent': true })
            .and(
              z
                .object({
                  items: z.array(
                    z
                      .object({ sequence_number: z.int32(), event: z.looseObject({}) })
                      .openapi({ required: ['sequence_number', 'event'] }),
                  ),
                })
                .openapi({ required: ['items'] }),
            )
            .openapi({ required: ['items'] }),
        },
      },
    },
    400: {
      description: 'Bad request',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            })
            .and(
              z
                .object({
                  errors: z.array(
                    z
                      .object({
                        path: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'Path to the invalid field in the request' }),
                        value: z
                          .string()
                          .exactOptional()
                          .openapi({ description: 'The invalid value' }),
                        message: z
                          .string()
                          .openapi({ description: 'Message explaining the error' }),
                      })
                      .openapi({ required: ['message'] }),
                  ),
                })
                .openapi({ required: ['errors'] }),
            )
            .openapi({ required: ['errors'] }),
          example: {
            type: 'about:blank',
            status: 400,
            title: 'Bad Request',
            detail: 'The request could not be processed because it failed validation.',
            errors: [{ path: 'foo.bar', value: 'baz', message: 'Must be a number' }],
          },
        },
      },
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 401,
            title: 'Unauthorized',
            detail: 'Not authorized to access the requested resource.',
          },
        },
      },
    },
    403: {
      description: 'Forbidden',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
          example: {
            type: 'about:blank',
            status: 403,
            title: 'Forbidden',
            detail: 'Not permitted to access the requested resource.',
          },
        },
      },
    },
    default: {
      description: 'Unexpected error',
      content: {
        'application/problem+json': {
          schema: z
            .object({
              type: z
                .string()
                .default('about:blank')
                .openapi({ description: 'A URI reference that identifies the problem type' }),
              status: z
                .int32()
                .min(400)
                .max(599)
                .exactOptional()
                .openapi({
                  example: 500,
                  description:
                    'HTTP status code generated by the origin server for this occurrence of the problem',
                }),
              title: z
                .string()
                .max(255)
                .openapi({ description: 'Short, human-readable summary of the problem type' }),
              detail: z
                .string()
                .max(1024)
                .openapi({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              instance: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Reference URI that identifies the specific occurrence of the problem',
                }),
            })
            .openapi({
              description: 'An RFC 9457 problem object.',
              externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
              required: ['type', 'title', 'detail'],
              'x-parent': true,
            }),
        },
      },
    },
  },
})
