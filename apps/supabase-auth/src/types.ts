type GoTrueSecurity = { captcha_token?: string }
type MFAFactorSchema = {
  id?: string
  status?: string
  friendly_name?: string
  factor_type?: string
  webauthn_credential?: string
  phone?: string | null
  created_at?: string
  updated_at?: string
  last_challenged_at?: string | null
}
type IdentitySchema = {
  identity_id?: string
  id?: string
  user_id?: string
  identity_data?: { [key: string]: unknown }
  provider?: string
  last_sign_in_at?: string
  created_at?: string
  updated_at?: string
  email?: string
}
type UserSchema = {
  id?: string
  aud?: string
  role?: string
  email?: string
  email_confirmed_at?: string
  phone?: string
  phone_confirmed_at?: string
  confirmation_sent_at?: string
  confirmed_at?: string
  recovery_sent_at?: string
  new_email?: string
  email_change_sent_at?: string
  new_phone?: string
  phone_change_sent_at?: string
  reauthentication_sent_at?: string
  last_sign_in_at?: string
  app_metadata?: { [key: string]: unknown }
  user_metadata?: { [key: string]: unknown }
  factors?: MFAFactorSchema[]
  identities?: IdentitySchema[]
  banned_until?: string
  created_at?: string
  updated_at?: string
  deleted_at?: string
  is_anonymous?: boolean
}
type AccessTokenResponseSchema = {
  access_token?: string
  refresh_token?: string
  token_type?: string
  expires_in?: number
  expires_at?: number
  weak_password?: { reasons?: ('length' | 'characters' | 'pwned')[]; message?: string }
  user?: UserSchema
}
type ErrorSchema = {
  error?: string
  error_description?: string
  code?: number
  msg?: string
  error_code?: string
  weak_password?: { reasons?: ('length' | 'characters' | 'pwned')[] }
}
type TOTPPhoneChallengeResponse = { id: string; type: 'totp' | 'phone'; expires_at: number }
type PublicKeyCredentialDescriptor = {
  type: 'public-key'
  id: string
  transports?: ('usb' | 'nfc' | 'ble' | 'internal' | 'hybrid')[]
}
type CredentialCreationOptions = {
  rp: { id: string; name: string }
  user: { id: string | string; name: string; displayName: string }
  challenge: string
  pubKeyCredParams: { type: 'public-key'; alg: number }[]
  timeout?: number
  excludeCredentials?: PublicKeyCredentialDescriptor[]
  authenticatorSelection?: {
    authenticatorAttachment?: 'platform' | 'cross-platform'
    requireResidentKey?: boolean
    residentKey?: 'required' | 'preferred' | 'discouraged'
    userVerification?: 'required' | 'preferred' | 'discouraged'
  }
  attestation?: 'none' | 'indirect' | 'direct' | 'enterprise'
  attestationFormats?: string[]
  hints?: ('security-key' | 'client-device' | 'hybrid')[]
  extensions?: { [key: string]: unknown }
}
type CredentialRequestOptions = {
  challenge: string
  timeout?: number
  rpId?: string
  allowCredentials?: PublicKeyCredentialDescriptor[]
  userVerification?: 'required' | 'preferred' | 'discouraged'
  hints?: ('security-key' | 'client-device' | 'hybrid')[]
  extensions?: { [key: string]: unknown }
}
type WebAuthnChallengeResponse = {
  id: string
  type: 'webauthn'
  expires_at?: number
  webauthn:
    | { type: 'create'; credential_options: { publicKey: CredentialCreationOptions } }
    | { type: 'request'; credential_options: { publicKey: CredentialRequestOptions } }
}
type MFARecoveryCodesStatusSchema = {
  id?: string
  type?: string
  total?: number
  remaining?: number
}
type MFARecoveryCodesSchema = {
  id?: string
  type?: string
  friendly_name?: string
  total?: number
  codes?: string[]
}
type SAMLAttributeMappingSchema = { keys?: { [key: string]: unknown } }
type SSOProviderSchema = {
  id?: string
  sso_domains?: { domain?: string }[]
  saml?: {
    entity_id?: string
    metadata_xml?: string
    metadata_url?: string
    attribute_mapping?: SAMLAttributeMappingSchema
    dedicated_scope?: boolean
  }
}
type OAuthClientSchema = {
  client_id?: string
  client_name?: string
  client_secret?: string
  client_type?: 'public' | 'confidential'
  token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
  registration_type?: 'dynamic' | 'manual'
  client_uri?: string
  logo_uri?: string
  redirect_uris?: string[]
  grant_types?: ('authorization_code' | 'refresh_token')[]
  response_types?: 'code'[]
  scope?: string
  created_at?: string
  updated_at?: string
}
type CustomOAuthProviderSchema = {
  id: string
  provider_type: 'oauth2' | 'oidc'
  identifier: string
  name: string
  client_id: string
  client_auth_method?: 'client_secret' | 'private_key_jwt'
  client_assertion_audience?: string
  acceptable_client_ids?: string[]
  scopes?: string[]
  pkce_enabled?: boolean
  attribute_mapping?: { [key: string]: unknown }
  custom_claims_allowlist?: string[]
  authorization_params?: { [key: string]: string }
  enabled?: boolean
  email_optional?: boolean
  issuer?: string
  discovery_url?: string
  skip_nonce_check?: boolean
  authorization_url?: string
  token_url?: string
  userinfo_url?: string
  jwks_uri?: string
  created_at?: string
  updated_at?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/token': {
      $post:
        | {
            input: {
              query: { grant_type: 'password' | 'refresh_token' | 'id_token' | 'pkce' | 'web3' }
            } & {
              json: {
                refresh_token?: string
                password?: string
                email?: string
                phone?: string
                id_token?: string
                access_token?: string
                nonce?: string
                provider?: 'google' | 'apple' | 'azure' | 'facebook' | 'keycloak'
                client_id?: string
                issuer?: string
                gotrue_meta_security?: GoTrueSecurity
                auth_code?: string
                code_verifier?: string
                message?: string
                signature?: string
                chain?: 'solana' | 'ethereum'
              }
            }
            output: AccessTokenResponseSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { grant_type: 'password' | 'refresh_token' | 'id_token' | 'pkce' | 'web3' }
            } & {
              json: {
                refresh_token?: string
                password?: string
                email?: string
                phone?: string
                id_token?: string
                access_token?: string
                nonce?: string
                provider?: 'google' | 'apple' | 'azure' | 'facebook' | 'keycloak'
                client_id?: string
                issuer?: string
                gotrue_meta_security?: GoTrueSecurity
                auth_code?: string
                code_verifier?: string
                message?: string
                signature?: string
                chain?: 'solana' | 'ethereum'
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { grant_type: 'password' | 'refresh_token' | 'id_token' | 'pkce' | 'web3' }
            } & {
              json: {
                refresh_token?: string
                password?: string
                email?: string
                phone?: string
                id_token?: string
                access_token?: string
                nonce?: string
                provider?: 'google' | 'apple' | 'azure' | 'facebook' | 'keycloak'
                client_id?: string
                issuer?: string
                gotrue_meta_security?: GoTrueSecurity
                auth_code?: string
                code_verifier?: string
                message?: string
                signature?: string
                chain?: 'solana' | 'ethereum'
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { grant_type: 'password' | 'refresh_token' | 'id_token' | 'pkce' | 'web3' }
            } & {
              json: {
                refresh_token?: string
                password?: string
                email?: string
                phone?: string
                id_token?: string
                access_token?: string
                nonce?: string
                provider?: 'google' | 'apple' | 'azure' | 'facebook' | 'keycloak'
                client_id?: string
                issuer?: string
                gotrue_meta_security?: GoTrueSecurity
                auth_code?: string
                code_verifier?: string
                message?: string
                signature?: string
                chain?: 'solana' | 'ethereum'
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { grant_type: 'password' | 'refresh_token' | 'id_token' | 'pkce' | 'web3' }
            } & {
              json: {
                refresh_token?: string
                password?: string
                email?: string
                phone?: string
                id_token?: string
                access_token?: string
                nonce?: string
                provider?: 'google' | 'apple' | 'azure' | 'facebook' | 'keycloak'
                client_id?: string
                issuer?: string
                gotrue_meta_security?: GoTrueSecurity
                auth_code?: string
                code_verifier?: string
                message?: string
                signature?: string
                chain?: 'solana' | 'ethereum'
              }
            }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: { grant_type: 'password' | 'refresh_token' | 'id_token' | 'pkce' | 'web3' }
            } & {
              json: {
                refresh_token?: string
                password?: string
                email?: string
                phone?: string
                id_token?: string
                access_token?: string
                nonce?: string
                provider?: 'google' | 'apple' | 'azure' | 'facebook' | 'keycloak'
                client_id?: string
                issuer?: string
                gotrue_meta_security?: GoTrueSecurity
                auth_code?: string
                code_verifier?: string
                message?: string
                signature?: string
                chain?: 'solana' | 'ethereum'
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/logout': {
      $post:
        | {
            input: { query: { scope?: 'global' | 'local' | 'others' } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { query: { scope?: 'global' | 'local' | 'others' } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/verify': {
      $get: {
        input: {
          query: {
            token: string
            type: 'signup' | 'invite' | 'recovery' | 'magiclink' | 'email_change'
            redirect_to?: string
          }
        }
        output: {}
        outputFormat: string
        status: 302
      }
      $post:
        | {
            input: {
              json: {
                type?:
                  | 'signup'
                  | 'recovery'
                  | 'invite'
                  | 'magiclink'
                  | 'email_change'
                  | 'sms'
                  | 'phone_change'
                token?: string
                token_hash?: string
                email?: string
                phone?: string
                redirect_to?: string
              }
            }
            output: AccessTokenResponseSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                type?:
                  | 'signup'
                  | 'recovery'
                  | 'invite'
                  | 'magiclink'
                  | 'email_change'
                  | 'sms'
                  | 'phone_change'
                token?: string
                token_hash?: string
                email?: string
                phone?: string
                redirect_to?: string
              }
            }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/authorize': {
      $get: {
        input: {
          query: {
            provider: string
            scopes: string
            invite_token?: string
            redirect_to?: string
            code_challenge_method?: 'plain' | 's256'
          }
        }
        output: {}
        outputFormat: string
        status: 302
      }
    }
  } & {
    '/signup': {
      $post:
        | {
            input: {
              json: {
                email?: string
                phone?: string
                channel?: 'sms' | 'whatsapp'
                password?: string
                data?: { [key: string]: unknown }
                code_challenge?: string
                code_challenge_method?: 'plain' | 's256'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: AccessTokenResponseSchema | UserSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                email?: string
                phone?: string
                channel?: 'sms' | 'whatsapp'
                password?: string
                data?: { [key: string]: unknown }
                code_challenge?: string
                code_challenge_method?: 'plain' | 's256'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                email?: string
                phone?: string
                channel?: 'sms' | 'whatsapp'
                password?: string
                data?: { [key: string]: unknown }
                code_challenge?: string
                code_challenge_method?: 'plain' | 's256'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/recover': {
      $post:
        | {
            input: {
              json: {
                email: string
                code_challenge?: string
                code_challenge_method?: 'plain' | 's256'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                email: string
                code_challenge?: string
                code_challenge_method?: 'plain' | 's256'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                email: string
                code_challenge?: string
                code_challenge_method?: 'plain' | 's256'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              json: {
                email: string
                code_challenge?: string
                code_challenge_method?: 'plain' | 's256'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/resend': {
      $post:
        | {
            input: {
              json: {
                email?: string
                phone?: string
                type?: 'signup' | 'email_change' | 'sms' | 'phone_change'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: { message_id?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                email?: string
                phone?: string
                type?: 'signup' | 'email_change' | 'sms' | 'phone_change'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                email?: string
                phone?: string
                type?: 'signup' | 'email_change' | 'sms' | 'phone_change'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              json: {
                email?: string
                phone?: string
                type?: 'signup' | 'email_change' | 'sms' | 'phone_change'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/magiclink': {
      $post:
        | {
            input: {
              json: {
                email: string
                data?: { [key: string]: unknown }
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                email: string
                data?: { [key: string]: unknown }
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                email: string
                data?: { [key: string]: unknown }
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              json: {
                email: string
                data?: { [key: string]: unknown }
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/otp': {
      $post:
        | {
            input: {
              json: {
                email?: string
                phone?: string
                channel?: 'sms' | 'whatsapp'
                create_user?: boolean
                data?: { [key: string]: unknown }
                code_challenge_method?: 's256' | 'plain'
                code_challenge?: string
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: { message_id?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                email?: string
                phone?: string
                channel?: 'sms' | 'whatsapp'
                create_user?: boolean
                data?: { [key: string]: unknown }
                code_challenge_method?: 's256' | 'plain'
                code_challenge?: string
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                email?: string
                phone?: string
                channel?: 'sms' | 'whatsapp'
                create_user?: boolean
                data?: { [key: string]: unknown }
                code_challenge_method?: 's256' | 'plain'
                code_challenge?: string
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              json: {
                email?: string
                phone?: string
                channel?: 'sms' | 'whatsapp'
                create_user?: boolean
                data?: { [key: string]: unknown }
                code_challenge_method?: 's256' | 'plain'
                code_challenge?: string
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/user': {
      $get: { input: {}; output: UserSchema; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: {
              json: {
                email?: string
                phone?: string
                password?: string
                nonce?: string
                data?: { [key: string]: unknown }
                app_metadata?: { [key: string]: unknown }
                channel?: 'sms' | 'whatsapp'
              }
            }
            output: UserSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                email?: string
                phone?: string
                password?: string
                nonce?: string
                data?: { [key: string]: unknown }
                app_metadata?: { [key: string]: unknown }
                channel?: 'sms' | 'whatsapp'
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                email?: string
                phone?: string
                password?: string
                nonce?: string
                data?: { [key: string]: unknown }
                app_metadata?: { [key: string]: unknown }
                channel?: 'sms' | 'whatsapp'
              }
            }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/user/identities/authorize': {
      $get: {
        input: {
          query: {
            provider: string
            scopes: string
            redirect_to?: string
            code_challenge_method?: 'plain' | 's256'
          }
        }
        output: {}
        outputFormat: string
        status: 302
      }
    }
  } & {
    '/user/identities/:identityId': {
      $delete:
        | {
            input: { param: { identityId: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { identityId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { identityId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { identityId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { identityId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/user/oauth/grants': {
      $get:
        | {
            input: {}
            output: {
              client?: { id?: string; name?: string; uri?: string; logo_uri?: string }
              scopes?: string[]
              granted_at?: string
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: ErrorSchema; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorSchema; outputFormat: 'json'; status: 403 }
      $delete:
        | { input: { query: { client_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { query: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/reauthenticate': {
      $post:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorSchema; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { code?: number; msg?: string }; outputFormat: 'json'; status: 429 }
    }
  } & {
    '/factors': {
      $post:
        | {
            input: {
              json: {
                factor_type: 'totp' | 'phone' | 'webauthn'
                friendly_name?: string
                issuer?: string
                phone?: string
              }
            }
            output: {
              id?: string
              type?: 'totp' | 'phone' | 'webauthn'
              totp?: { qr_code?: string; secret?: string; uri?: string }
              phone?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                factor_type: 'totp' | 'phone' | 'webauthn'
                friendly_name?: string
                issuer?: string
                phone?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/factors/:factorId/challenge': {
      $post:
        | {
            input: { param: { factorId: string } } & { json: { channel?: 'sms' | 'whatsapp' } }
            output: TOTPPhoneChallengeResponse | WebAuthnChallengeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { factorId: string } } & { json: { channel?: 'sms' | 'whatsapp' } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { factorId: string } } & { json: { channel?: 'sms' | 'whatsapp' } }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/factors/:factorId/verify': {
      $post:
        | {
            input: { param: { factorId: string } } & {
              json: {
                challenge_id: string
                code?: string
                webauthn?: {
                  type: 'create' | 'request'
                  credential_response: { [key: string]: unknown }
                }
              }
            }
            output: AccessTokenResponseSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { factorId: string } } & {
              json: {
                challenge_id: string
                code?: string
                webauthn?: {
                  type: 'create' | 'request'
                  credential_response: { [key: string]: unknown }
                }
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { factorId: string } } & {
              json: {
                challenge_id: string
                code?: string
                webauthn?: {
                  type: 'create' | 'request'
                  credential_response: { [key: string]: unknown }
                }
              }
            }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/factors/:factorId': {
      $delete:
        | {
            input: { param: { factorId: string } }
            output: { id?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { factorId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { factorId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/factors/recovery-codes': {
      $get:
        | { input: {}; output: MFARecoveryCodesStatusSchema; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorSchema; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorSchema; outputFormat: 'json'; status: 404 }
      $post:
        | {
            input: { json: { friendly_name?: string } }
            output: MFARecoveryCodesSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { friendly_name?: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { friendly_name?: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { friendly_name?: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | { input: {}; output: { id?: string }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorSchema; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorSchema; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorSchema; outputFormat: 'json'; status: 422 }
    }
  } & {
    '/factors/recovery-codes/verify': {
      $post:
        | {
            input: { json: { code: string } }
            output: AccessTokenResponseSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { code: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { code: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { code: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: { code: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/factors/recovery-codes/regenerate': {
      $post:
        | { input: {}; output: MFARecoveryCodesSchema; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorSchema; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorSchema; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorSchema; outputFormat: 'json'; status: 422 }
    }
  } & {
    '/callback': {
      $get: { input: {}; output: {}; outputFormat: string; status: 302 }
      $post: { input: {}; output: {}; outputFormat: string; status: 302 }
    }
  } & {
    '/sso': {
      $post:
        | {
            input: {
              json: {
                domain?: string
                provider_id?: string
                redirect_to?: string
                skip_http_redirect?: boolean
                code_challenge?: string
                code_challenge_method?: 'plain' | 's256'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: { url?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                domain?: string
                provider_id?: string
                redirect_to?: string
                skip_http_redirect?: boolean
                code_challenge?: string
                code_challenge_method?: 'plain' | 's256'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: {}
            outputFormat: string
            status: 303
          }
        | {
            input: {
              json: {
                domain?: string
                provider_id?: string
                redirect_to?: string
                skip_http_redirect?: boolean
                code_challenge?: string
                code_challenge_method?: 'plain' | 's256'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                domain?: string
                provider_id?: string
                redirect_to?: string
                skip_http_redirect?: boolean
                code_challenge?: string
                code_challenge_method?: 'plain' | 's256'
                gotrue_meta_security?: GoTrueSecurity
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/saml/metadata': {
      $get: {
        input: { query: { download?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/saml/acs': {
      $post:
        | {
            input: {
              query: { RelayState?: string | string; SAMLArt?: string; SAMLResponse?: string }
            }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: {
              query: { RelayState?: string | string; SAMLArt?: string; SAMLResponse?: string }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { RelayState?: string | string; SAMLArt?: string; SAMLResponse?: string }
            }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/invite': {
      $post:
        | {
            input: { json: { email: string; data?: { [key: string]: unknown } } }
            output: UserSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { email: string; data?: { [key: string]: unknown } } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { email: string; data?: { [key: string]: unknown } } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/admin/generate_link': {
      $post:
        | {
            input: {
              json: {
                type:
                  | 'magiclink'
                  | 'signup'
                  | 'recovery'
                  | 'email_change_current'
                  | 'email_change_new'
                email: string
                new_email?: string
                password?: string
                data?: { [key: string]: unknown }
                redirect_to?: string
              }
            }
            output: {
              action_link?: string
              email_otp?: string
              hashed_token?: string
              verification_type?: string
              redirect_to?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                type:
                  | 'magiclink'
                  | 'signup'
                  | 'recovery'
                  | 'email_change_current'
                  | 'email_change_new'
                email: string
                new_email?: string
                password?: string
                data?: { [key: string]: unknown }
                redirect_to?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                type:
                  | 'magiclink'
                  | 'signup'
                  | 'recovery'
                  | 'email_change_current'
                  | 'email_change_new'
                email: string
                new_email?: string
                password?: string
                data?: { [key: string]: unknown }
                redirect_to?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                type:
                  | 'magiclink'
                  | 'signup'
                  | 'recovery'
                  | 'email_change_current'
                  | 'email_change_new'
                email: string
                new_email?: string
                password?: string
                data?: { [key: string]: unknown }
                redirect_to?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                type:
                  | 'magiclink'
                  | 'signup'
                  | 'recovery'
                  | 'email_change_current'
                  | 'email_change_new'
                email: string
                new_email?: string
                password?: string
                data?: { [key: string]: unknown }
                redirect_to?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                type:
                  | 'magiclink'
                  | 'signup'
                  | 'recovery'
                  | 'email_change_current'
                  | 'email_change_new'
                email: string
                new_email?: string
                password?: string
                data?: { [key: string]: unknown }
                redirect_to?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/admin/audit': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: {
              id?: string
              payload?: {
                actor_id?: string
                actor_via_sso?: boolean
                actor_username?: string
                actor_name?: string
                traits?: { [key: string]: unknown }
                action?: string
                log_type?: string
              }
              created_at?: string
              ip_address?: string
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/admin/users': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: { aud?: string; users?: UserSchema[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/admin/users/:userId': {
      $get:
        | {
            input: { param: { userId: string } }
            output: UserSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { userId: string } } & { json: UserSchema }
            output: UserSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { json: UserSchema }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { json: UserSchema }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & { json: UserSchema }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { userId: string } } & { json: { should_soft_delete?: boolean } }
            output: {}
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { json: { should_soft_delete?: boolean } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { json: { should_soft_delete?: boolean } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & { json: { should_soft_delete?: boolean } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/admin/users/:userId/factors': {
      $get:
        | {
            input: { param: { userId: string } }
            output: MFAFactorSchema[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/admin/users/:userId/factors/:factorId': {
      $put:
        | {
            input: { param: { userId: string; factorId: string } } & {
              json: { [key: string]: unknown }
            }
            output: MFAFactorSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; factorId: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; factorId: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string; factorId: string } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { userId: string; factorId: string } }
            output: MFAFactorSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; factorId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; factorId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string; factorId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/admin/sso/providers': {
      $get: {
        input: {}
        output: { items?: SSOProviderSchema[] }
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: {
              json: {
                type: 'saml'
                metadata_url?: string
                metadata_xml?: string
                domains?: string[]
                attribute_mapping?: SAMLAttributeMappingSchema
                dedicated_scope?: boolean
              }
            }
            output: SSOProviderSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                type: 'saml'
                metadata_url?: string
                metadata_xml?: string
                domains?: string[]
                attribute_mapping?: SAMLAttributeMappingSchema
                dedicated_scope?: boolean
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                type: 'saml'
                metadata_url?: string
                metadata_xml?: string
                domains?: string[]
                attribute_mapping?: SAMLAttributeMappingSchema
                dedicated_scope?: boolean
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                type: 'saml'
                metadata_url?: string
                metadata_xml?: string
                domains?: string[]
                attribute_mapping?: SAMLAttributeMappingSchema
                dedicated_scope?: boolean
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/admin/sso/providers/:ssoProviderId': {
      $get:
        | {
            input: { param: { ssoProviderId: string } }
            output: SSOProviderSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ssoProviderId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ssoProviderId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ssoProviderId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { ssoProviderId: string } } & {
              json: {
                metadata_url?: string
                metadata_xml?: string
                domains?: string[]
                attribute_mapping?: SAMLAttributeMappingSchema
              }
            }
            output: SSOProviderSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ssoProviderId: string } } & {
              json: {
                metadata_url?: string
                metadata_xml?: string
                domains?: string[]
                attribute_mapping?: SAMLAttributeMappingSchema
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ssoProviderId: string } } & {
              json: {
                metadata_url?: string
                metadata_xml?: string
                domains?: string[]
                attribute_mapping?: SAMLAttributeMappingSchema
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ssoProviderId: string } } & {
              json: {
                metadata_url?: string
                metadata_xml?: string
                domains?: string[]
                attribute_mapping?: SAMLAttributeMappingSchema
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ssoProviderId: string } } & {
              json: {
                metadata_url?: string
                metadata_xml?: string
                domains?: string[]
                attribute_mapping?: SAMLAttributeMappingSchema
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { ssoProviderId: string } }
            output: SSOProviderSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ssoProviderId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ssoProviderId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ssoProviderId: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/admin/oauth/clients': {
      $get:
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: { clients?: OAuthClientSchema[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { page?: unknown; per_page?: unknown } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: {
              json: {
                client_name: string
                client_uri?: string
                logo_uri?: string
                redirect_uris: string[]
                client_type?: 'public' | 'confidential'
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
                grant_types?: ('authorization_code' | 'refresh_token')[]
                response_types?: 'code'[]
                scope?: string
              }
            }
            output: OAuthClientSchema
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                client_name: string
                client_uri?: string
                logo_uri?: string
                redirect_uris: string[]
                client_type?: 'public' | 'confidential'
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
                grant_types?: ('authorization_code' | 'refresh_token')[]
                response_types?: 'code'[]
                scope?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                client_name: string
                client_uri?: string
                logo_uri?: string
                redirect_uris: string[]
                client_type?: 'public' | 'confidential'
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
                grant_types?: ('authorization_code' | 'refresh_token')[]
                response_types?: 'code'[]
                scope?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                client_name: string
                client_uri?: string
                logo_uri?: string
                redirect_uris: string[]
                client_type?: 'public' | 'confidential'
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
                grant_types?: ('authorization_code' | 'refresh_token')[]
                response_types?: 'code'[]
                scope?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/admin/oauth/clients/:client_id': {
      $get:
        | {
            input: { param: { client_id: string } }
            output: OAuthClientSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { client_id: string } } & {
              json: {
                client_name?: string
                client_uri?: string
                logo_uri?: string
                redirect_uris?: string[]
                grant_types?: ('authorization_code' | 'refresh_token')[]
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
              }
            }
            output: OAuthClientSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { client_id: string } } & {
              json: {
                client_name?: string
                client_uri?: string
                logo_uri?: string
                redirect_uris?: string[]
                grant_types?: ('authorization_code' | 'refresh_token')[]
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { client_id: string } } & {
              json: {
                client_name?: string
                client_uri?: string
                logo_uri?: string
                redirect_uris?: string[]
                grant_types?: ('authorization_code' | 'refresh_token')[]
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { client_id: string } } & {
              json: {
                client_name?: string
                client_uri?: string
                logo_uri?: string
                redirect_uris?: string[]
                grant_types?: ('authorization_code' | 'refresh_token')[]
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { client_id: string } } & {
              json: {
                client_name?: string
                client_uri?: string
                logo_uri?: string
                redirect_uris?: string[]
                grant_types?: ('authorization_code' | 'refresh_token')[]
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | { input: { param: { client_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/admin/oauth/clients/:client_id/regenerate_secret': {
      $post:
        | {
            input: { param: { client_id: string } }
            output: OAuthClientSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { client_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/admin/custom-providers': {
      $get:
        | {
            input: { query: { type?: 'oauth2' | 'oidc' } }
            output: { providers?: CustomOAuthProviderSchema[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { type?: 'oauth2' | 'oidc' } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { type?: 'oauth2' | 'oidc' } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { type?: 'oauth2' | 'oidc' } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: {
              json: {
                provider_type: 'oauth2' | 'oidc'
                identifier: string
                name: string
                client_id: string
                client_secret?: string
                client_auth_method?: 'client_secret' | 'private_key_jwt'
                client_assertion_audience?: string
                acceptable_client_ids?: string[]
                scopes?: string[]
                pkce_enabled?: boolean
                attribute_mapping?: { [key: string]: unknown }
                custom_claims_allowlist?: string[]
                authorization_params?: { [key: string]: string }
                enabled?: boolean
                email_optional?: boolean
                issuer?: string
                discovery_url?: string
                skip_nonce_check?: boolean
                authorization_url?: string
                token_url?: string
                userinfo_url?: string
                jwks_uri?: string
              }
            }
            output: CustomOAuthProviderSchema
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                provider_type: 'oauth2' | 'oidc'
                identifier: string
                name: string
                client_id: string
                client_secret?: string
                client_auth_method?: 'client_secret' | 'private_key_jwt'
                client_assertion_audience?: string
                acceptable_client_ids?: string[]
                scopes?: string[]
                pkce_enabled?: boolean
                attribute_mapping?: { [key: string]: unknown }
                custom_claims_allowlist?: string[]
                authorization_params?: { [key: string]: string }
                enabled?: boolean
                email_optional?: boolean
                issuer?: string
                discovery_url?: string
                skip_nonce_check?: boolean
                authorization_url?: string
                token_url?: string
                userinfo_url?: string
                jwks_uri?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                provider_type: 'oauth2' | 'oidc'
                identifier: string
                name: string
                client_id: string
                client_secret?: string
                client_auth_method?: 'client_secret' | 'private_key_jwt'
                client_assertion_audience?: string
                acceptable_client_ids?: string[]
                scopes?: string[]
                pkce_enabled?: boolean
                attribute_mapping?: { [key: string]: unknown }
                custom_claims_allowlist?: string[]
                authorization_params?: { [key: string]: string }
                enabled?: boolean
                email_optional?: boolean
                issuer?: string
                discovery_url?: string
                skip_nonce_check?: boolean
                authorization_url?: string
                token_url?: string
                userinfo_url?: string
                jwks_uri?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                provider_type: 'oauth2' | 'oidc'
                identifier: string
                name: string
                client_id: string
                client_secret?: string
                client_auth_method?: 'client_secret' | 'private_key_jwt'
                client_assertion_audience?: string
                acceptable_client_ids?: string[]
                scopes?: string[]
                pkce_enabled?: boolean
                attribute_mapping?: { [key: string]: unknown }
                custom_claims_allowlist?: string[]
                authorization_params?: { [key: string]: string }
                enabled?: boolean
                email_optional?: boolean
                issuer?: string
                discovery_url?: string
                skip_nonce_check?: boolean
                authorization_url?: string
                token_url?: string
                userinfo_url?: string
                jwks_uri?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/admin/custom-providers/:identifier': {
      $get:
        | {
            input: { param: { identifier: string } }
            output: CustomOAuthProviderSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { identifier: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { identifier: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { identifier: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { identifier: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { identifier: string } } & {
              json: {
                name?: string
                client_id?: string
                client_secret?: string
                client_auth_method?: 'client_secret' | 'private_key_jwt'
                client_assertion_audience?: string
                acceptable_client_ids?: string[]
                scopes?: string[]
                pkce_enabled?: boolean
                attribute_mapping?: { [key: string]: unknown }
                custom_claims_allowlist?: string[]
                authorization_params?: { [key: string]: string }
                enabled?: boolean
                email_optional?: boolean
                issuer?: string
                discovery_url?: string
                skip_nonce_check?: boolean
                authorization_url?: string
                token_url?: string
                userinfo_url?: string
                jwks_uri?: string
              }
            }
            output: CustomOAuthProviderSchema
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { identifier: string } } & {
              json: {
                name?: string
                client_id?: string
                client_secret?: string
                client_auth_method?: 'client_secret' | 'private_key_jwt'
                client_assertion_audience?: string
                acceptable_client_ids?: string[]
                scopes?: string[]
                pkce_enabled?: boolean
                attribute_mapping?: { [key: string]: unknown }
                custom_claims_allowlist?: string[]
                authorization_params?: { [key: string]: string }
                enabled?: boolean
                email_optional?: boolean
                issuer?: string
                discovery_url?: string
                skip_nonce_check?: boolean
                authorization_url?: string
                token_url?: string
                userinfo_url?: string
                jwks_uri?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { identifier: string } } & {
              json: {
                name?: string
                client_id?: string
                client_secret?: string
                client_auth_method?: 'client_secret' | 'private_key_jwt'
                client_assertion_audience?: string
                acceptable_client_ids?: string[]
                scopes?: string[]
                pkce_enabled?: boolean
                attribute_mapping?: { [key: string]: unknown }
                custom_claims_allowlist?: string[]
                authorization_params?: { [key: string]: string }
                enabled?: boolean
                email_optional?: boolean
                issuer?: string
                discovery_url?: string
                skip_nonce_check?: boolean
                authorization_url?: string
                token_url?: string
                userinfo_url?: string
                jwks_uri?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { identifier: string } } & {
              json: {
                name?: string
                client_id?: string
                client_secret?: string
                client_auth_method?: 'client_secret' | 'private_key_jwt'
                client_assertion_audience?: string
                acceptable_client_ids?: string[]
                scopes?: string[]
                pkce_enabled?: boolean
                attribute_mapping?: { [key: string]: unknown }
                custom_claims_allowlist?: string[]
                authorization_params?: { [key: string]: string }
                enabled?: boolean
                email_optional?: boolean
                issuer?: string
                discovery_url?: string
                skip_nonce_check?: boolean
                authorization_url?: string
                token_url?: string
                userinfo_url?: string
                jwks_uri?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { identifier: string } } & {
              json: {
                name?: string
                client_id?: string
                client_secret?: string
                client_auth_method?: 'client_secret' | 'private_key_jwt'
                client_assertion_audience?: string
                acceptable_client_ids?: string[]
                scopes?: string[]
                pkce_enabled?: boolean
                attribute_mapping?: { [key: string]: unknown }
                custom_claims_allowlist?: string[]
                authorization_params?: { [key: string]: string }
                enabled?: boolean
                email_optional?: boolean
                issuer?: string
                discovery_url?: string
                skip_nonce_check?: boolean
                authorization_url?: string
                token_url?: string
                userinfo_url?: string
                jwks_uri?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { identifier: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { identifier: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { identifier: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { identifier: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { identifier: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/oauth/clients/register': {
      $post:
        | {
            input: {
              json: {
                client_name: string
                client_uri?: string
                logo_uri?: string
                redirect_uris: string[]
                client_type?: 'public' | 'confidential'
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
                grant_types?: ('authorization_code' | 'refresh_token')[]
                response_types?: 'code'[]
                scope?: string
              }
            }
            output: OAuthClientSchema
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                client_name: string
                client_uri?: string
                logo_uri?: string
                redirect_uris: string[]
                client_type?: 'public' | 'confidential'
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
                grant_types?: ('authorization_code' | 'refresh_token')[]
                response_types?: 'code'[]
                scope?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                client_name: string
                client_uri?: string
                logo_uri?: string
                redirect_uris: string[]
                client_type?: 'public' | 'confidential'
                token_endpoint_auth_method?: 'none' | 'client_secret_basic' | 'client_secret_post'
                grant_types?: ('authorization_code' | 'refresh_token')[]
                response_types?: 'code'[]
                scope?: string
              }
            }
            output: { code?: number; msg?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/oauth/token': {
      $post:
        | {
            input: {
              form: {
                grant_type: 'authorization_code' | 'refresh_token'
                code?: string
                redirect_uri?: string
                code_verifier?: string
                refresh_token?: string
                client_id?: string
                client_secret?: string
              }
            }
            output: {
              access_token?: string
              token_type?: string
              expires_in?: number
              refresh_token?: string
              scope?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              form: {
                grant_type: 'authorization_code' | 'refresh_token'
                code?: string
                redirect_uri?: string
                code_verifier?: string
                refresh_token?: string
                client_id?: string
                client_secret?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              form: {
                grant_type: 'authorization_code' | 'refresh_token'
                code?: string
                redirect_uri?: string
                code_verifier?: string
                refresh_token?: string
                client_id?: string
                client_secret?: string
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/oauth/authorize': {
      $get:
        | {
            input: {
              query: {
                response_type: 'code'
                client_id: string
                redirect_uri: string
                scope?: string
                state?: string
                code_challenge: string
                code_challenge_method: 'S256'
              }
            }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: {
              query: {
                response_type: 'code'
                client_id: string
                redirect_uri: string
                scope?: string
                state?: string
                code_challenge: string
                code_challenge_method: 'S256'
              }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/oauth/authorizations/:authorization_id': {
      $get:
        | {
            input: { param: { authorization_id: string } }
            output: {
              authorization_id?: string
              redirect_uri?: string
              client?: { id?: string; name?: string; uri?: string; logo_uri?: string }
              user?: { id?: string; email?: string }
              scope?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { authorization_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { authorization_id: string } }
            output: ErrorSchema
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/oauth/authorizations/:authorization_id/consent': {
      $post:
        | {
            input: { param: { authorization_id: string } } & {
              json: { action: 'approve' | 'deny' }
            }
            output: { redirect_url?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { authorization_id: string } } & {
              json: { action: 'approve' | 'deny' }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { authorization_id: string } } & {
              json: { action: 'approve' | 'deny' }
            }
            output: ErrorSchema
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/health': {
      $get:
        | {
            input: {}
            output: { version?: string; name?: string; description?: string }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
        | { input: {}; output: {}; outputFormat: string; status: 502 }
        | { input: {}; output: {}; outputFormat: string; status: 503 }
        | { input: {}; output: {}; outputFormat: string; status: 504 }
    }
  } & {
    '/settings': {
      $get: {
        input: {}
        output: {
          disable_signup?: boolean
          mailer_autoconfirm?: boolean
          phone_autoconfirm?: boolean
          sms_provider?: string
          saml_enabled?: boolean
          external?: { [key: string]: unknown }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  },
  '/'
>
export default routes
