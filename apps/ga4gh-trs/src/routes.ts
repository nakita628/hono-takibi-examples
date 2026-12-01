import { createRoute, z } from '@hono/zod-openapi'

const ChecksumSchema = z
  .object({
    checksum: z.string().openapi({ description: 'The hex-string encoded checksum for the data. ' }),
    type: z
      .string()
      .openapi({
        description:
          'The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://github.com/ga4gh-discovery/ga4gh-checksum/blob/master/hash-alg.csv[GA4GH Checksum Hash Algorithm Registry].\nOther values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future.',
      }),
  })
  .openapi({ required: ['checksum', 'type'] })
  .openapi('Checksum')

const ToolFileSchema = z
  .object({
    path: z
      .string()
      .exactOptional()
      .openapi({
        description:
          "Relative path of the file.  A descriptor's path can be used with the GA4GH .../{type}/descriptor/{relative_path} endpoint.",
      }),
    file_type: z
      .enum(['TEST_FILE', 'PRIMARY_DESCRIPTOR', 'SECONDARY_DESCRIPTOR', 'CONTAINERFILE', 'OTHER'])
      .exactOptional(),
    checksum: ChecksumSchema.exactOptional(),
  })
  .openapi({ required: [] })
  .openapi('ToolFile')

const ToolClassSchema = z
  .object({
    id: z.string().exactOptional().openapi({ description: 'The unique identifier for the class.' }),
    name: z
      .string()
      .exactOptional()
      .openapi({ description: 'A short friendly name for the class.' }),
    description: z
      .string()
      .exactOptional()
      .openapi({
        description: 'A longer explanation of what this class is and what it can accomplish.',
      }),
  })
  .openapi({
    description:
      'Describes a class (type) of tool allowing us to categorize workflows, tasks, and maybe even other entities (such as services) separately.',
    required: [],
  })
  .openapi('ToolClass')

const ImageTypeSchema = z
  .enum(['Docker', 'Singularity', 'Conda'])
  .openapi({ description: 'Indicates what kind of container is this image is.' })
  .openapi('ImageType')

const ImageDataSchema = z
  .object({
    registry_host: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'A docker registry or a URL to a Singularity registry. Used along with image_name to locate a specific image.',
        example: ['registry.hub.docker.com'],
      }),
    image_name: z
      .string()
      .exactOptional()
      .openapi({
        description: 'Used in conjunction with a registry_url if provided to locate images.',
        example: ['quay.io/seqware/seqware_full/1.1', 'ubuntu:latest'],
      }),
    size: z.int().exactOptional().openapi({ description: 'Size of the container in bytes.' }),
    updated: z
      .string()
      .exactOptional()
      .openapi({ description: 'Last time the container was updated.' }),
    checksum: z
      .array(ChecksumSchema)
      .exactOptional()
      .openapi({
        description:
          'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes.  This exposes the hashcode for specific image versions to verify that the container version pulled is actually the version that was indexed by the registry.',
        example: [
          {
            checksum: '77af4d6b9913e693e8d0b4b294fa62ade6054e6b2f1ffb617ac955dd63fb0182',
            type: 'sha256',
          },
        ],
      }),
    image_type: ImageTypeSchema.exactOptional(),
  })
  .openapi({ description: 'Describes one container image.', required: [] })
  .openapi('ImageData')

const DescriptorTypeSchema = z
  .enum(['CWL', 'WDL', 'NFL', 'GALAXY', 'SMK'])
  .openapi({
    description:
      'The type of descriptor that represents this version of the tool. Note that these files can also include associated Docker/container files  and test parameters that further describe a version of a tool.',
  })
  .openapi('DescriptorType')

const DescriptorTypeVersionSchema = z
  .string()
  .openapi({
    description:
      'The language version for a given descriptor type. The version should correspond to the actual declared version of the descriptor. For example, tools defined in CWL could have a version of `v1.0.2` whereas WDL tools may have a version of `1.0` or `draft-2`',
  })
  .openapi('DescriptorTypeVersion')

