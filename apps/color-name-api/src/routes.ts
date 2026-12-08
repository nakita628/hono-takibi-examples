import { createRoute, z } from '@hono/zod-openapi'

const ListDescriptionSchema = z
  .object({
    title: z.string().exactOptional().openapi({ description: 'The title of the color name list' }),
    description: z
      .string()
      .exactOptional()
      .openapi({ description: 'A description of the color name list' }),
    url: z
      .string()
      .exactOptional()
      .openapi({ description: 'API endpoint to get the colors of the list' }),
    source: z
      .string()
      .exactOptional()
      .openapi({ description: 'URL to the source of the color name list' }),
    key: z
      .string()
      .exactOptional()
      .openapi({ description: 'Reference key of the color name list in the API' }),
    license: z
      .string()
      .exactOptional()
      .openapi({ description: 'License of the given color name list' }),
    colorCount: z.int().exactOptional().openapi({ description: 'Amount of colors in the list' }),
  })
  .openapi({ required: [] })
  .openapi('ListDescription')

const ColorBasicSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .openapi({ description: 'Name of the closest color relative to the hex value provided' }),
    hex: z
      .string()
      .regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)
      .openapi({ description: 'Hex value of the color (can differ from the requested hex value)' }),
    rgb: z
      .object({
        r: z.int().min(0).max(255),
        g: z.int().min(0).max(255),
        b: z.int().min(0).max(255),
      })
      .openapi({ title: 'RGB', description: 'RGB values', required: ['r', 'g', 'b'] }),
    hsl: z
      .object({
        h: z.number().min(0).max(360),
        s: z.number().min(0).max(100),
        l: z.number().min(0).max(100),
      })
      .openapi({
        title: 'HSL',
        description:
          'HSL values. Saturation and lightness are percentages on a 0-100 scale (e.g., 50% as `50`).',
        required: ['h', 's', 'l'],
      }),
    lab: z
      .object({
        l: z.number().min(0).max(100),
        a: z.number().min(-128).max(127),
        b: z.number().min(-128).max(127),
      })
      .openapi({ title: 'LAB', description: 'LAB values', required: ['l', 'a', 'b'] }),
    luminance: z.number().min(0).openapi({ description: 'Luminance value' }),
    luminanceWCAG: z.number().min(0).openapi({ description: 'Luminance value according to WCAG' }),
    bestContrast: z
      .enum(['black', 'white'])
      .exactOptional()
      .openapi({
        description: "The best contrasting color ('black' or 'white') for text on this color",
      }),
    tagline: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'A one-line description of the color name. Only on colors from the `default`, `bestOf`\nand `short` lists, and only for names that have one. The same taglines are shown on names.color.pizza.\n',
        example: 'Dark ocean depths where the siren songs are all minor keys.',
      }),
    swatchImg: z
      .object({
        svgNamed: z
          .url()
          .openapi({ description: 'URL to SVG representation of the color with the name' }),
        svg: z
          .url()
          .openapi({ description: 'URL to SVG representation of the color without the name' }),
      })
      .openapi({
        title: 'SwatchImage',
        description: 'SVG representation of the color',
        required: ['svgNamed', 'svg'],
      }),
  })
  .openapi({
    title: 'ColorBasic',
    required: ['name', 'hex', 'rgb', 'hsl', 'lab', 'luminance', 'luminanceWCAG', 'swatchImg'],
  })
  .openapi('ColorBasic')

