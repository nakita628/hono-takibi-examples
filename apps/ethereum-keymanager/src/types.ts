type Pubkey = string
type ErrorResponse = { message: string }
type Keystore = string
type SlashingProtectionData = string
type SignerDefinition = { pubkey: Pubkey; url?: unknown; readonly?: boolean }
type ImportRemoteSignerDefinition = { pubkey: Pubkey; url?: string }
type Uint64 = string
type BuilderEntry = {
  url: string
  auth_data?: string
  builder_pubkeys?: Pubkey[]
  max_execution_payment?: Uint64
  min_bid?: Uint64
  builder_boost_factor?: Uint64
}
type BuilderConfig = { min_bid?: Uint64; builder_boost_factor?: Uint64; builders?: BuilderEntry[] }
type EthAddress = string
type FeeRecipient = { pubkey?: Pubkey; ethaddress: EthAddress }
type GasLimit = { pubkey?: Pubkey; gas_limit: Uint64 }
type Graffiti = string
type SignedVoluntaryExit = {
  message?: { epoch?: Uint64; validator_index?: Uint64 }
  signature?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/eth/v1/keystores': {
      $get:
        | {
            input: {}
            output: {
              data: { validating_pubkey: Pubkey; derivation_path?: string; readonly?: boolean }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: {
              json: {
                keystores: Keystore[]
                passwords: string[]
                slashing_protection?: SlashingProtectionData
              }
            }
            output: { data: { status: 'imported' | 'duplicate' | 'error'; message?: string }[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                keystores: Keystore[]
                passwords: string[]
                slashing_protection?: SlashingProtectionData
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                keystores: Keystore[]
                passwords: string[]
                slashing_protection?: SlashingProtectionData
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                keystores: Keystore[]
                passwords: string[]
                slashing_protection?: SlashingProtectionData
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                keystores: Keystore[]
                passwords: string[]
                slashing_protection?: SlashingProtectionData
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { json: { pubkeys: Pubkey[] } }
            output: {
              data: { status: 'deleted' | 'not_active' | 'not_found' | 'error'; message?: string }[]
              slashing_protection: SlashingProtectionData
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { pubkeys: Pubkey[] } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { pubkeys: Pubkey[] } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { pubkeys: Pubkey[] } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { pubkeys: Pubkey[] } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/eth/v1/remotekeys': {
      $get:
        | { input: {}; output: { data: SignerDefinition[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: { json: { remote_keys: ImportRemoteSignerDefinition[] } }
            output: { data: { status: 'imported' | 'duplicate' | 'error'; message?: string }[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { remote_keys: ImportRemoteSignerDefinition[] } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { remote_keys: ImportRemoteSignerDefinition[] } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { remote_keys: ImportRemoteSignerDefinition[] } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { json: { pubkeys: Pubkey[] } }
            output: { data: { status: 'deleted' | 'not_found' | 'error'; message?: string }[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { pubkeys: Pubkey[] } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { pubkeys: Pubkey[] } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { pubkeys: Pubkey[] } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/eth/v1/validator/:pubkey/builder_config': {
      $get:
        | {
            input: { param: { pubkey: Pubkey } }
            output: { data: BuilderConfig }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { pubkey: Pubkey } } & { json: BuilderConfig }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: BuilderConfig }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: BuilderConfig }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: BuilderConfig }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: BuilderConfig }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: BuilderConfig }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { pubkey: Pubkey } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/eth/v1/validator/:pubkey/feerecipient': {
      $get:
        | {
            input: { param: { pubkey: Pubkey } }
            output: { data: FeeRecipient }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { pubkey: Pubkey } } & { json: { ethaddress: EthAddress } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { ethaddress: EthAddress } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { ethaddress: EthAddress } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { ethaddress: EthAddress } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { ethaddress: EthAddress } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { ethaddress: EthAddress } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { pubkey: Pubkey } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/eth/v1/validator/:pubkey/gas_limit': {
      $get:
        | {
            input: { param: { pubkey: Pubkey } }
            output: { data: GasLimit }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { pubkey: Pubkey } } & { json: { gas_limit: Uint64 } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { gas_limit: Uint64 } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { gas_limit: Uint64 } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { gas_limit: Uint64 } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { gas_limit: Uint64 } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { gas_limit: Uint64 } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { pubkey: Pubkey } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/eth/v1/validator/:pubkey/graffiti': {
      $get:
        | {
            input: { param: { pubkey: Pubkey } }
            output: { data: { pubkey?: Pubkey; graffiti: Graffiti } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { pubkey: Pubkey } } & { json: { graffiti: Graffiti } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { graffiti: Graffiti } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { graffiti: Graffiti } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { graffiti: Graffiti } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { graffiti: Graffiti } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } } & { json: { graffiti: Graffiti } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { pubkey: Pubkey } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/eth/v1/validator/:pubkey/voluntary_exit': {
      $post:
        | {
            input: { param: { pubkey: Pubkey } } & { query: { epoch?: Uint64 } }
            output: { data: SignedVoluntaryExit }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pubkey: Pubkey } } & { query: { epoch?: Uint64 } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pubkey: Pubkey } } & { query: { epoch?: Uint64 } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pubkey: Pubkey } } & { query: { epoch?: Uint64 } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pubkey: Pubkey } } & { query: { epoch?: Uint64 } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pubkey: Pubkey } } & { query: { epoch?: Uint64 } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