const ToolVersionSchema = z
  .object({
    author: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description:
          'Contact information for the author of this version of the tool in the registry. (More complex authorship information is handled by the descriptor).',
      }),
    name: z.string().exactOptional().openapi({ description: 'The name of the version.' }),
    url: z
      .string()
      .openapi({
        description: 'The URL for this tool version in this registry.',
        example: 'http://agora.broadinstitute.org/tools/123456/versions/1',
      }),
    id: z
      .string()
      .openapi({
        description: 'An identifier of the version of this tool for this particular tool registry.',
        example: 'v1',
      }),
    is_production: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          'This version of a tool is guaranteed to not change over time (for example, a  tool built from a tag in git as opposed to a branch). A production quality tool  is required to have a checksum',
      }),
    images: z
      .array(ImageDataSchema)
      .exactOptional()
      .openapi({
        description:
          'All known docker images (and versions/hashes) used by this tool. If the tool has to evaluate any of the docker images strings at runtime, those ones cannot be reported here.',
      }),
    descriptor_type: z
      .array(DescriptorTypeSchema)
      .exactOptional()
      .openapi({ description: 'The type (or types) of descriptors available.' }),
    descriptor_type_version: z
      .record(z.string(), z.array(DescriptorTypeVersionSchema))
      .exactOptional()
      .openapi({
        description:
          'A map providing information about the language versions used in this tool. The keys should be the same values used in the `descriptor_type` field, and the value should be an array of all the language versions used for the given `descriptor_type`. Depending on the `descriptor_type` (e.g. CWL) multiple version values may be used in a single tool.',
        example: '{\n  "WDL": ["1.0", "1.1"],\n  "CWL": ["v1.0.2"],\n  "NFL": ["DSL2"]\n}\n',
      }),
    containerfile: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          'Reports if this tool has a containerfile available. (For Docker-based tools, this would indicate the presence of a Dockerfile)',
      }),
    description: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The description of the tool version. This allows for documentation of a specific tool version as a tool evolves over time.',
      }),
    meta_version: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The version of this tool version in the registry. Iterates when fields like the description, author, etc. are updated.',
      }),
    verified: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          'Reports whether this tool has been verified by a specific organization or individual.',
      }),
    verified_source: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description:
          'Source of metadata that can support a verified tool, such as an email or URL.',
      }),
    signed: z
      .boolean()
      .exactOptional()
      .openapi({ description: 'Reports whether this version of the tool has been signed.' }),
    included_apps: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description: 'An array of IDs for the applications that are stored inside this tool.',
        example: ['https://bio.tools/tool/mytum.de/SNAP2/1', 'https://bio.tools/bioexcel_seqqc'],
      }),
  })
  .openapi({
    description:
      'A tool version describes a particular iteration of a tool as described by a reference to a specific image and/or documents.',
    required: ['url', 'id'],
  })
  .openapi('ToolVersion')

const ToolSchema = z
  .object({
    url: z
      .string()
      .openapi({
        example: 'http://agora.broadinstitute.org/tools/123456',
        description: 'The URL for this tool in this registry.',
      }),
    id: z
      .string()
      .openapi({
        example: 123456,
        description: 'A unique identifier of the tool, scoped to this registry.',
      }),
    aliases: z
      .array(
        z
          .string()
          .openapi({
            example: [
              '630d31c3-381e-488d-b639-ce5d047a0142',
              'dockstore.org:630d31c3-381e-488d-b639-ce5d047a0142',
              'bio.tools:630d31c3-381e-488d-b639-ce5d047a0142',
            ],
          }),
      )
      .exactOptional()
      .openapi({
        description:
          'Support for this parameter is optional for tool registries that support aliases.\nA list of strings that can be used to identify this tool which could be  straight up URLs. \nThis can be used to expose alternative ids (such as GUIDs) for a tool\nfor registries. Can be used to match tools across registries.',
      }),
    organization: z.string().openapi({ description: 'The organization that published the image.' }),
    name: z.string().exactOptional().openapi({ description: 'The name of the tool.' }),
    toolclass: ToolClassSchema,
    description: z
      .string()
      .exactOptional()
      .openapi({ description: 'The description of the tool.' }),
    meta_version: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The version of this tool in the registry. Iterates when fields like the description, author, etc. are updated.',
      }),
    has_checker: z
      .boolean()
      .exactOptional()
      .openapi({ description: 'Whether this tool has a checker tool associated with it.' }),
    checker_url: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Optional url to the checker tool that will exit successfully if this tool produced the expected result given test data.',
      }),
    versions: z
      .array(ToolVersionSchema)
      .openapi({
        description:
          'A list of versions for this tool. For tools with many versions, registries may return only a subset of versions here. Use `/tools/{id}/versions` to retrieve the complete, paginated list of versions.',
      }),
  })
  .openapi({
    description:
      'A tool (or described tool) is defined as a tuple of a descriptor file (which potentially consists of multiple files), a set of container images, and a set of instructions for creating those images.',
    required: ['url', 'id', 'organization', 'toolclass', 'versions'],
  })
  .openapi('Tool')