const ColorDescriptionSchema = z
  .object({
    nouns: z
      .array(z.string())
      .openapi({ description: 'Color names, best fit first', example: ['blue', 'navy'] }),
    adjectives: z
      .array(z.string())
      .openapi({
        description: 'Adjectives, the best fit first; the rest are not ranked',
        example: ['deep', 'rich', 'dark', 'dim', 'somber'],
      }),
    meanings: z
      .array(z.string())
      .openapi({
        description: 'Symbolic associations',
        example: ['trust', 'responsibility', 'honesty'],
      }),
    effects: z
      .array(z.string())
      .openapi({
        description: 'Perceptual or behavioral effects',
        example: ['calm', 'reassure', 'signal authority'],
      }),
    usage: z
      .array(z.string())
      .openapi({
        description: 'Contexts, industries and themes the color fits',
        example: ['security', 'finance', 'technology'],
      }),
    temperature: z
      .object({
        value: z.number().openapi({ description: 'Temperature in Kelvin', example: 10000 }),
        descriptive: z.array(z.string()).openapi({ example: ['very cool'] }),
      })
      .openapi({
        title: 'ColorTemperature',
        description: 'The closest correlated color temperature',
        required: ['value', 'descriptive'],
      }),
  })
  .openapi({
    title: 'ColorDescription',
    description:
      'Words describing the requested color (`requestedHex`, not the matched name), from\n[color-description](https://github.com/words/color-description). Only added when\n`description=true`. The dataset is English, and its meanings, effects and usage\nare subjective and written from a western perspective.\n',
    required: ['nouns', 'adjectives', 'meanings', 'effects', 'usage', 'temperature'],
  })
  .openapi('ColorDescription')

const ColorExtensionSchema = z
  .object({
    requestedHex: z
      .string()
      .openapi({ description: 'The hex value that was requested by the user' }),
    distance: z
      .number()
      .openapi({
        description:
          'The distance between the requested hex value and the closest color (0 = exact match)',
      }),
    description: ColorDescriptionSchema.exactOptional(),
  })
  .openapi({ title: 'ColorExtension', required: ['distance', 'requestedHex'] })
  .openapi('ColorExtension')

const ColorSchema = ColorBasicSchema.and(ColorExtensionSchema)
  .openapi({ title: 'Color' })
  .openapi('Color')

const PossibleListsSchema = z
  .enum([
    'default',
    'bestOf',
    'short',
    'wikipedia',
    'french',
    'spanish',
    'german',
    'ridgway',
    'risograph',
    'basic',
    'chineseTraditional',
    'html',
    'japaneseTraditional',
    'leCorbusier',
    'nbsIscc',
    'ntc',
    'osxcrayons',
    'ral',
    'sanzoWadaI',
    'thesaurus',
    'werner',
    'windows',
    'x11',
    'xkcd',
  ])
  .openapi({ description: 'Predefined color lists. Names are case-sensitive.' })
  .openapi('PossibleLists')

const SocketColorResponseSchema = z
  .object({
    paletteTitle: z.string().exactOptional(),
    list: PossibleListsSchema.exactOptional(),
    colors: z.array(ColorBasicSchema).exactOptional(),
  })
  .openapi({ required: [] })
  .openapi('SocketColorResponse')

const ErrorSchema = z
  .object({
    error: z
      .object({ status: z.number().exactOptional(), message: z.string().exactOptional() })
      .exactOptional()
      .openapi({ title: 'ErrorDetails', required: [] }),
  })
  .openapi({
    title: 'Error',
    example: { error: { status: 404, message: 'Not Found' } },
    required: [],
  })
  .openapi('Error')

