type ToolClass = { id?: string; name?: string; description?: string }
type Checksum = { checksum: string; type: string }
type ImageType = 'Docker' | 'Singularity' | 'Conda'
type ImageData = {
  registry_host?: string
  image_name?: string
  size?: number
  updated?: string
  checksum?: Checksum[]
  image_type?: ImageType
}
type DescriptorType = 'CWL' | 'WDL' | 'NFL' | 'GALAXY' | 'SMK'
type DescriptorTypeVersion = string
type ToolVersion = {
  author?: string[]
  name?: string
  url: string
  id: string
  is_production?: boolean
  images?: ImageData[]
  descriptor_type?: DescriptorType[]
  descriptor_type_version?: { [key: string]: DescriptorTypeVersion[] }
  containerfile?: boolean
  description?: string
  meta_version?: string
  verified?: boolean
  verified_source?: string[]
  signed?: boolean
  included_apps?: string[]
}
type Tool = {
  url: string
  id: string
  aliases?: string[]
  organization: string
  name?: string
  toolclass: ToolClass
  description?: string
  meta_version?: string
  has_checker?: boolean
  checker_url?: string
  versions: ToolVersion[]
}
type Error = { code: number; message?: string }
type DescriptorTypeWithPlain =
  | 'CWL'
  | 'WDL'
  | 'NFL'
  | 'GALAXY'
  | 'SMK'
  | 'PLAIN_CWL'
  | 'PLAIN_WDL'
  | 'PLAIN_NFL'
  | 'PLAIN_GALAXY'
  | 'PLAIN_SMK'
type FileWrapper = {
  content?: string
  checksum?: Checksum[]
  image_type?: ImageType | DescriptorType
  url?: string
}
type ToolFile = {
  path?: string
  file_type?:
    | 'TEST_FILE'
    | 'PRIMARY_DESCRIPTOR'
    | 'SECONDARY_DESCRIPTOR'
    | 'CONTAINERFILE'
    | 'OTHER'
  checksum?: Checksum
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/service-info': {
      $get: {
        input: {}
        output: {
          id: string
          name: string
          type: { group: string; artifact: string; version: string }
          description?: string
          organization: { name: string; url: string }
          contactUrl?: string
          documentationUrl?: string
          createdAt?: string
          updatedAt?: string
          environment?: string
          version: string
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tools/:id': {
      $get:
        | {
            input: { param: { id: string } } & { query: { includeVersions?: string } }
            output: Tool
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { includeVersions?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tools/:id/versions': {
      $get: {
        input: { param: { id: string } } & { query: { offset?: string; limit?: unknown } }
        output: ToolVersion[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tools/:id/versions/:version_id': {
      $get:
        | {
            input: { param: { id: string; version_id: string } }
            output: ToolVersion
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; version_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tools': {
      $get: {
        input: {
          query: {
            id?: string
            alias?: string
            toolClass?: string
            descriptorType?: DescriptorType
            tags?: unknown
            registry?: string
            organization?: string
            name?: string
            toolname?: string
            description?: string
            author?: string
            checker?: string
            includeVersions?: string
            offset?: string
            limit?: unknown
          }
        }
        output: Tool[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/tools/:id/versions/:version_id/:type/descriptor': {
      $get:
        | {
            input: { param: { id: string; type: DescriptorTypeWithPlain; version_id: string } }
            output: FileWrapper
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; type: DescriptorTypeWithPlain; version_id: string } }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string; type: DescriptorTypeWithPlain; version_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tools/:id/versions/:version_id/:type/descriptor/:relative_path': {
      $get:
        | {
            input: {
              param: {
                id: string
                type: DescriptorTypeWithPlain
                version_id: string
                relative_path: string
              }
            }
            output: FileWrapper
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                id: string
                type: DescriptorTypeWithPlain
                version_id: string
                relative_path: string
              }
            }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: {
              param: {
                id: string
                type: DescriptorTypeWithPlain
                version_id: string
                relative_path: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tools/:id/versions/:version_id/:type/tests': {
      $get:
        | {
            input: { param: { id: string; type: DescriptorTypeWithPlain; version_id: string } }
            output: FileWrapper[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; type: DescriptorTypeWithPlain; version_id: string } }
            output: FileWrapper[]
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string; type: DescriptorTypeWithPlain; version_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tools/:id/versions/:version_id/:type/files': {
      $get:
        | {
            input: { param: { id: string; type: DescriptorType; version_id: string } } & {
              query: { format?: 'zip' }
            }
            output: ToolFile[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; type: DescriptorType; version_id: string } } & {
              query: { format?: 'zip' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string; type: DescriptorType; version_id: string } } & {
              query: { format?: 'zip' }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tools/:id/versions/:version_id/containerfile': {
      $get:
        | {
            input: { param: { id: string; version_id: string } }
            output: FileWrapper[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; version_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/toolClasses': { $get: { input: {}; output: ToolClass[]; outputFormat: 'json'; status: 200 } }
  },
  '/'
>
export default routes