const DescriptorTypeWithPlainSchema = z
  .enum([
    'CWL',
    'WDL',
    'NFL',
    'GALAXY',
    'SMK',
    'PLAIN_CWL',
    'PLAIN_WDL',
    'PLAIN_NFL',
    'PLAIN_GALAXY',
    'PLAIN_SMK',
  ])
  .openapi({
    description:
      'The output type of the descriptor. Plain types return the raw text while the "non-plain" types return the application/json',
  })
  .openapi('DescriptorTypeWithPlain')

const FileWrapperSchema = z
  .object({
    content: z
      .string()
      .exactOptional()
      .openapi({
        description: 'The content of the file itself. One of url or content is required.',
      }),
    checksum: z
      .array(ChecksumSchema)
      .exactOptional()
      .openapi({
        description:
          'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes. ',
        example: [{ checksum: 'ea2a5db69bd20a42976838790bc29294df3af02b', type: 'sha1' }],
      }),
    image_type: z
      .xor([ImageTypeSchema, DescriptorTypeSchema])
      .exactOptional()
      .openapi({
        description: 'Optionally return additional information on the type of file this is',
      }),
    url: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Optional url to the underlying content, should include version information, and can include a git hash.  Note that this URL should resolve to the raw unwrapped content that would otherwise be available in content. One of url or content is required.',
        example: {
          descriptorfile: {
            url: 'https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/ea2a5db69bd20a42976838790bc29294df3af02b/delly_docker/Delly.cwl',
          },
          containerfile: {
            url: 'https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/c83478829802b4d36374870843821abe1b625a71/delly_docker/Dockerfile',
          },
        },
      }),
  })
  .openapi({
    description:
      'A file provides content for one of\n- A tool descriptor is a metadata document that describes one or more tools.\n- A tool document that describes how to test with one or more sample test\nJSON.\n- A containerfile is a document that describes how to build a particular\ncontainer image. Examples include Dockerfiles for creating Docker images\nand Singularity recipes for Singularity images\n',
    required: [],
  })
  .openapi('FileWrapper')

const ErrorSchema = z
  .object({
    code: z.int32().default(500),
    message: z.string().default('Internal Server Error').exactOptional(),
  })
  .openapi({ required: ['code'] })
  .openapi('Error')

const VersionIdParamsSchema = z
  .string()
  .openapi({
    param: {
      name: 'version_id',
      in: 'path',
      required: true,
      description:
        'An identifier of the tool version, scoped to this registry, for example `v1`. We recommend that versions use semantic versioning https://semver.org/spec/v2.0.0.html  (For example, `1.0.0` instead of `develop`)',
      schema: { type: 'string' },
    },
  })

const TypeParamsSchema = DescriptorTypeWithPlainSchema.openapi({
  param: {
    name: 'type',
    required: true,
    in: 'path',
    description:
      'The output type of the descriptor. Plain types return the bare descriptor while the "non-plain" types return a descriptor wrapped with metadata.',
    schema: { $ref: '#/components/schemas/DescriptorTypeWithPlain' },
  },
})

const IdParamsSchema = z
  .string()
  .openapi({
    param: {
      name: 'id',
      in: 'path',
      required: true,
      description:
        'A unique identifier of the tool, scoped to this registry, for example `123456`.',
      schema: { type: 'string' },
    },
  })

const LimitParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int32(),
  )
  .default(1000)
  .exactOptional()
  .openapi({
    param: {
      name: 'limit',
      in: 'query',
      description: 'Amount of records to return in a given page.',
      schema: { type: 'integer', format: 'int32', default: 1000 },
      required: false,
    },
  })

const OffsetParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      name: 'offset',
      in: 'query',
      description:
        'Start index of paging. Pagination results can be based on numbers or other values chosen by the registry implementor (for example, SHA values). If this exceeds the current result set return an empty set.  If not specified in the request, this will start at the beginning of the results.',
      schema: { type: 'string' },
      required: false,
    },
  })

const IncludeVersionsParamsSchema = z
  .stringbool()
  .default(true)
  .exactOptional()
  .openapi({
    param: {
      name: 'includeVersions',
      in: 'query',
      description:
        'Support for this parameter is optional for tool registries.\nIf false, the `versions` array of each returned tool will be empty. Use `/tools/{id}/versions` to retrieve the versions of a tool. If not specified in the request, versions are included.',
      schema: { type: 'boolean', default: true },
      required: false,
    },
  })

const BEARERSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getServiceInfoRoute = createRoute({
  method: 'get',
  path: '/service-info',
  tags: ['service-info'],
  summary:
    'Show information about this service. It is assumed that removing this endpoint from a URL will result in a valid URL to query against',
  operationId: 'getServiceInfo',
  responses: {
    200: {
      description:
        'A successful operation to request the service information about this running service.',
      content: {
        'application/json': {
          schema: z
            .object({
              id: z
                .string()
                .openapi({
                  description:
                    'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
                  example: 'org.ga4gh.myservice',
                }),
              name: z
                .string()
                .openapi({
                  description: 'Name of this service. Should be human readable.',
                  example: 'My project',
                }),
              type: z
                .object({
                  group: z
                    .string()
                    .openapi({
                      description:
                        "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
                      example: 'org.ga4gh',
                    }),
                  artifact: z
                    .string()
                    .openapi({
                      description:
                        'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
                      example: 'beacon',
                    }),
                  version: z
                    .string()
                    .openapi({
                      description:
                        'Version of the API or specification. GA4GH specifications use semantic versioning.',
                      example: '1.0.0',
                    }),
                })
                .openapi({
                  description: 'Type of a GA4GH service',
                  required: ['group', 'artifact', 'version'],
                }),
              description: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Description of the service. Should be human readable and provide information about the service.',
                  example: 'This service provides...',
                }),
              organization: z
                .object({
                  name: z
                    .string()
                    .openapi({
                      description: 'Name of the organization responsible for the service',
                      example: 'My organization',
                    }),
                  url: z
                    .url()
                    .openapi({
                      description: 'URL of the website of the organization (RFC 3986 format)',
                      example: 'https://example.com',
                    }),
                })
                .openapi({
                  description: 'Organization providing the service',
                  required: ['name', 'url'],
                }),
              contactUrl: z
                .url()
                .exactOptional()
                .openapi({
                  description:
                    'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
                  example: 'mailto:support@example.com',
                }),
              documentationUrl: z
                .url()
                .exactOptional()
                .openapi({
                  description:
                    'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
                  example: 'https://docs.myservice.example.com',
                }),
              createdAt: z.iso
                .datetime({ offset: true })
                .exactOptional()
                .openapi({
                  description:
                    'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
                  example: '2019-06-04T12:58:19Z',
                }),
              updatedAt: z.iso
                .datetime({ offset: true })
                .exactOptional()
                .openapi({
                  description:
                    'Timestamp describing when the service was last updated (RFC 3339 format)',
                  example: '2019-06-04T12:58:19Z',
                }),
              environment: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
                  example: 'test',
                }),
              version: z
                .string()
                .openapi({
                  description:
                    'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
                  example: '1.0.0',
                }),
            })
            .openapi({
              description: 'GA4GH service',
              required: ['id', 'name', 'type', 'organization', 'version'],
            }),
        },
      },
    },
  },
})