export const getRoute = createRoute({
  method: 'get',
  path: '/',
  summary: 'Get API metadata and discovery information',
  description:
    'Returns metadata about the API including available endpoints, version information,\nand links to documentation. This endpoint is useful for API discovery and provides\na quick overview of all available endpoints.\n',
  operationId: 'getApiMetadata',
  responses: {
    200: {
      description: 'OK - Returns API metadata',
      content: {
        'application/json': {
          schema: z
            .object({
              name: z.string().exactOptional().openapi({ example: 'Color Name API' }),
              version: z.string().exactOptional().openapi({ example: 'v1' }),
              description: z
                .string()
                .exactOptional()
                .openapi({ example: 'API for getting human-friendly names for hex colors' }),
              endpoints: z
                .object({
                  colors: z
                    .string()
                    .exactOptional()
                    .openapi({ example: '/v1/?values=ff0000,00ff00' }),
                  colorsByPath: z
                    .string()
                    .exactOptional()
                    .openapi({ example: '/v1/ff0000,00ff00' }),
                  names: z.string().exactOptional().openapi({ example: '/v1/names/:query' }),
                  lists: z.string().exactOptional().openapi({ example: '/v1/lists/' }),
                  swatch: z
                    .string()
                    .exactOptional()
                    .openapi({ example: '/v1/swatch/?color=ff0000&name=Red' }),
                  docs: z.string().exactOptional().openapi({ example: '/v1/docs/' }),
                  health: z.string().exactOptional().openapi({ example: '/health' }),
                })
                .exactOptional()
                .openapi({ required: [] }),
              documentation: z.string().exactOptional().openapi({ example: '/openapi.yaml' }),
              source: z
                .string()
                .exactOptional()
                .openapi({ example: 'https://github.com/meodai/color-name-api' }),
            })
            .openapi({ required: [] }),
          example: {
            name: 'Color Name API',
            version: 'v1',
            description: 'API for getting human-friendly names for hex colors',
            endpoints: {
              colors: '/v1/?values=ff0000,00ff00',
              colorsByPath: '/v1/ff0000,00ff00',
              names: '/v1/names/:query',
              lists: '/v1/lists/',
              swatch: '/v1/swatch/?color=ff0000&name=Red',
              docs: '/v1/docs/',
              health: '/health',
            },
            documentation: '/openapi.yaml',
            source: 'https://github.com/meodai/color-name-api',
          },
        },
      },
    },
  },
})

export const getHealthRoute = createRoute({
  method: 'get',
  path: '/health',
  summary: 'Health check endpoint',
  description:
    'Returns the health status of the API. This endpoint is useful for monitoring,\nuptime checks, and load balancer health checks. Always returns a 200 status\nwhen the API is operational.\n',
  operationId: 'healthCheck',
  responses: {
    200: {
      description: 'OK - API is healthy and operational',
      content: {
        'application/json': {
          schema: z
            .object({
              status: z.literal('ok').exactOptional().openapi({ example: 'ok' }),
              timestamp: z.iso
                .datetime({ offset: true })
                .exactOptional()
                .openapi({ example: '2025-12-08T10:30:00.000Z' }),
            })
            .openapi({ required: [] }),
          example: { status: 'ok', timestamp: '2025-12-08T10:30:00.000Z' },
        },
      },
    },
  },
})

export const getV1DocsIndexRoute = createRoute({
  method: 'get',
  path: '/v1/docs/',
  summary: 'Get API Documentation',
  description: 'Serves the static HTML documentation page for the API.',
  operationId: 'getDocumentation',
  responses: {
    200: {
      description: 'OK - Returns the HTML documentation page.',
      content: { 'text/html': { schema: z.string() } },
    },
  },
})

