type AccountName = string
type RoleType = string
type Kind = 'variable' | 'policy' | 'user' | 'role' | 'host' | 'host_factory' | 'group' | 'layer'
type ResourceID = string
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/authn/:account/login': {
      $get:
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: unknown
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn-k8s/:service_id/inject_client_cert': {
      $post:
        | {
            input: { param: { service_id: string } } & {
              header: { 'Host-Id-Prefix'?: string; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { service_id: string } } & {
              header: { 'Host-Id-Prefix'?: string; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string } } & {
              header: { 'Host-Id-Prefix'?: string; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string } } & {
              header: { 'Host-Id-Prefix'?: string; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/authn-ldap/:service_id/:account/login': {
      $get:
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn/:account/:login/authenticate': {
      $post:
        | {
            input: { param: { account: AccountName; login: string } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { account: AccountName; login: string } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; login: string } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; login: string } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; login: string } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName; login: string } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn-iam/:service_id/:account/:login/authenticate': {
      $post:
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn-azure/:service_id/:account/:login/authenticate': {
      $post:
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn-gcp/:account/authenticate': {
      $post:
        | {
            input: { param: { account: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn-k8s/:service_id/:account/:login/authenticate': {
      $post:
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn-ldap/:service_id/:account/:login/authenticate': {
      $post:
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { service_id: string; account: AccountName; login: unknown } } & {
              header: { 'Accept-Encoding'?: 'application/json' | 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn-oidc/:service_id/:account/authenticate': {
      $post:
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { id_token?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { id_token?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { id_token?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { id_token?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { id_token?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { service_id: string; account: AccountName } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { id_token?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn-jwt/:service_id/:account/authenticate': {
      $post:
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: { jwt?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn-jwt/:service_id/:account/:id/authenticate': {
      $post:
        | {
            input: { param: { account: AccountName; id: string; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account: AccountName; id: string; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; id: string; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; id: string; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; id: string; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName; id: string; service_id: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn/:account/password': {
      $put:
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/authn/:account/api_key': {
      $put:
        | {
            input: { param: { account: AccountName } } & { query: { role?: RoleType } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account: AccountName } } & { query: { role?: RoleType } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName } } & { query: { role?: RoleType } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName } } & { query: { role?: RoleType } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName } } & { query: { role?: RoleType } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName } } & { query: { role?: RoleType } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/:authenticator/:account': {
      $patch:
        | {
            input: {
              param: {
                authenticator:
                  | 'authn-iam'
                  | 'authn-oidc'
                  | 'authn-ldap'
                  | 'authn-k8s'
                  | 'authn-gcp'
                  | 'authn-azure'
                  | 'authn-jwt'
                account: string
              }
            } & { header: { 'X-Request-Id'?: string } } & { form: { enabled?: boolean } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                authenticator:
                  | 'authn-iam'
                  | 'authn-oidc'
                  | 'authn-ldap'
                  | 'authn-k8s'
                  | 'authn-gcp'
                  | 'authn-azure'
                  | 'authn-jwt'
                account: string
              }
            } & { header: { 'X-Request-Id'?: string } } & { form: { enabled?: boolean } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              param: {
                authenticator:
                  | 'authn-iam'
                  | 'authn-oidc'
                  | 'authn-ldap'
                  | 'authn-k8s'
                  | 'authn-gcp'
                  | 'authn-azure'
                  | 'authn-jwt'
                account: string
              }
            } & { header: { 'X-Request-Id'?: string } } & { form: { enabled?: boolean } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              param: {
                authenticator:
                  | 'authn-iam'
                  | 'authn-oidc'
                  | 'authn-ldap'
                  | 'authn-k8s'
                  | 'authn-gcp'
                  | 'authn-azure'
                  | 'authn-jwt'
                account: string
              }
            } & { header: { 'X-Request-Id'?: string } } & { form: { enabled?: boolean } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              param: {
                authenticator:
                  | 'authn-iam'
                  | 'authn-oidc'
                  | 'authn-ldap'
                  | 'authn-k8s'
                  | 'authn-gcp'
                  | 'authn-azure'
                  | 'authn-jwt'
                account: string
              }
            } & { header: { 'X-Request-Id'?: string } } & { form: { enabled?: boolean } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: {
              param: {
                authenticator:
                  | 'authn-iam'
                  | 'authn-oidc'
                  | 'authn-ldap'
                  | 'authn-k8s'
                  | 'authn-gcp'
                  | 'authn-azure'
                  | 'authn-jwt'
                account: string
              }
            } & { header: { 'X-Request-Id'?: string } } & { form: { enabled?: boolean } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/:authenticator/:service_id/:account': {
      $patch:
        | {
            input: { param: { authenticator: unknown; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { authenticator: unknown; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { authenticator: unknown; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { authenticator: unknown; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { authenticator: unknown; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { authenticator: unknown; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            } & { form: unknown }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/whoami': {
      $get:
        | {
            input: { header: { 'X-Request-Id'?: string } }
            output: {
              client_ip?: string
              user_agent?: string
              account?: string
              username?: string
              token_issued_at?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/:authenticator/:service_id/:account/status': {
      $get:
        | {
            input: { param: { authenticator: string; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { authenticator: string; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { authenticator: string; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { authenticator: string; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { authenticator: string; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { authenticator: string; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
        | {
            input: { param: { authenticator: string; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: unknown
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { authenticator: string; service_id: string; account: string } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 501
          }
    }
  } & {
    '/authn-gcp/:account/status': {
      $get:
        | {
            input: { param: { account: string } } & { header: { 'X-Request-Id'?: string } }
            output: { status: string; error?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account: string } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: string } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account: string } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: string } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: string } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
        | {
            input: { param: { account: string } } & { header: { 'X-Request-Id'?: string } }
            output: unknown
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { account: string } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 501
          }
    }
  } & {
    '/authenticators': {
      $get:
        | {
            input: { header: { 'X-Request-Id'?: string } }
            output: { installed?: string[]; configured?: string[]; enabled?: string[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/health': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 502 }
    }
  } & {
    '/remote_health/:remote': {
      $get:
        | {
            input: { param: { remote: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { remote: string } }; output: {}; outputFormat: string; status: 502 }
    }
  } & {
    '/info': {
      $get: {
        input: {}
        output: {
          authenticators?: { installed?: string[]; configured?: string[]; enabled?: string[] }
          configuration?: { [key: string]: unknown }
          role?: string
          container?: string
          release?: string
          version?: string
          services?: { [key: string]: unknown }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/secrets/:account/:kind/:identifier': {
      $post:
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { expirations?: string }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { expirations?: string }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { expirations?: string }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { expirations?: string }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { expirations?: string }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { expirations?: string }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
      $get:
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { version?: unknown }
            } & { header: { 'X-Request-Id'?: string } }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { version?: unknown }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { version?: unknown }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { version?: unknown }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { version?: unknown }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { version?: unknown }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/secrets': {
      $get:
        | {
            input: { query: { variable_ids: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { variable_ids: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { variable_ids: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { variable_ids: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { variable_ids: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { query: { variable_ids: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 406
          }
        | {
            input: { query: { variable_ids: string } } & {
              header: { 'Accept-Encoding'?: 'base64'; 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/policies/:account/policy/:identifier': {
      $put:
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: { created_roles?: { [key: string]: unknown }; version?: number }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $patch:
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/roles/:account/:kind/:identifier': {
      $get:
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                all?: string
                memberships?: string
                members?: string
                offset?: unknown
                limit?: unknown
                count?: unknown
                search?: string
                graph?: string
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                all?: string
                memberships?: string
                members?: string
                offset?: unknown
                limit?: unknown
                count?: unknown
                search?: string
                graph?: string
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                all?: string
                memberships?: string
                members?: string
                offset?: unknown
                limit?: unknown
                count?: unknown
                search?: string
                graph?: string
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                all?: string
                memberships?: string
                members?: string
                offset?: unknown
                limit?: unknown
                count?: unknown
                search?: string
                graph?: string
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                all?: string
                memberships?: string
                members?: string
                offset?: unknown
                limit?: unknown
                count?: unknown
                search?: string
                graph?: string
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
      $post:
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { members: string; member: RoleType }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { members: string; member: RoleType }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { members: string; member: RoleType }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { members: string; member: RoleType }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { members: string; member: RoleType }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
      $delete:
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { members: string; member: RoleType }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { members: string; member: RoleType }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { members: string; member: RoleType }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { members: string; member: RoleType }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: { members: string; member: RoleType }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/resources': {
      $get:
        | {
            input: {
              query: {
                account?: AccountName
                kind?: Kind
                search?: string
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: unknown[] | { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                account?: AccountName
                kind?: Kind
                search?: string
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                account?: AccountName
                kind?: Kind
                search?: string
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                account?: AccountName
                kind?: Kind
                search?: string
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                account?: AccountName
                kind?: Kind
                search?: string
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: {
              query: {
                account?: AccountName
                kind?: Kind
                search?: string
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/resources/:account': {
      $get:
        | {
            input: { param: { account: AccountName } } & {
              query: {
                kind?: Kind
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account: AccountName } } & {
              query: {
                kind?: Kind
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName } } & {
              query: {
                kind?: Kind
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName } } & {
              query: {
                kind?: Kind
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account: AccountName } } & {
              query: {
                kind?: Kind
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName } } & {
              query: {
                kind?: Kind
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName } } & {
              query: {
                kind?: Kind
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/resources/:account/:kind': {
      $get:
        | {
            input: { param: { account: AccountName; kind: Kind } } & {
              query: {
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account: AccountName; kind: Kind } } & {
              query: {
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; kind: Kind } } & {
              query: {
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; kind: Kind } } & {
              query: {
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account: AccountName; kind: Kind } } & {
              query: {
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; kind: Kind } } & {
              query: {
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName; kind: Kind } } & {
              query: {
                search?: unknown
                offset?: unknown
                limit?: unknown
                count?: unknown
                role?: RoleType
                acting_as?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/resources/:account/:kind/:identifier': {
      $get:
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                permitted_roles?: string
                privilege?: string
                check?: string
                role?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {
              created_at?: string
              id?: string
              owner?: string
              permissions?: { privilege?: string; role?: string; policy?: string }[]
              policy?: string
              annotations?: { name?: string; value?: string; policy?: string }[]
              secrets?: { version?: number; expires_at?: string }[]
              restricted_to?: string[]
              policy_versions?: {
                version?: number
                created_at?: string
                policy_text?: string
                policy_sha256?: string
                finished_at?: string
                client_ip?: string | null
                id?: string
                role?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                permitted_roles?: string
                privilege?: string
                check?: string
                role?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                permitted_roles?: string
                privilege?: string
                check?: string
                role?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                permitted_roles?: string
                privilege?: string
                check?: string
                role?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                permitted_roles?: string
                privilege?: string
                check?: string
                role?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                permitted_roles?: string
                privilege?: string
                check?: string
                role?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              query: {
                permitted_roles?: string
                privilege?: string
                check?: string
                role?: RoleType
              }
            } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/host_factory_tokens': {
      $post:
        | {
            input: { header: { 'X-Request-Id'?: string } } & {
              form: { expiration: string; host_factory: string; count?: number; cidr?: string[] }
            }
            output: { expiration: string; cidr: string[]; token: string }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Request-Id'?: string } } & {
              form: { expiration: string; host_factory: string; count?: number; cidr?: string[] }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { header: { 'X-Request-Id'?: string } } & {
              form: { expiration: string; host_factory: string; count?: number; cidr?: string[] }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { header: { 'X-Request-Id'?: string } } & {
              form: { expiration: string; host_factory: string; count?: number; cidr?: string[] }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { header: { 'X-Request-Id'?: string } } & {
              form: { expiration: string; host_factory: string; count?: number; cidr?: string[] }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { header: { 'X-Request-Id'?: string } } & {
              form: { expiration: string; host_factory: string; count?: number; cidr?: string[] }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/host_factory_tokens/:token': {
      $delete:
        | {
            input: { param: { token: string } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { token: string } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { token: string } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { token: string } } & { header: { 'X-Request-Id'?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/host_factories/hosts': {
      $post:
        | {
            input: { header: { 'X-Request-Id'?: string } } & {
              form: { id: string; annotations?: { [key: string]: unknown } }
            }
            output: {
              created_at: string
              id: string
              owner: string
              permissions: string[]
              annotations: string[]
              api_key: string
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Request-Id'?: string } } & {
              form: { id: string; annotations?: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { header: { 'X-Request-Id'?: string } } & {
              form: { id: string; annotations?: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { header: { 'X-Request-Id'?: string } } & {
              form: { id: string; annotations?: { [key: string]: unknown } }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/public_keys/:account/:kind/:identifier': {
      $get:
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { account: AccountName; kind: Kind; identifier: ResourceID } } & {
              header: { 'X-Request-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/ca/:account/:service_id/sign': {
      $post:
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { Accept?: string; 'X-Request-Id'?: string }
            } & { form: { csr: string; ttl: string } }
            output: { certificate?: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { Accept?: string; 'X-Request-Id'?: string }
            } & { form: { csr: string; ttl: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { Accept?: string; 'X-Request-Id'?: string }
            } & { form: { csr: string; ttl: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { Accept?: string; 'X-Request-Id'?: string }
            } & { form: { csr: string; ttl: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { Accept?: string; 'X-Request-Id'?: string }
            } & { form: { csr: string; ttl: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { Accept?: string; 'X-Request-Id'?: string }
            } & { form: { csr: string; ttl: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { Accept?: string; 'X-Request-Id'?: string }
            } & { form: { csr: string; ttl: string } }
            output: {}
            outputFormat: string
            status: 406
          }
        | {
            input: { param: { account: AccountName; service_id: string } } & {
              header: { Accept?: string; 'X-Request-Id'?: string }
            } & { form: { csr: string; ttl: string } }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  },
  '/'
>
export default routes