export const getToolsIdRoute = createRoute({
  method: 'get',
  path: '/tools/{id}',
  tags: ['GA4GH'],
  summary: 'List one specific tool, acts as an anchor for self references',
  description: 'This endpoint returns one specific tool (which has ToolVersions nested inside it).',
  operationId: 'toolsIdGet',
  request: {
    params: z.object({ id: IdParamsSchema }),
    query: z.object({ includeVersions: IncludeVersionsParamsSchema }),
  },
  responses: {
    200: { description: 'A tool.', content: { 'application/json': { schema: ToolSchema } } },
    404: {
      description: 'The tool can not be found.',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
  security: [{ BEARER: [] }],
})

export const getToolsIdVersionsRoute = createRoute({
  method: 'get',
  path: '/tools/{id}/versions',
  tags: ['GA4GH'],
  summary: 'List versions of a tool',
  description:
    'Returns all versions of the specified tool. Results may be paginated using the offset and limit query parameters.',
  operationId: 'toolsIdVersionsGet',
  request: {
    params: z.object({ id: IdParamsSchema }),
    query: z.object({ offset: OffsetParamsSchema, limit: LimitParamsSchema }),
  },
  responses: {
    200: {
      description: 'An array of tool versions.',
      content: { 'application/json': { schema: z.array(ToolVersionSchema) } },
      headers: z.object({
        next_page: z
          .string()
          .exactOptional()
          .openapi({
            description:
              'A URL that can be used to reach the next page based on the current offset and page record limit.',
            param: { required: false },
          }),
        last_page: z
          .string()
          .exactOptional()
          .openapi({
            description:
              'A URL that can be used to reach the last page based on the current page record limit.',
            param: { required: false },
          }),
        self_link: z
          .string()
          .exactOptional()
          .openapi({
            description: 'A URL that can be used to return to the current page later.',
            param: { required: false },
          }),
        current_offset: z
          .string()
          .exactOptional()
          .openapi({
            description: 'The current start index of the paging used for this result.',
            param: { required: false },
          }),
        current_limit: z
          .int()
          .exactOptional()
          .openapi({
            description: 'The current page record limit used for this result.',
            param: { required: false },
          }),
      }),
    },
  },
  security: [{ BEARER: [] }],
})

export const getToolsIdVersionsVersionIdRoute = createRoute({
  method: 'get',
  path: '/tools/{id}/versions/{version_id}',
  tags: ['GA4GH'],
  summary: 'List one specific tool version, acts as an anchor for self references',
  description: 'This endpoint returns one specific tool version.',
  operationId: 'toolsIdVersionsVersionIdGet',
  request: { params: z.object({ id: IdParamsSchema, version_id: VersionIdParamsSchema }) },
  responses: {
    200: {
      description: 'A tool version.',
      content: { 'application/json': { schema: ToolVersionSchema } },
    },
    404: {
      description: 'The tool can not be found.',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
  security: [{ BEARER: [] }],
})

export const getToolsRoute = createRoute({
  method: 'get',
  path: '/tools',
  tags: ['GA4GH'],
  summary: 'List all tools',
  description:
    'This endpoint returns all tools available or a filtered subset using metadata query parameters.\n',
  operationId: 'toolsGet',
  request: {
    query: z.object({
      id: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'id',
            in: 'query',
            description:
              'A unique identifier of the tool, scoped to this registry, for example `123456`.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      alias: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'alias',
            in: 'query',
            description:
              'Support for this parameter is optional for tool registries that support aliases.\nIf provided will only return entries with the given alias.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      toolClass: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'toolClass',
            in: 'query',
            description: 'Filter tools by the name of the subclass (#/definitions/ToolClass)',
            schema: { type: 'string' },
            required: false,
          },
        }),
      descriptorType: DescriptorTypeSchema.openapi({
        param: {
          name: 'descriptorType',
          in: 'query',
          description: 'Filter tools by the name of the descriptor type',
          schema: { $ref: '#/components/schemas/DescriptorType' },
          required: false,
        },
      }).exactOptional(),
      tags: z
        .preprocess(
          (val) =>
            val === undefined
              ? val
              : (Array.isArray(val) ? val : [val]).flatMap((item) =>
                  typeof item === 'string' ? item.split(',') : [item],
                ),
          z.array(z.string()).min(1),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'tags',
            in: 'query',
            description: 'Filter tools by registry specific tags',
            schema: { type: 'array', items: { type: 'string' }, minItems: 1 },
            explode: false,
            required: false,
          },
        }),
      registry: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'registry',
            in: 'query',
            description: 'The image registry that contains the image.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      organization: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'organization',
            in: 'query',
            description: 'The organization in the registry that published the image.',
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
            description: 'The name of the image.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      toolname: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'toolname',
            in: 'query',
            description: 'The name of the tool.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      description: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'description',
            in: 'query',
            description: 'The description of the tool.',
            schema: { type: 'string' },
            required: false,
          },
        }),
      author: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'author',
            in: 'query',
            description:
              'The author of the tool (TODO a thought occurs, are we assuming that the author of the CWL and the image are the same?).',
            schema: { type: 'string' },
            required: false,
          },
        }),
      checker: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            name: 'checker',
            in: 'query',
            description: 'Return only checker workflows.',
            schema: { type: 'boolean' },
            required: false,
          },
        }),
      includeVersions: IncludeVersionsParamsSchema,
      offset: OffsetParamsSchema,
      limit: LimitParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'An array of Tools that match the filter.',
      content: { 'application/json': { schema: z.array(ToolSchema) } },
      headers: z.object({
        next_page: z
          .string()
          .exactOptional()
          .openapi({
            description:
              'A URL that can be used to reach the next page based on the current offset and page record limit.',
            param: { required: false },
          }),
        last_page: z
          .string()
          .exactOptional()
          .openapi({
            description:
              'A URL that can be used to reach the last page based on the current page record limit.',
            param: { required: false },
          }),
        self_link: z
          .string()
          .exactOptional()
          .openapi({
            description: 'A URL that can be used to return to the current page later.',
            param: { required: false },
          }),
        current_offset: z
          .string()
          .exactOptional()
          .openapi({
            description: 'The current start index of the paging used for this result.',
            param: { required: false },
          }),
        current_limit: z
          .int()
          .exactOptional()
          .openapi({
            description: 'The current page record limit used for this result.',
            param: { required: false },
          }),
      }),
    },
  },
  security: [{ BEARER: [] }],
})