export const getV1IndexRoute = createRoute({
  method: 'get',
  path: '/v1/',
  summary: 'Get color names for specific hex values',
  description:
    "Returns an array of colors from the specified list, with distance calculations \nto show how close each match is to the requested colors. When providing multiple \nvalues, the endpoint will find the closest match for each color.\n\nIf no colors are provided, returns all colors from the specified list.\n\nWhen the server has socket.io enabled, this endpoint will also emit a 'colors' event\nwith the same response data to all connected socket clients.\n",
  operationId: 'getColorNames',
  request: {
    query: z.object({
      list: PossibleListsSchema.openapi({
        param: {
          name: 'list',
          in: 'query',
          description: 'The name of the color name list to use (case-sensitive)',
          schema: { $ref: '#/components/schemas/possibleLists' },
          style: 'form',
          explode: false,
          required: false,
        },
      }).exactOptional(),
      values: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'values',
            in: 'query',
            description:
              'A comma-separated list of hex values (e.g., `FF0000,00FF00` do not include the `#`)',
            schema: { type: 'string' },
            required: false,
          },
        }),
      noduplicates: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            name: 'noduplicates',
            in: 'query',
            description:
              'When true, ensures each color gets a unique name even when colors are similar',
            schema: { type: 'boolean' },
            required: false,
          },
        }),
      goodnamesonly: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            name: 'goodnamesonly',
            in: 'query',
            description: "When true, uses the 'bestOf' list automatically",
            schema: { type: 'boolean' },
            required: false,
          },
        }),
      description: z
        .stringbool()
        .exactOptional()
        .openapi({
          param: {
            name: 'description',
            in: 'query',
            description:
              'When true, adds a `description` object with words describing each requested color.\nIgnored when no `values` are given (full lists).\n',
            schema: { type: 'boolean' },
            required: false,
          },
        }),
    }),
    headers: z.object({
      'X-Referrer': z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'X-Referrer',
            in: 'header',
            description:
              'Custom header for explicit referrer tracking. When provided, this value is used instead of \nstandard referrer headers and is included in socket.io event data. Useful for attribution\nand analytics, especially in environments where standard referrer headers might be stripped.\n',
            required: false,
            schema: { type: 'string' },
            example: 'my-app-name',
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'OK',
      content: {
        'application/json': {
          schema: z
            .object({
              colors: z.array(ColorSchema).exactOptional(),
              paletteTitle: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    'A creatively generated name for the color palette when multiple colors are requested',
                }),
            })
            .openapi({ title: 'ColorResponse', required: [] }),
          example: {
            paletteTitle: 'Ruby Red',
            colors: [
              {
                name: 'Red',
                hex: '#FF0000',
                rgb: { r: 255, g: 0, b: 0 },
                hsl: { h: 0, s: 100, l: 50 },
                lab: { l: 53.24, a: 80.09, b: 67.2 },
                luminance: 0.2126,
                luminanceWCAG: 0.2126,
                bestContrast: 'white',
                tagline: 'Stop sign, fire engine, Valentine heart: the boldest, most vivid red.',
                distance: 0,
                requestedHex: '#FF0000',
                swatchImg: {
                  svgNamed: '/v1/swatch/?color=ff0000&name=Red',
                  svg: '/v1/swatch/?color=ff0000',
                },
              },
            ],
          },
        },
      },
    },
    400: {
      description: 'BAD REQUEST - Invalid list key, invalid hex value or too many colors requested',
      content: {
        'application/json': {
          schema: ErrorSchema,
          examples: {
            invalidList: {
              summary: 'Invalid list key',
              value: {
                error: {
                  status: 400,
                  message:
                    "Invalid or missing list key: 'nonexistent'. Available keys are: default, bestOf, short, ...",
                },
              },
            },
            invalidHex: {
              summary: 'Invalid hex value',
              value: { error: { status: 400, message: "'xyz' is not a valid HEX color" } },
            },
          },
        },
      },
    },
    422: {
      description: 'UNPROCESSABLE ENTITY - Requested more unique colors than available',
      content: {
        'application/json': {
          schema: ErrorSchema,
          example: {
            error: {
              status: 422,
              message:
                'Too many colors requested in unique mode. Requested 1600 colors but only 1500 are available.',
              availableCount: 1500,
              totalCount: 1500,
              requestedCount: 1600,
            },
          },
        },
      },
    },
  },
})

export const getV1NamesIndexRoute = createRoute({
  method: 'get',
  path: '/v1/names/',
  summary: 'Search for colors by name',
  description:
    'Returns colors whose names contain the search string. The search is case-insensitive.\nThe search string must be at least 3 characters long.\n',
  operationId: 'searchColorsByName',
  request: {
    query: z.object({
      name: z
        .string()
        .min(3)
        .exactOptional()
        .openapi({
          param: {
            name: 'name',
            in: 'query',
            description: 'The search term to look for in color names (min 3 characters)',
            schema: { type: 'string', minLength: 3 },
            style: 'form',
            explode: false,
            required: false,
          },
        }),
      list: PossibleListsSchema.openapi({
        param: {
          name: 'list',
          in: 'query',
          description: 'The name of the color name list to search in',
          schema: { $ref: '#/components/schemas/possibleLists' },
          style: 'form',
          explode: false,
          required: false,
        },
      }).exactOptional(),
    }),
  },
  responses: {
    200: {
      description: 'OK',
      content: {
        'application/json': {
          schema: z
            .object({
              colors: z
                .array(ColorBasicSchema)
                .exactOptional()
                .openapi({ description: 'Array of colors matching the search term' }),
            })
            .openapi({ title: 'ColorNameSearchResponse', required: [] }),
        },
      },
    },
    400: {
      description: 'BAD REQUEST - Search term shorter than 3 characters',
      content: {
        'application/json': {
          schema: ErrorSchema,
          example: {
            error: {
              status: 400,
              message: 'the color name you are looking for must be at least 3 characters long.',
            },
          },
        },
      },
    },
  },
})

