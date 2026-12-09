type InternalStateColumn = {
  name?: string
  version?: number
  rows?: number
  keyBytes?: bigint
  valueBytes?: bigint
  updated?: string
}
type BlockbookInfo = {
  coin: string
  network: string
  host: string
  version: string
  gitCommit: string
  buildTime: string
  syncMode: boolean
  initialSync: boolean
  inSync: boolean
  bestHeight: number
  lastBlockTime?: string
  inSyncMempool?: boolean
  lastMempoolTime?: string
  mempoolSize?: number
  decimals: number
  dbSize?: bigint
  hasFiatRates?: boolean
  hasTokenFiatRates?: boolean
  currentFiatRatesTime?: string
  historicalFiatRatesTime?: string
  historicalTokenFiatRatesTime?: string
  supportedStakingPools?: string[]
  dbSizeFromColumns?: bigint
  dbColumns?: InternalStateColumn[]
  about: string
}
type BackendInfo = {
  error?: string
  chain?: string
  blocks?: number
  headers?: number
  bestBlockHash?: string
  difficulty?: string
  sizeOnDisk?: bigint
  version?: string
  subversion?: string
  protocolVersion?: string
  timeOffset?: number
  warnings?: string
  consensus_version?: string
  consensus?: any
}
type SystemInfo = { blockbook?: BlockbookInfo; backend?: BackendInfo }
type ErrorResponse = { error: string }
type BlockHashResponse = { blockHash: string }
type AmountString = string
type Vin = {
  txid?: string
  vout?: number
  sequence?: number
  n: number
  addresses?: string[]
  isAddress: boolean
  isOwn?: boolean
  value?: AmountString
  hex?: string
  asm?: string
  coinbase?: string
}
type Vout = {
  value?: AmountString
  n: number
  spent?: boolean
  spentTxId?: string
  spentIndex?: number
  spentHeight?: number
  hex?: string
  asm?: string
  addresses: string[] | null
  isAddress: boolean
  isOwn?: boolean
  type?: string
}
type TxChainExtraData = { payloadType: string; payload?: any }
type TokenStandard =
  | ''
  | 'XPUBAddress'
  | 'ERC20'
  | 'ERC721'
  | 'ERC1155'
  | 'BEP20'
  | 'BEP721'
  | 'BEP1155'
  | 'TRC20'
  | 'TRC721'
  | 'TRC1155'
