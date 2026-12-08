type AddShare = { recipientDisplayName: string; recipientUserId?: string }
type Error = { message: string }
type ValidationError = Error & { validationErrors: { name: string; message: string | null }[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/index.php/ocm/shares': {
      $post:
        | {
            input: {
              json: {
                shareWith: string
                name: string
                description?: string | null
                providerId: string
                owner: string
                ownerDisplayName?: string | null
                sharedBy?: string | null
                sharedByDisplayName?: string | null
                protocol: {
                  name: string
                  options?: { [key: string]: { [key: string]: unknown } }
                  webdav?: { [key: string]: { [key: string]: unknown } }
                }
                shareType: string
                resourceType: string
              }
            }
            output: AddShare
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                shareWith: string
                name: string
                description?: string | null
                providerId: string
                owner: string
                ownerDisplayName?: string | null
                sharedBy?: string | null
                sharedByDisplayName?: string | null
                protocol: {
                  name: string
                  options?: { [key: string]: { [key: string]: unknown } }
                  webdav?: { [key: string]: { [key: string]: unknown } }
                }
                shareType: string
                resourceType: string
              }
            }
            output: ValidationError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                shareWith: string
                name: string
                description?: string | null
                providerId: string
                owner: string
                ownerDisplayName?: string | null
                sharedBy?: string | null
                sharedByDisplayName?: string | null
                protocol: {
                  name: string
                  options?: { [key: string]: { [key: string]: unknown } }
                  webdav?: { [key: string]: { [key: string]: unknown } }
                }
                shareType: string
                resourceType: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/index.php/ocm/notifications': {
      $post:
        | {
            input: {
              json: {
                notificationType: string
                resourceType?: string | null
                providerId?: string | null
                notification?: { [key: string]: { [key: string]: unknown } } | null
                senderDomain?: string | null
                shareType?: string | null
              }
            }
            output: { [key: string]: { [key: string]: unknown } }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                notificationType: string
                resourceType?: string | null
                providerId?: string | null
                notification?: { [key: string]: { [key: string]: unknown } } | null
                senderDomain?: string | null
                shareType?: string | null
              }
            }
            output: ValidationError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                notificationType: string
                resourceType?: string | null
                providerId?: string | null
                notification?: { [key: string]: { [key: string]: unknown } } | null
                senderDomain?: string | null
                shareType?: string | null
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                notificationType: string
                resourceType?: string | null
                providerId?: string | null
                notification?: { [key: string]: { [key: string]: unknown } } | null
                senderDomain?: string | null
                shareType?: string | null
              }
            }
            output: Error
            outputFormat: 'json'
            status: 501
          }
    }
  },
  '/'
>
export default routes