export const getV1ListsIndexRoute = createRoute({
  method: 'get',
  path: '/v1/lists/',
  summary: 'Get available color name lists',
  description:
    "Returns a list of available color name lists with descriptions and URLs to\nthe color list endpoints. If a specific list key is provided via the 'list' query parameter,\nonly the description for that list will be returned.\n",
  operationId: 'getColorLists',
  request: {
    query: z.object({
      list: PossibleListsSchema.openapi({
        param: {
          name: 'list',
          in: 'query',
          description: 'The name of a specific color name list to retrieve details for',
          required: false,
          schema: { $ref: '#/components/schemas/possibleLists' },
          style: 'form',
          explode: false,
        },
      }).exactOptional(),
    }),
  },
  responses: {
    200: {
      description: 'OK',
      content: {
        'application/json': {
          schema: z
            .xor([
              z
                .object({
                  availableColorNameLists: z
                    .array(z.string())
                    .exactOptional()
                    .openapi({ description: 'Array of all available list keys' }),
                  listDescriptions: z
                    .object({
                      default: ListDescriptionSchema.exactOptional(),
                      bestOf: ListDescriptionSchema.exactOptional(),
                    })
                    .exactOptional()
                    .openapi({
                      title: 'ListDescriptions',
                      description: 'Object containing descriptions for each list',
                      required: [],
                    }),
                })
                .openapi({ title: 'AllColorLists', required: [] }),
              ListDescriptionSchema,
            ])
            .openapi({ title: 'ColorListsResponse' }),
        },
      },
    },
    400: {
      description: 'BAD REQUEST',
      content: {
        'application/json': {
          schema: ErrorSchema,
          example: {
            error: {
              status: 400,
              message:
                "Invalid or missing list key: 'nonexistent'. Available keys are: default, bestOf, short, ...",
            },
          },
        },
      },
    },
    404: { description: 'NOT FOUND', content: { 'application/json': { schema: ErrorSchema } } },
  },
})

export const getV1SwatchIndexRoute = createRoute({
  method: 'get',
  path: '/v1/swatch/',
  summary: 'Generate a color swatch for any color',
  description:
    'Generates an SVG swatch representation of a color. The swatch can include \nthe color name if provided. The SVG is designed to be visually appealing \nand readable across different backgrounds.\n',
  operationId: 'getColorSwatch',
  request: {
    query: z.object({
      color: z
        .string()
        .regex(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)
        .openapi({
          param: {
            name: 'color',
            in: 'query',
            description: "The hex value of the color to retrieve without '#'",
            schema: { type: 'string', pattern: '^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$' },
            style: 'form',
            explode: false,
            required: true,
          },
        }),
      name: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'name',
            in: 'query',
            description: 'The name of the color to display on the swatch',
            schema: { type: 'string' },
            style: 'form',
            explode: false,
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: { description: 'OK', content: { 'image/svg+xml': { schema: z.string() } } },
    400: {
      description: 'BAD REQUEST',
      content: {
        'application/json': {
          schema: ErrorSchema,
          example: {
            error: {
              status: 400,
              message: 'A valid 3 or 6 digit hex color parameter (without #) is required.',
            },
          },
        },
      },
    },
  },
})