export const getToolsIdVersionsVersionIdTypeDescriptorRoute = createRoute({
  method: 'get',
  path: '/tools/{id}/versions/{version_id}/{type}/descriptor',
  tags: ['GA4GH'],
  summary: 'Get the tool descriptor for the specified tool',
  description:
    'Returns the descriptor for the specified tool (examples include CWL, WDL, Nextflow, Galaxy, or Snakemake documents).',
  operationId: 'toolsIdVersionsVersionIdTypeDescriptorGet',
  request: {
    params: z.object({
      id: IdParamsSchema,
      type: TypeParamsSchema,
      version_id: VersionIdParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'The tool descriptor.',
      content: {
        'application/json': { schema: FileWrapperSchema },
        'text/plain': { schema: z.string() },
      },
    },
    404: {
      description: 'The tool descriptor can not be found.',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
  security: [{ BEARER: [] }],
})

export const getToolsIdVersionsVersionIdTypeDescriptorRelativePathRoute = createRoute({
  method: 'get',
  path: '/tools/{id}/versions/{version_id}/{type}/descriptor/{relative_path}',
  tags: ['GA4GH'],
  summary: 'Get additional tool descriptor files relative to the main file',
  description:
    'Descriptors can often include imports that refer to additional descriptors. This returns additional descriptors for the specified tool in the same or other directories that can be reached as a relative path. This endpoint can be useful for workflow engine implementations like cwltool to programmatically download all the descriptors for a tool and run it. This can optionally include other files described with FileWrappers such as test parameters and containerfiles.',
  operationId: 'toolsIdVersionsVersionIdTypeDescriptorRelativePathGet',
  request: {
    params: z.object({
      id: IdParamsSchema,
      type: TypeParamsSchema,
      version_id: VersionIdParamsSchema,
      relative_path: z
        .string()
        .regex(/.+/)
        .openapi({
          param: {
            name: 'relative_path',
            in: 'path',
            required: true,
            description:
              "A relative path to the additional file (same directory or subdirectories), for example 'foo.cwl' would return a 'foo.cwl' from the same directory as the main descriptor. 'nestedDirectory/foo.cwl' would return the file  from a nested subdirectory.  Unencoded paths such 'sampleDirectory/foo.cwl' should also be allowed.",
            schema: { type: 'string', pattern: '.+' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'The tool descriptor.',
      content: {
        'application/json': { schema: FileWrapperSchema },
        'text/plain': { schema: z.string() },
      },
    },
    404: {
      description: 'The tool can not be output in the specified type.',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
  security: [{ BEARER: [] }],
})

export const getToolsIdVersionsVersionIdTypeTestsRoute = createRoute({
  method: 'get',
  path: '/tools/{id}/versions/{version_id}/{type}/tests',
  tags: ['GA4GH'],
  summary: 'Get a list of test JSONs',
  description:
    'Get a list of test JSONs (these allow you to execute the tool successfully) suitable for use with this descriptor type.',
  operationId: 'toolsIdVersionsVersionIdTypeTestsGet',
  request: {
    params: z.object({
      id: IdParamsSchema,
      type: TypeParamsSchema,
      version_id: VersionIdParamsSchema,
    }),
  },
  responses: {
    200: {
      description: 'The tool test JSON response.',
      content: {
        'application/json': { schema: z.array(FileWrapperSchema) },
        'text/plain': { schema: z.array(FileWrapperSchema) },
      },
    },
    404: {
      description: 'The tool can not be output in the specified type.',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
  security: [{ BEARER: [] }],
})

export const getToolsIdVersionsVersionIdTypeFilesRoute = createRoute({
  method: 'get',
  path: '/tools/{id}/versions/{version_id}/{type}/files',
  tags: ['GA4GH'],
  summary: 'Get a list of objects that contain the relative path and file type',
  description:
    'Get a list of objects that contain the relative path and file type. The descriptors are intended for use with the /tools/{id}/versions/{version_id}/{type}/descriptor/{relative_path} endpoint. Returns a zip file of all files when format=zip is specified.',
  operationId: 'toolsIdVersionsVersionIdTypeFilesGet',
  request: {
    params: z.object({
      id: IdParamsSchema,
      type: DescriptorTypeSchema.openapi({
        param: {
          name: 'type',
          required: true,
          in: 'path',
          description: 'The output type of the descriptor.',
          schema: { $ref: '#/components/schemas/DescriptorType' },
        },
      }),
      version_id: VersionIdParamsSchema,
    }),
    query: z.object({
      format: z
        .literal('zip')
        .exactOptional()
        .openapi({
          param: {
            name: 'format',
            in: 'query',
            required: false,
            description: 'Returns a zip file of all files when format=zip is specified.',
            schema: { type: 'string', enum: ['zip'] },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'The array of File JSON responses.',
      content: {
        'application/json': { schema: z.array(ToolFileSchema) },
        'application/zip': { schema: z.file().openapi({ type: 'string', format: 'binary' }) },
      },
    },
    404: {
      description: 'The tool can not be output in the specified type.',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
  security: [{ BEARER: [] }],
})

export const getToolsIdVersionsVersionIdContainerfileRoute = createRoute({
  method: 'get',
  path: '/tools/{id}/versions/{version_id}/containerfile',
  tags: ['GA4GH'],
  summary: 'Get the container specification(s) for the specified image.',
  description:
    'Returns the container specifications(s) for the specified image. For example, a CWL CommandlineTool can be associated with one specification for a container, a CWL Workflow can be associated with multiple specifications for containers.',
  operationId: 'toolsIdVersionsVersionIdContainerfileGet',
  request: { params: z.object({ id: IdParamsSchema, version_id: VersionIdParamsSchema }) },
  responses: {
    200: {
      description: 'The tool payload.',
      content: { 'application/json': { schema: z.array(FileWrapperSchema) } },
    },
    404: {
      description: 'There are no container specifications for this tool.',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
  security: [{ BEARER: [] }],
})

export const getToolClassesRoute = createRoute({
  method: 'get',
  path: '/toolClasses',
  tags: ['GA4GH'],
  summary: 'List all tool types',
  description: 'This endpoint returns all tool-classes available.\n',
  operationId: 'toolClassesGet',
  responses: {
    200: {
      description: 'A list of potential tool classes.',
      content: { 'application/json': { schema: z.array(ToolClassSchema) } },
    },
  },
  security: [{ BEARER: [] }],
})