type MultiTokenValue = { id?: AmountString; value?: AmountString }
type TokenTransfer = {
  type: TokenStandard
  standard: TokenStandard
  from: string
  to: string
  contract: string
  name?: string
  symbol?: string
  decimals: number
  value?: AmountString
  multiTokenValues?: MultiTokenValue[]
}
type EthereumParsedInputParam = { type: string; values?: string[] }
type EthereumParsedInputData = {
  methodId: string
  name: string
  function?: string
  params?: EthereumParsedInputParam[]
  parsedDataTruncated?: boolean
}
type EthereumInternalTransfer = { type: number; from: string; to: string; value?: AmountString }
type EthereumSpecific = {
  type?: number
  createdContract?: string
  status: number
  error?: string
  nonce: bigint
  gasLimit?: bigint
  gasUsed?: bigint
  gasPrice?: AmountString
  effectiveGasPrice?: AmountString
  maxPriorityFeePerGas?: AmountString
  maxFeePerGas?: AmountString
  baseFeePerGas?: AmountString
  l1Fee?: bigint
  l1FeeScalar?: string
  l1GasPrice?: AmountString
  l1GasUsed?: bigint
  data?: string
  parsedData?: EthereumParsedInputData
  internalTransfers?: EthereumInternalTransfer[]
}
type AddressAlias = { Type?: string; Alias?: string }
type AddressAliases = { [key: string]: AddressAlias }
type Tx = {
  txid: string
  version?: number
  lockTime?: number
  vin: Vin[]
  vout: Vout[]
  blockHash?: string
  blockHeight: number
  confirmations: number
  confirmationETABlocks?: number
  confirmationETASeconds?: bigint
  blockTime: bigint
  size?: number
  vsize?: number
  value?: AmountString
  valueIn?: AmountString
  fees?: AmountString
  hex?: string
  rbf?: boolean
  coinSpecificData?: any
  chainExtraData?: TxChainExtraData
  tokenTransfers?: TokenTransfer[]
  ethereumSpecific?: EthereumSpecific
  addressAliases?: AddressAliases
}
type Block = {
  page?: number
  totalPages?: number
  itemsOnPage?: number
  hash: string
  previousBlockHash?: string
  nextBlockHash?: string
  height: number
  confirmations: number
  size?: number
  time?: bigint
  version?: string | number
  merkleRoot?: string
  nonce?: string
  bits?: string
  difficulty?: string
  tx?: string[]
  txCount: number
  txs?: Tx[]
  addressAliases?: AddressAliases
}
type BlockRaw = { hex: string }
type BlockFilters = {
  P: number
  M: bigint
  zeroedKey: boolean
  blockFilters: { [key: string]: { blockHash: string; filter: string } }
}
type SendTransactionResponse = { result: string }
type Token = {
  type: TokenStandard
  standard: TokenStandard
  name: string
  path?: string
  contract?: string
  transfers: number
  symbol?: string
  decimals: number
  balance?: AmountString
  baseValue?: number
  secondaryValue?: number
  ids?: AmountString[]
  multiTokenValues?: MultiTokenValue[]
  totalReceived?: AmountString
  totalSent?: AmountString
  protocols?: string[]
}
type ContractInfoRates = { baseRate?: number; currency?: string; secondaryRate?: number }
type Erc4626TokenMetadata = { contract: string; name?: string; symbol?: string; decimals: number }
type Erc4626Token = {
  asset?: Erc4626TokenMetadata
  share?: Erc4626TokenMetadata
  totalAssets?: AmountString
  convertToAssets1Share?: AmountString
  convertToShares1Asset?: AmountString
  previewDeposit1Asset?: AmountString
  previewRedeem1Share?: AmountString
  error?: string
}
type ContractInfoProtocols = { erc4626?: Erc4626Token }
type ContractInfoResult = {
  type: TokenStandard
  standard: TokenStandard
  contract: string
  name: string
  symbol: string
  decimals: number
  createdInBlock?: number
  destructedInBlock?: number
  rates?: ContractInfoRates
  protocols?: ContractInfoProtocols
  blockHeight: number
}
type StakingPool = {
  contract: string
  name: string
  pendingBalance?: AmountString
  pendingDepositedBalance?: AmountString
  depositedBalance?: AmountString
  withdrawTotalAmount?: AmountString
  claimableAmount?: AmountString
  restakedReward?: AmountString
  autocompoundBalance?: AmountString
}
type AccountChainExtraData = { payloadType: string; payload?: any }
type Address = {
  page?: number
  totalPages?: number
  itemsOnPage?: number
  address: string
  balance?: AmountString
  totalReceived?: AmountString
  totalSent?: AmountString
  unconfirmedBalance?: AmountString
  unconfirmedTxs: number
  unconfirmedSending?: AmountString
  unconfirmedReceiving?: AmountString
  immatureBalance?: AmountString
  txs: number
  addrTxCount?: number
  nonTokenTxs?: number
  internalTxs?: number
  transactions?: Tx[]
  txids?: string[]
  nonce?: string
  confirmedNonce?: string
  usedTokens?: number
  tokens?: Token[]
  secondaryValue?: number
  tokensBaseValue?: number
  tokensSecondaryValue?: number
  totalBaseValue?: number
  totalSecondaryValue?: number
  contractInfo?: ContractInfoResult
  erc20Contract?: ContractInfoResult
  addressAliases?: AddressAliases
  stakingPools?: StakingPool[]
  chainExtraData?: AccountChainExtraData
}
type Utxo = {
  txid: string
  vout: number
  value?: AmountString
  height?: number
  confirmations: number
  address?: string
  path?: string
  lockTime?: number
  coinbase?: boolean
}
type BalanceHistory = {
  time: bigint
  txs: number
  received?: AmountString
  sent?: AmountString
  sentToSelf?: AmountString
  rates?: { [key: string]: number }
  txid?: string
}
type ResultStringResponse = { result: string }
type FeeStats = {
  txCount: number
  totalFeesSat?: AmountString
  averageFeePerKb: number
  decilesFeePerKb: number[]
}
type FiatTicker = { ts?: bigint; rates: { [key: string]: number }; error?: string }
type AvailableVsCurrencies = { ts?: bigint; available_currencies: string[]; error?: string }
type LegacyObject = { [key: string]: unknown }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/api/status': {
      $get:
        | { input: {}; output: SystemInfo; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/': {
      $get:
        | { input: {}; output: SystemInfo; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/block-index/:height': {
      $get:
        | {
            input: { param: { height: unknown } }
            output: BlockHashResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { height: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/block/:blockId': {
      $get:
        | {
            input: { param: { blockId: string } } & {
              query: { page?: unknown; pageSize?: unknown }
            }
            output: Block
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { blockId: string } } & {
              query: { page?: unknown; pageSize?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/rawblock/:blockId': {
      $get:
        | {
            input: { param: { blockId: string } }
            output: BlockRaw
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { blockId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/block-filters/': {
      $get:
        | {
            input: { query: { scriptType: string; lastN?: unknown; from?: unknown; to?: unknown } }
            output: BlockFilters
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { scriptType: string; lastN?: unknown; from?: unknown; to?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/tx/:txid': {
      $get:
        | {
            input: { param: { txid: string } } & { query: { spending?: string } }
            output: Tx
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { txid: string } } & { query: { spending?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/tx-specific/:txid': {
      $get:
        | { input: { param: { txid: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { txid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/rawtx/:txid': {
      $get:
        | { input: { param: { txid: string } }; output: string; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { txid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/sendtx/:hex': {
      $get:
        | {
            input: { param: { hex: string } }
            output: SendTransactionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { hex: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/sendtx/': {
      $post:
        | { input: {}; output: SendTransactionResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/address/:address': {
      $get:
        | {
            input: { param: { address: string } } & {
              query: {
                page?: unknown
                pageSize?: unknown
                from?: unknown
                to?: unknown
                details?: 'basic' | 'tokens' | 'tokenBalances' | 'txids' | 'txslight' | 'txs'
                filter?: unknown
                contract?: string
                protocols?: unknown
                secondary?: string
                confirmedNonce?: string
              }
            }
            output: Address
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              query: {
                page?: unknown
                pageSize?: unknown
                from?: unknown
                to?: unknown
                details?: 'basic' | 'tokens' | 'tokenBalances' | 'txids' | 'txslight' | 'txs'
                filter?: unknown
                contract?: string
                protocols?: unknown
                secondary?: string
                confirmedNonce?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/xpub/:xpub': {
      $get:
        | {
            input: { param: { xpub: string } } & {
              query: {
                page?: unknown
                pageSize?: unknown
                from?: unknown
                to?: unknown
                details?: 'basic' | 'tokens' | 'tokenBalances' | 'txids' | 'txslight' | 'txs'
                tokens?: 'nonzero' | 'used' | 'derived'
                filter?: unknown
                contract?: string
                protocols?: unknown
                secondary?: string
                gap?: unknown
              }
            }
            output: Address
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { xpub: string } } & {
              query: {
                page?: unknown
                pageSize?: unknown
                from?: unknown
                to?: unknown
                details?: 'basic' | 'tokens' | 'tokenBalances' | 'txids' | 'txslight' | 'txs'
                tokens?: 'nonzero' | 'used' | 'derived'
                filter?: unknown
                contract?: string
                protocols?: unknown
                secondary?: string
                gap?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/utxo/:descriptor': {
      $get:
        | {
            input: { param: { descriptor: string } } & {
              query: { confirmed?: string; gap?: unknown }
            }
            output: Utxo[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { descriptor: string } } & {
              query: { confirmed?: string; gap?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/balancehistory/:descriptor': {
      $get:
        | {
            input: { param: { descriptor: string } } & {
              query: {
                from?: unknown
                to?: unknown
                fiatcurrency?: string
                groupBy?: unknown
                gap?: unknown
              }
            }
            output: BalanceHistory[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { descriptor: string } } & {
              query: {
                from?: unknown
                to?: unknown
                fiatcurrency?: string
                groupBy?: unknown
                gap?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/contract/:contract': {
      $get:
        | {
            input: { param: { contract: string } } & {
              query: { currency?: string; protocols?: unknown }
            }
            output: ContractInfoResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { contract: string } } & {
              query: { currency?: string; protocols?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/estimatefee/:blocks': {
      $get:
        | {
            input: { param: { blocks: unknown } } & { query: { conservative?: string } }
            output: ResultStringResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { blocks: unknown } } & { query: { conservative?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/feestats/:blockId': {
      $get:
        | {
            input: { param: { blockId: string } }
            output: FeeStats
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { blockId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/tickers/': {
      $get:
        | {
            input: {
              query: { currency?: string; timestamp?: unknown; block?: string; token?: string }
            }
            output: FiatTicker
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { currency?: string; timestamp?: unknown; block?: string; token?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/multi-tickers/': {
      $get:
        | {
            input: { query: { timestamp: string; currency?: string; token?: string } }
            output: FiatTicker[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { timestamp: string; currency?: string; token?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v2/tickers-list/': {
      $get:
        | {
            input: { query: { timestamp: unknown; token?: string } }
            output: AvailableVsCurrencies
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { timestamp: unknown; token?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v1/block-index/:height': {
      $get:
        | {
            input: { param: { height: unknown } }
            output: BlockHashResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { height: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v1/tx/:txid': {
      $get:
        | {
            input: { param: { txid: string } }
            output: LegacyObject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { txid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v1/address/:address': {
      $get:
        | {
            input: { param: { address: string } }
            output: LegacyObject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v1/utxo/:address': {
      $get:
        | {
            input: { param: { address: string } }
            output: LegacyObject[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v1/block/:blockId': {
      $get:
        | {
            input: { param: { blockId: string } }
            output: LegacyObject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { blockId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v1/estimatefee/:blocks': {
      $get:
        | {
            input: { param: { blocks: unknown } }
            output: ResultStringResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { blocks: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v1/sendtx/:hex': {
      $get:
        | {
            input: { param: { hex: string } }
            output: SendTransactionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { hex: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v1/sendtx/': {
      $post:
        | { input: {}; output: SendTransactionResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/websocket': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 101 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
    }
  },
  '/'
>
export default routes
