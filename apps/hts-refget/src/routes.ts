import { createRoute, z } from '@hono/zod-openapi'

const AliasSchema = z
  .object({
    alias: z
      .string()
      .openapi({ description: 'Free text alias for a given sequence', example: 'chr1' }),
    naming_authority: z
      .string()
      .openapi({ description: 'Name of the authority, which issued the given alias' }),
  })
  .openapi({
    description: 'Allows the assignment of an identifier or alias to a naming authority',
    required: ['alias', 'naming_authority'],
  })
  .openapi('Alias')

const MetadataSchema = z
  .object({
    metadata: z
      .object({
        id: z
          .string()
          .openapi({
            description: 'Query identifier. Normally the default checksum for a given service',
            example: '6681ac2f62509cfc220d78751b8dc524',
          }),
        md5: z
          .string()
          .openapi({
            description: 'MD5 checksum of the reference sequence',
            example: '6681ac2f62509cfc220d78751b8dc524',
          }),
        trunc512: z
          .string()
          .exactOptional()
          .openapi({
            description:
              'Truncated, to 48 characters, SHA-512 checksum of the reference sequence encoded as a HEX string. No longer a preferred serialisation of the SHA-512',
            example: '959cb1883fc1ca9ae1394ceb475a356ead1ecceff5824ae7',
          }),
        ga4gh: z
          .string()
          .exactOptional()
          .openapi({
            description:
              'A ga4gh identifier used to identify the sequence. This is a   [base64url](defined in RFC4648 §5) representation of the 1st 24 bytes from a SHA-512 digest of normalised sequence. This is the preferred method of  representing the SHA-512 sequence digest.',
            example: 'ga4gh:SQ.aKF498dAxcJAqme6QYQ7EZ07-fiw8Kw2',
          }),
        length: z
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
            description: 'An decimal integer of the length of the reference sequence',
          }),
        aliases: z.array(AliasSchema),
      })
      .exactOptional()
      .openapi({ required: ['id', 'length', 'md5', 'aliases'] }),
  })
  .openapi({ description: 'Holds information about a sequence checksum', required: [] })
  .openapi('Metadata')

const RefgetServiceInfoSchema = z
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
      .openapi({ description: 'Organization providing the service', required: ['name', 'url'] }),
    location: z
      .object({
        type: z
          .literal('Feature')
          .openapi({ description: 'The type of the GeoJSON object which must be `Feature`.' }),
        geometry: z
          .object({
            type: z
              .literal('Point')
              .openapi({
                description:
                  'The type of the GeoJSON geometry which must be `Point` for the context of this service.',
              }),
            coordinates: z
              .array(z.float32())
              .min(2)
              .max(3)
              .openapi({
                description:
                  'An array of 2 (North/latitude, East/longitude) or 3 (North, East, elevation) ordered values (DCMI point scheme).',
                examples: [
                  [47.37, 8.55],
                  [45.97249611, 7.65499738, 4478],
                  [-33.958287, 18.459974],
                ],
              }),
          })
          .openapi({
            description:
              'The geographic point object uses the default units from the [DCMI point scheme](https://www.dublincore.org/specifications/dublin-core/dcmi-point/) and avoids optional representation in non-standard units.',
            required: ['type', 'coordinates'],
          }),
        properties: z
          .looseObject({
            label: z
              .string()
              .openapi({
                examples: [
                  'Gainesville, United States of America',
                  'Zurich, Switzerland',
                  'Str Marasesti 5, 300077 Timisoara, Romania',
                  'Matterhorn',
                ],
              }),
            city: z
              .string()
              .exactOptional()
              .openapi({
                description:
                  'The optional name of the city the point location maps to. It should be considered secondary to the location values in interpreting the geographic location.',
              }),
            country: z
              .string()
              .exactOptional()
              .openapi({
                description:
                  'The optional name of the country the location maps to, for checks and procedural convenience (see notes for `city`).',
                examples: ['Korea, Republic of', 'Rwanda', 'Switzerland'],
              }),
            ISO3166alpha3: z
              .string()
              .exactOptional()
              .openapi({
                description:
                  'The optional [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) code of the country the location maps to.',
                examples: ['KOR', 'RWA', 'CHE'],
              }),
          })
          .openapi({
            description:
              'As an instance of the GeoJSON `properties` object. The parameters provide additional information for the interpretation of the location. Note: the GeoJSON standard does not provide specifications for the content of its `properties` object.',
            required: ['label'],
          }),
      })
      .exactOptional()
      .openapi({
        description:
          "Geographic location of the service, either representing the organization's head node or the location of the service, as an instance of a GeoJSON `feature`.\n\n **Provenance**: [IETF GeoJSON specification](https://tools.ietf.org/html/rfc7946)",
        required: ['type', 'geometry', 'properties'],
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
        description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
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
  })
  .and(
    z
      .object({
        refget: z
          .object({
            circular_supported: z
              .boolean()
              .openapi({
                description: 'Indicates if the service supports circular location queries',
              }),
            subsequence_limit: z
              .preprocess(
                (val) =>
                  typeof val === 'number' && Number.isSafeInteger(val)
                    ? BigInt(val)
                    : typeof val === 'string' && /^-?\d+$/.test(val)
                      ? BigInt(val)
                      : val,
                z.int64(),
              )
              .nullable()
              .exactOptional()
              .openapi({
                type: ['integer', 'null'],
                format: 'int64',
                description:
                  'Maximum length of sequence which may be requested using start and/or end query parameters',
              }),
            algorithms: z.array(
              z
                .string()
                .openapi({
                  description:
                    'An array of strings listing the digest algorithms that are supported',
                  example: ['md5', 'ga4gh'],
                }),
            ),
            identifier_types: z
              .array(
                z
                  .string()
                  .openapi({
                    description:
                      'An array of strings listing the type of name space that are supported',
                    example: ['insdc', 'refseq', 'ensembl'],
                  }),
              )
              .exactOptional(),
          })
          .openapi({ required: ['circular_supported', 'algorithms'] }),
      })
      .openapi({
        description: 'Extended capabilities of refget service-info response object',
        required: ['refget'],
      }),
  )
  .openapi('RefgetServiceInfo')

