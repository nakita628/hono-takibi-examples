declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/': {
      $get:
        | {
            input: { query: { f?: string } }
            output: {
              title?: string
              description?: string
              links: {
                href: string
                rel: string
                type?: string
                hreflang?: string
                title?: string
                length?: number
                templated?: boolean
              }[]
              keywords?: string[]
              provider?: { name?: string; url?: string }
              contact?: {
                email?: string
                phone?: string
                fax?: string
                hours?: string
                instructions?: string
                address?: string
                postalCode?: string
                city?: string
                stateorprovince?: string
                country?: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { f?: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/conformance': {
      $get:
        | { input: {}; output: { conformsTo: string[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/collections': {
      $get:
        | {
            input: { query: { bbox?: number[] | number[]; datetime?: string } }
            output: { links: unknown[]; collections: unknown[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { bbox?: number[] | number[]; datetime?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { bbox?: number[] | number[]; datetime?: string } }
            output: { code: string; description?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { bbox?: number[] | number[]; datetime?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId': {
      $get:
        | {
            input: { param: { collectionId: string } }
            output: {
              links: unknown[]
              id: string
              title?: string
              description?: string
              keywords?: string[]
              extent: {
                spatial?: {
                  bbox: (number[] | number[])[]
                  values?: { x: string[]; y: string[] }
                  crs: string
                  name?: string
                }
                temporal?: {
                  interval: (string | null)[][]
                  values?: (string | null)[]
                  trs: string
                  name?: string
                }
                vertical?: {
                  interval: (string | null)[][]
                  values?: (string | null)[]
                  vrs: string
                  name?: string
                }
                custom?: {
                  id: string
                  interval: (string | null)[][]
                  values?: (string | null)[]
                  reference: string
                }[]
              }
              data_queries: {
                position?: { link?: unknown }
                radius?: { link?: unknown }
                area?: { link?: unknown }
                cube?: { link?: unknown }
                trajectory?: { link?: unknown }
                corridor?: { link?: unknown }
                locations?: { link?: unknown }
                items?: { link?: unknown }
                instances?: { link?: unknown }
              }
              crs: string[]
              output_formats: string[]
              parameter_names: { [key: string]: unknown }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/position': {
      $get:
        | {
            input: { param: { collectionId: string } } & { query: { coords: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & { query: { coords: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & { query: { coords: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & { query: { coords: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & { query: { coords: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & { query: { coords: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & { query: { coords: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/radius': {
      $get:
        | {
            input: { param: { collectionId: string } } & {
              query: { coords: string; within: unknown; 'within-units': string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { coords: string; within: unknown; 'within-units': string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { coords: string; within: unknown; 'within-units': string }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { coords: string; within: unknown; 'within-units': string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { coords: string; within: unknown; 'within-units': string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { coords: string; within: unknown; 'within-units': string }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { coords: string; within: unknown; 'within-units': string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                within: number
                'within-units': string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                within: number
                'within-units': string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                within: number
                'within-units': string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                within: number
                'within-units': string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                within: number
                'within-units': string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                within: number
                'within-units': string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                within: number
                'within-units': string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/area': {
      $get:
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                z?: string
                'parameter-name'?: string
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                limit?: unknown
              }
            }
            output: {
              type: 'Coverage' | 'CoverageCollection' | 'Domain'
              domainType?: string
              coverages?: {
                type: 'Coverage'
                domain: {
                  type: 'Domain'
                  domainType?: string
                  axes:
                    | {
                        x:
                          | { values?: unknown; bounds?: unknown }
                          | { start: number; stop: number; num: number }
                        y: unknown
                        z?: unknown
                        t?: {
                          dataType?: string
                          values: any[]
                          coordinates?: string[]
                          bounds?: any[]
                        } & { values?: unknown; bounds?: unknown }
                      }
                    | {
                        axes?: {
                          composite: { dataType: 'tuple'; values: unknown; coordinates: any }
                          z?: unknown
                        }
                      }
                  referencing?: unknown[]
                }
                ranges: { [key: string]: unknown }
              }[]
              parameters?: { [key: string]: unknown }
              ranges?: {
                [key: string]:
                  | { values?: unknown }
                  | { values?: unknown }
                  | { values?: unknown }
                  | { shape: unknown; axisNames: unknown }
              }
              referencing?: {
                coordinates: string[]
                system:
                  | { calendar: string; timeScale?: string }
                  | {
                      id?: string
                      label?: unknown
                      description?: unknown
                      targetConcept: { id?: string; label: unknown; description?: unknown }
                      identifiers?: {
                        [key: string]: { id?: string; label: unknown; description?: unknown }
                      }
                    }
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                z?: string
                'parameter-name'?: string
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                limit?: unknown
              }
            }
            output: {
              type: 'FeatureCollection'
              features: {
                type: 'Feature'
                geometry:
                  | { type: 'Point'; coordinates: number[] }
                  | { type: 'MultiPoint'; coordinates: number[][] }
                  | {
                      type: 'LineString' | 'LineStringM' | 'LineStringZ' | 'LineStringZM'
                      coordinates: number[][][]
                    }
                  | { type: 'MultiLineString'; coordinates: number[][][] }
                  | { type: 'Polygon'; coordinates: number[][][] }
                  | { type: 'MultiPolygon'; coordinates: number[][][][] }
                  | {
                      type: 'GeometryCollection'
                      geometries: (unknown | unknown | unknown | unknown | unknown | unknown)[]
                    }
                properties: {
                  datetime: string
                  'parameter-name': string[]
                  label: string
                  edrqueryendpoint: string
                }
                id?: string | number
                links?: unknown[]
              }[]
              parameters?: {
                id?: string
                type: 'Parameter'
                description?: { [key: string]: string }
                observedProperty: {
                  id?: string
                  label: unknown
                  description?: unknown
                  categories?: { id: string; label: unknown; description?: unknown }[]
                }
                unit?: unknown | unknown
                categoryEncoding?: { [key: string]: number | number[] }
              }[]
              links?: unknown[]
              timeStamp?: string
              numberMatched?: number
              numberReturned?: number
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                z?: string
                'parameter-name'?: string
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                z?: string
                'parameter-name'?: string
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                z?: string
                'parameter-name'?: string
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                z?: string
                'parameter-name'?: string
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                limit?: unknown
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                z?: string
                'parameter-name'?: string
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                limit?: unknown
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                z?: string
                'parameter-name'?: string
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                limit?: unknown
              }
            }
            output: unknown
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                z?: string
                'parameter-name'?: string
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                'resolution-x'?: string
                'resolution-y'?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/cube': {
      $get:
        | {
            input: { param: { collectionId: string } } & {
              query: { bbox: number[] | number[]; z?: string; 'resolution-z'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { bbox: number[] | number[]; z?: string; 'resolution-z'?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { bbox: number[] | number[]; z?: string; 'resolution-z'?: string }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { bbox: number[] | number[]; z?: string; 'resolution-z'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { bbox: number[] | number[]; z?: string; 'resolution-z'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { bbox: number[] | number[]; z?: string; 'resolution-z'?: string }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              query: { bbox: number[] | number[]; z?: string; 'resolution-z'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string } } & {
              json: {
                bbox: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                bbox: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                bbox: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                bbox: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                bbox: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                bbox: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                bbox: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/trajectory': {
      $get:
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/corridor': {
      $get:
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
              }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              query: {
                coords: string
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
                'resolution-x'?: string
                'resolution-y'?: string
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
                'resolution-x'?: string
                'resolution-y'?: string
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
                'resolution-x'?: string
                'resolution-y'?: string
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
                'resolution-x'?: string
                'resolution-y'?: string
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
                'resolution-x'?: string
                'resolution-y'?: string
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
                'resolution-x'?: string
                'resolution-y'?: string
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              json: {
                coords: string
                z?: string
                datetime?: string
                'parameter-name'?: string[]
                'corridor-width': string
                'width-units': string
                'corridor-height': string
                'height-units': string
                'resolution-x'?: string
                'resolution-y'?: string
                crs?: string
                f?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/items': {
      $get:
        | {
            input: { param: { collectionId: string } }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionId: string } }
            output: string
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox: string; datetime?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox: string; datetime?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox: string; datetime?: string }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox: string; datetime?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox: string; datetime?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox: string; datetime?: string }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox: string; datetime?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/items/:itemId': {
      $get:
        | {
            input: { param: { itemId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { itemId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { itemId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { itemId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { itemId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { itemId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { itemId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string; itemId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; itemId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; itemId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; itemId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; itemId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; itemId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; itemId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/instances': {
      $get:
        | {
            input: { param: { collectionId: string } }
            output: { links: unknown[]; instances: unknown[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/instances/:instanceId/position': {
      $get:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/instances/:instanceId/radius': {
      $get:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/instances/:instanceId/area': {
      $get:
        | {
            input: { param: { instanceId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { instanceId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { instanceId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { instanceId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { instanceId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { instanceId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { instanceId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/instances/:instanceId/cube': {
      $get:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/instances/:instanceId/trajectory': {
      $get:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/instances/:instanceId/corridor': {
      $get:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/locations': {
      $get:
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox?: string; datetime?: string; limit?: number }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox?: string; datetime?: string; limit?: number }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox?: string; datetime?: string; limit?: number }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox?: string; datetime?: string; limit?: number }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox?: string; datetime?: string; limit?: number }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox?: string; datetime?: string; limit?: number }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string } } & {
              json: { bbox?: string; datetime?: string; limit?: number }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/locations/:locationId': {
      $get:
        | {
            input: { param: { locationId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { locationId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { locationId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { locationId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { locationId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { locationId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { locationId: string; collectionId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string; locationId: string } } & {
              json: {
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; locationId: string } } & {
              json: {
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; locationId: string } } & {
              json: {
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; locationId: string } } & {
              json: {
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; locationId: string } } & {
              json: {
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; locationId: string } } & {
              json: {
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; locationId: string } } & {
              json: {
                datetime?: string
                'parameter-name'?: string[]
                crs?: string
                f?: string
                limit?: number
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/instances/:instanceId/locations': {
      $get:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/collections/:collectionId/instances/:instanceId/locations/:locationId': {
      $get:
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
      $post:
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 308
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 413
          }
        | {
            input: { param: { collectionId: string; instanceId: string; locationId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  },
  '/'
>
export default routes
