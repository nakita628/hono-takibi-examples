type OCSMeta = {
  status: string
  statuscode: number
  message?: string
  totalitems?: string
  itemsperpage?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/index.php/apps/federatedfilesharing/createFederatedShare': {
      $post:
        | {
            input: { json: { shareWith: string; token: string; password?: string } }
            output: { remoteUrl: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { shareWith: string; token: string; password?: string } }
            output: { message: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/ocs/v2.php/cloud/shares': {
      $post: {
        input: { header: { 'OCS-APIRequest': string } } & {
          json: {
            remote?: string | null
            token?: string | null
            name?: string | null
            owner?: string | null
            sharedBy?: string | null
            shareWith?: string | null
            remoteId?: string | null
            sharedByFederatedId?: string | null
            ownerFederatedId?: string | null
          }
        }
        output: { ocs: { meta: OCSMeta; data: any } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/ocs/v2.php/cloud/shares/:id/reshare': {
      $post:
        | {
            input: { param: { id: string } } & { header: { 'OCS-APIRequest': string } } & {
              json: { token?: string | null; shareWith?: string | null; remoteId?: bigint | null }
            }
            output: { ocs: { meta: OCSMeta; data: { token: string; remoteId: string } } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'OCS-APIRequest': string } } & {
              json: { token?: string | null; shareWith?: string | null; remoteId?: bigint | null }
            }
            output: { ocs: { meta: OCSMeta; data: any } }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/ocs/v2.php/cloud/shares/:id/permissions': {
      $post:
        | {
            input: { param: { id: string } } & { header: { 'OCS-APIRequest': string } } & {
              json: { token?: string | null; permissions?: bigint | null }
            }
            output: { ocs: { meta: OCSMeta; data: any } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'OCS-APIRequest': string } } & {
              json: { token?: string | null; permissions?: bigint | null }
            }
            output: { ocs: { meta: OCSMeta; data: any } }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/ocs/v2.php/cloud/shares/:id/accept': {
      $post:
        | {
            input: { param: { id: string } } & { header: { 'OCS-APIRequest': string } } & {
              json: { token?: string | null }
            }
            output: { ocs: { meta: OCSMeta; data: any } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'OCS-APIRequest': string } } & {
              json: { token?: string | null }
            }
            output: string
            outputFormat: 'text'
            status: 500
          }
    }
  } & {
    '/ocs/v2.php/cloud/shares/:id/decline': {
      $post: {
        input: { param: { id: string } } & { header: { 'OCS-APIRequest': string } } & {
          json: { token?: string | null }
        }
        output: { ocs: { meta: OCSMeta; data: any } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/ocs/v2.php/cloud/shares/:id/unshare': {
      $post: {
        input: { param: { id: string } } & { header: { 'OCS-APIRequest': string } } & {
          json: { token?: string | null }
        }
        output: { ocs: { meta: OCSMeta; data: any } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/ocs/v2.php/cloud/shares/:id/revoke': {
      $post:
        | {
            input: { param: { id: string } } & { header: { 'OCS-APIRequest': string } } & {
              json: { token?: string | null }
            }
            output: { ocs: { meta: OCSMeta; data: any } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'OCS-APIRequest': string } } & {
              json: { token?: string | null }
            }
            output: { ocs: { meta: OCSMeta; data: any } }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/ocs/v2.php/cloud/shares/:id/move': {
      $post:
        | {
            input: { param: { id: unknown } } & { header: { 'OCS-APIRequest': string } } & {
              json: { token?: string | null; remote?: string | null; remote_id?: string | null }
            }
            output: { ocs: { meta: OCSMeta; data: { remote: string; owner: string } } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { header: { 'OCS-APIRequest': string } } & {
              json: { token?: string | null; remote?: string | null; remote_id?: string | null }
            }
            output: { ocs: { meta: OCSMeta; data: any } }
            outputFormat: 'json'
            status: 400
          }
    }
  },
  '/'
>
export default routes
