type PossibleLists =
  | 'default'
  | 'bestOf'
  | 'short'
  | 'wikipedia'
  | 'french'
  | 'spanish'
  | 'german'
  | 'ridgway'
  | 'risograph'
  | 'basic'
  | 'chineseTraditional'
  | 'html'
  | 'japaneseTraditional'
  | 'leCorbusier'
  | 'nbsIscc'
  | 'ntc'
  | 'osxcrayons'
  | 'ral'
  | 'sanzoWadaI'
  | 'thesaurus'
  | 'werner'
  | 'windows'
  | 'x11'
  | 'xkcd'
type ColorBasic = {
  name: string
  hex: string
  rgb: { r: number; g: number; b: number }
  hsl: { h: number; s: number; l: number }
  lab: { l: number; a: number; b: number }
  luminance: number
  luminanceWCAG: number
  bestContrast?: 'black' | 'white'
  tagline?: string
  swatchImg: { svgNamed: string; svg: string }
}
type ColorDescription = {
  nouns: string[]
  adjectives: string[]
  meanings: string[]
  effects: string[]
  usage: string[]
  temperature: { value: number; descriptive: string[] }
}
type ColorExtension = { requestedHex: string; distance: number; description?: ColorDescription }
type Color = ColorBasic & ColorExtension
type Error = { error?: { status?: number; message?: string } }
type ListDescription = {
  title?: string
  description?: string
  url?: string
  source?: string
  key?: string
  license?: string
  colorCount?: number
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/': {
      $get: {
        input: {}
        output: {
          name?: string
          version?: string
          description?: string
          endpoints?: {
            colors?: string
            colorsByPath?: string
            names?: string
            lists?: string
            swatch?: string
            docs?: string
            health?: string
          }
          documentation?: string
          source?: string
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/health': {
      $get: {
        input: {}
        output: { status?: 'ok'; timestamp?: string }
        outputFormat: 'json'
        status: 200
      }
    }
  } & { '/v1/docs/': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } } } & {
    '/v1/': {
      $get:
        | {
            input: {
              query: {
                list?: PossibleLists
                values?: string
                noduplicates?: string
                goodnamesonly?: string
                description?: string
              }
            } & { header: { 'X-Referrer'?: string } }
            output: { colors?: Color[]; paletteTitle?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                list?: PossibleLists
                values?: string
                noduplicates?: string
                goodnamesonly?: string
                description?: string
              }
            } & { header: { 'X-Referrer'?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                list?: PossibleLists
                values?: string
                noduplicates?: string
                goodnamesonly?: string
                description?: string
              }
            } & { header: { 'X-Referrer'?: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/names/': {
      $get:
        | {
            input: { query: { name?: string; list?: PossibleLists } }
            output: { colors?: ColorBasic[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name?: string; list?: PossibleLists } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/lists/': {
      $get:
        | {
            input: { query: { list?: PossibleLists } }
            output:
              | {
                  availableColorNameLists?: string[]
                  listDescriptions?: { default?: ListDescription; bestOf?: ListDescription }
                }
              | ListDescription
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { list?: PossibleLists } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { list?: PossibleLists } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v1/swatch/': {
      $get:
        | {
            input: { query: { color: string; name?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { color: string; name?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  },
  '/'
>
export default routes