const BadFormatResponse = {
  description: 'The requested data format is not supported by the endpoint',
}

const NotFoundResponse = { description: 'The requested resource was not found' }

export const getSequenceServiceInfoRoute = createRoute({
  method: 'get',
  path: '/sequence/service-info',
  tags: ['Other'],
  summary: 'Retrieve a summary of features this API deployment supports',
  operationId: 'serviceInfo',
  responses: {
    200: {
      description: 'Display of all known configurations for a service deployment',
      content: { 'application/json': { schema: RefgetServiceInfoSchema } },
    },
    415: BadFormatResponse,
  },
})

export const getSequenceIdRoute = createRoute({
  method: 'get',
  path: '/sequence/{id}',
  tags: ['Sequence'],
  summary: 'Get a sequence from a hash',
  description: 'Retrieve a reference sequence using a hash function\n',
  operationId: 'sequence',
  request: {
    params: z.object({
      id: z
        .string()
        .default('6681ac2f62509cfc220d78751b8dc524')
        .openapi({
          param: {
            in: 'path',
            name: 'id',
            description: 'The identifier to use. Should be a checksum hash identifier',
            required: true,
            schema: { type: 'string', default: '6681ac2f62509cfc220d78751b8dc524' },
          },
        }),
    }),
    query: z.object({
      start: z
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
            in: 'query',
            name: 'start',
            description: 'Request a subsequence of the data (0-based)',
            schema: { type: 'integer', format: 'int32', minimum: 0 },
            required: false,
          },
        }),
      end: z
        .preprocess(
          (val) =>
            typeof val === 'string' &&
            /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
            (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
              ? Number(val)
              : val,
          z.int32().min(1),
        )
        .exactOptional()
        .openapi({
          param: {
            in: 'query',
            name: 'end',
            description: 'Request a subsequence of the data by specifying the end',
            schema: { type: 'integer', format: 'int32', minimum: 1 },
            required: false,
          },
        }),
    }),
    headers: z.object({
      Range: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            in: 'header',
            name: 'Range',
            required: false,
            description:
              "Specify a substring as a single HTTP Range. One byte range is permitted, and is 0-based inclusive. For example, 'Range: bytes=0-9' corresponds to '?start=0&end=10'.",
            schema: { type: 'string' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description:
        'Successful retrieval of sequence. Returned as a single string with no line breaks',
      content: {
        'text/plain': {
          schema: z
            .string()
            .openapi({
              example:
                'MSSPTPPGGQRTLQKRKQGSSQKVAASAPKKNTNSNNSILKIYSDEATGLRVDPLVVLFLAVGFIFSVVALHVISKVAGKLF',
            }),
        },
      },
    },
    206: {
      description: 'Successful retrieval of subsequence as a single string with no line breaks',
    },
    302: { description: 'Redirecting the client where the sequence can be retrieved' },
    303: { description: 'Redirecting the client where the sequence can be retrieved' },
    307: { description: 'Redirecting the client where the sequence can be retrieved' },
    400: { description: 'Invalid input; normally due to range parameter usage' },
    404: { description: 'Sequence was not found' },
    415: BadFormatResponse,
    416: { description: 'Invalid range request specified' },
    501: { description: 'The specified request is not supported by the server' },
  },
})

export const getSequenceIdMetadataRoute = createRoute({
  method: 'get',
  path: '/sequence/{id}/metadata',
  tags: ['Metadata'],
  summary: 'Get reference metadata from a hash',
  description: 'Retrieve a metadata about a reference sequence using a hash identifier',
  operationId: 'metadata',
  request: {
    params: z.object({
      id: z
        .string()
        .default('6681ac2f62509cfc220d78751b8dc524')
        .openapi({
          param: {
            in: 'path',
            name: 'id',
            required: true,
            description: 'The identifier to use. Should be a checksum hash',
            schema: { type: 'string', default: '6681ac2f62509cfc220d78751b8dc524' },
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Successful retrieval of sequence metadata',
      content: { 'application/json': { schema: MetadataSchema } },
    },
    404: { description: 'Sequence hash was not found' },
    415: BadFormatResponse,
  },
})
