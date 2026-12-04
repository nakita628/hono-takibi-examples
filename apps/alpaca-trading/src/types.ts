type LocateStatus = 'active' | 'expired' | 'rejected'
type Locate = {
  all_or_none: boolean
  created_at: string
  expires_at?: string | null
  id: string
  limit_price?: string | null
  located_price?: string | null
  located_qty?: bigint | null
  rejection_reason?: string | null
  requested_qty: bigint
  status: LocateStatus
  symbol: string
  total_fee?: string | null
}
type ListLocatesResponse = { locates: Locate[]; next_page_token: string | null }
type LocateError = {
  code?:
    | 'invalid_input'
    | 'invalid_request_body'
    | 'invalid_limit_price'
    | 'invalid_symbols'
    | 'symbol_not_found'
    | 'security_not_found'
    | 'insufficient_buying_power'
    | 'easy_to_borrow'
    | 'threshold_security'
    | 'idempotency_key_conflict'
    | 'quote_unavailable'
  message: string
}
type ErrorResponse = { message?: string }
type CreateLocateRequest = {
  all_or_none?: boolean
  limit_price?: string | null
  qty: bigint
  symbol: string
}
type LocateQuoteError = {
  code:
    | 'symbol_not_found'
    | 'easy_to_borrow'
    | 'threshold_security'
    | 'corporate_action'
    | 'quote_unavailable'
  message: string
  symbol: string
}
type LocateQuote = { available_qty: bigint; price?: string; quoted_at: string; symbol: string }
type ListLocateQuotesResponse = { errors?: LocateQuoteError[]; quotes: LocateQuote[] }
type AccountStatus =
  | 'INACTIVE'
  | 'PAPER_ONLY'
  | 'ONBOARDING'
  | 'SUBMISSION_FAILED'
  | 'SUBMITTED'
  | 'ACCOUNT_UPDATED'
  | 'APPROVAL_PENDING'
  | 'ACTIVE'
  | 'REJECTED'
  | 'ACCOUNT_CLOSED'
  | 'APPROVED'
  | 'ACCOUNT_CLOSED_PENDING'
  | 'ACTION_REQUIRED'
  | 'LIMITED'
type Account = {
  account_blocked?: boolean
  account_number?: string | null
  accrued_fees?: string
  balance_asof?: string
  buying_power?: string
  cash?: string
  created_at?: string
  crypto_status?: AccountStatus
  currency?: string
  equity?: string
  id: string
  initial_margin?: string
  intraday_adjustments?: string
  last_equity?: string
  last_maintenance_margin?: string
  long_market_value?: string
  maintenance_margin?: string
  multiplier?: string
  non_marginable_buying_power?: string
  options_approved_level?: 0 | 1 | 2 | 3
  options_buying_power?: string
  options_trading_level?: 0 | 1 | 2 | 3
  pending_reg_taf_fees?: string
  pending_transfer_in?: string
  pending_transfer_out?: string
  portfolio_value?: string
  regt_buying_power?: string
  short_market_value?: string
  shorting_enabled?: boolean
  sma?: string
  status: AccountStatus
  trade_suspended_by_user?: boolean
  trading_blocked?: boolean
  transfers_blocked?: boolean
}
type ActivityType =
  | 'FILL'
  | 'ACATC'
  | 'ACATS'
  | 'ALLOC'
  | 'CFEE'
  | 'CGD'
  | 'CIL'
  | 'CORR'
  | 'CSD'
  | 'CSR'
  | 'CSW'
  | 'DIV'
  | 'DIVCGL'
  | 'DIVCGS'
  | 'DIVFEE'
  | 'DIVFT'
  | 'DIVNRA'
  | 'DIVROC'
  | 'DIVTW'
  | 'DIVTXEX'
  | 'DIVWH'
  | 'DTCS'
  | 'DVF'
  | 'ECEXP'
  | 'EXTRD'
  | 'FEE'
  | 'FIMAT'
  | 'FXCNV'
  | 'FXTRD'
  | 'INT'
  | 'INTNRA'
  | 'INTTW'
  | 'INVPNL'
  | 'JNL'
  | 'JNLC'
  | 'JNLS'
  | 'MA'
  | 'MEM'
  | 'NC'
  | 'OPASN'
  | 'OPCA'
  | 'OPCSH'
  | 'OPEXC'
  | 'OPEXP'
  | 'OPTRD'
  | 'PTC'
  | 'PTR'
  | 'REO'
  | 'REORG'
  | 'SC'
  | 'SEG'
  | 'SPIN'
  | 'SPLIT'
  | 'SSO'
  | 'SSP'
  | 'SUB'
  | 'VOF'
  | 'WH'
  | 'FOPT'
  | 'OCT'
type OrderStatus =
  | 'new'
  | 'partially_filled'
  | 'filled'
  | 'done_for_day'
  | 'canceled'
  | 'expired'
  | 'replaced'
  | 'pending_cancel'
  | 'pending_replace'
  | 'accepted'
  | 'pending_new'
  | 'accepted_for_bidding'
  | 'pending_review'
  | 'stopped'
  | 'rejected'
  | 'suspended'
  | 'calculated'
  | 'held'
type TradingActivities = {
  activity_type?: ActivityType
  cum_qty?: string
  id?: string
  leaves_qty?: string
  order_id?: string
  order_status?: OrderStatus
  price?: string
  qty?: string
  side?: 'buy' | 'sell' | 'sell_short'
  symbol?: string
  transaction_time?: string
  type?: 'fill' | 'partial_fill'
}
type ActivitySubType = string
type NonTradeActivities = {
  activity_sub_type?: ActivitySubType
  activity_type?: ActivityType
  created_at?: string
  currency?: string
  cusip?: string
  date?: string
  group_id?: string
  id?: string
  net_amount?: string
  per_share_amount?: string
  qty?: string
  status?: 'executed' | 'correct' | 'canceled'
  symbol?: string
}
type ActivityTypeFilter =
  | 'ACATC'
  | 'ACATS'
  | 'ALLOC'
  | 'CFEE'
  | 'CGD'
  | 'CIL'
  | 'CSD'
  | 'CSR'
  | 'CSW'
  | 'DIV'
  | 'DIVCGL'
  | 'DIVCGS'
  | 'DIVFEE'
  | 'DIVFT'
  | 'DIVNRA'
  | 'DIVROC'
  | 'DIVTW'
  | 'DIVTXEX'
  | 'DIVWH'
  | 'DVF'
  | 'ECEXP'
  | 'EXTRD'
  | 'FEE'
  | 'FIMAT'
  | 'FXCNV'
  | 'FXTRD'
  | 'INT'
  | 'INTNRA'
  | 'INTTW'
  | 'INVPNL'
  | 'JNL'
  | 'JNLC'
  | 'JNLS'
  | 'MA'
  | 'MEM'
  | 'NC'
  | 'OCT'
  | 'OPASN'
  | 'OPCA'
  | 'OPCSH'
  | 'OPEXC'
  | 'OPEXP'
  | 'OPTRD'
  | 'PTC'
  | 'PTR'
  | 'REO'
  | 'REORG'
  | 'SC'
  | 'SPIN'
  | 'SPLIT'
  | 'SUB'
  | 'SWP'
  | 'TRD'
  | 'VOF'
  | 'WH'
  | 'FOPT'
  | 'FILL'
  | 'MISC'
  | 'TRANS'
type AccountConfigurations = {
  disable_overnight_trading?: boolean
  fractional_trading?: boolean
  max_margin_multiplier?: string
  max_options_trading_level?: 0 | 1 | 2 | 3
  no_shorting?: boolean
  ptp_no_exception_entry?: boolean
  suspend_trade?: boolean
  trade_confirm_email?: 'all' | 'none'
}
type PortfolioHistoryTimeframe = '1D' | '1H' | '15Min' | '5Min' | '1Min'
type PortfolioHistory = {
  base_value: number | null
  base_value_asof?: string
  cashflow?: { [key: string]: number[] }
  equity: (number | null)[]
  profit_loss: (number | null)[]
  profit_loss_pct: (number | null)[]
  timeframe: PortfolioHistoryTimeframe
  timestamp: bigint[]
}
type PortfolioHistoryError = { code: number; message: string }
type AssetAttribute =
  | 'ptp_no_exception'
  | 'ptp_with_exception'
  | 'ipo'
  | 'has_options'
  | 'options_late_close'
  | 'fractional_eh_enabled'
  | 'overnight_tradable'
  | 'overnight_halted'
type AssetClass =
  | 'us_equity'
  | 'us_option'
  | 'crypto'
  | 'crypto_perp'
  | 'treasury'
  | 'event_contract'
  | 'corporate'
  | 'global_equity'
  | 'us_index'
  | 'us_equity_chain'
  | 'ipo'
type Exchange =
  | 'AMEX'
  | 'ARCA'
  | 'BATS'
  | 'NYSE'
  | 'NASDAQ'
  | 'NYSEARCA'
  | 'OTC'
  | 'CRYPTO'
  | 'TXSE'
  | 'ERSX'
  | 'CRXL'
  | 'ASCX'
  | 'INDEX'
  | 'kalshi'
  | ''
type Assets = {
  attributes?: AssetAttribute[]
  borrow_status?: 'easy_to_borrow' | 'hard_to_borrow'
  class: AssetClass
  cusip?: string | null
  exchange: Exchange
  fractionable: boolean
  id: string
  maintenance_margin_requirement?: number
  margin_requirement_long?: string
  margin_requirement_short?: string
  marginable: boolean
  min_order_size?: string
  min_trade_increment?: string
  name: string
  price_increment?: string
  shortable: boolean
  status: 'active' | 'inactive'
  symbol: string
  tradable: boolean
}
type LegacyCalendarDay = {
  close: string
  date: string
  open: string
  session_close: string
  session_open: string
  settlement_date: string
}
type LegacyPublicCalendarResp = LegacyCalendarDay[]
type LegacyClock = { is_open: boolean; next_close: string; next_open: string; timestamp: string }
type CorporateActionCaType = 'Spinoff' | 'Merger' | 'Split' | 'Reorg' | 'Dividend'
type CorporateAnnouncement = {
  ca_sub_type?: string
  ca_type?: CorporateActionCaType
  cash?: string
  corporate_action_id?: string
  declaration_date?: string
  effective_date?: string
  ex_date?: string
  id?: string
  initiating_original_cusip?: string
  initiating_symbol?: string
  new_rate?: string
  old_rate?: string
  payable_date?: string
  record_date?: string
  target_original_cusip?: string
  target_symbol?: string
}
type OptionContractType = 'call' | 'put'
type OptionContractStyle = 'american' | 'european'
type NextPageToken = string | null
type OptionDeliverable = {
  allocation_percentage: string
  amount: string
  asset_id?: string
  delayed_settlement: boolean
  settlement_method: 'BTOB' | 'CADF' | 'CAFX' | 'CCC'
  settlement_type: 'T+0' | 'T+1' | 'T+2' | 'T+3' | 'T+4' | 'T+5'
  symbol: string
  type: 'cash' | 'equity'
}
type OptionContract = {
  close_price?: string
  close_price_date?: string
  deliverables?: OptionDeliverable[]
  expiration_date: string
  id: string
  multiplier: string
  name: string
  open_interest?: string
  open_interest_date?: string
  ppind: boolean
  root_symbol?: string
  size: string
  status: 'active' | 'inactive'
  strike_price: string
  style: OptionContractStyle
  symbol: string
  tradable: boolean
  type: OptionContractType
  underlying_asset_id: string
  underlying_symbol: string
}
type OptionContractsResponse = {
  next_page_token?: NextPageToken
  option_contracts: OptionContract[]
}
type Error = { code: number; message: string }
type CanceledOrderResponse = { id?: string; status?: number }
type EventOutcome = 'yes' | 'no'
type OrderGroupRole = 'entry' | 'take_profit' | 'stop_loss'
type OrderClass = 'simple' | 'bracket' | 'oco' | 'oto' | 'mleg' | ''
type PositionIntent = 'buy_to_open' | 'buy_to_close' | 'sell_to_open' | 'sell_to_close'
type OrderSide = 'buy' | 'sell'
type TimeInForce = 'day' | 'gtc' | 'opg' | 'cls' | 'ioc' | 'fok' | 'gtd'
type OrderType = 'market' | 'limit' | 'stop' | 'stop_limit' | 'trailing_stop'
type OrderLeg = {
  asset_class?: AssetClass
  asset_id?: string
  canceled_at?: string | null
  client_order_id?: string
  created_at?: string
  expired_at?: string | null
  extended_hours?: boolean
  failed_at?: string | null
  filled_at?: string | null
  filled_avg_price?: string | null
  filled_qty?: string
  group_id?: string
  group_role?: OrderGroupRole
  hwm?: string | null
  id?: string
  legs?: { [key: string]: unknown }[] | null
  limit_price?: string | null
  notional: string | null
  order_class?: OrderClass
  order_type?: string
  position_intent?: PositionIntent
  qty: string | null
  replaced_at?: string | null
  replaced_by?: string | null
  replaces?: string | null
  side: OrderSide
  status?: OrderStatus
  stop_price?: string | null
  submitted_at?: string
  symbol: string
  time_in_force: TimeInForce
  trail_percent?: string | null
  trail_price?: string | null
  type: OrderType
  updated_at?: string
}
type Order = {
  asset_class?: AssetClass
  asset_id?: string
  canceled_at?: string | null
  client_order_id?: string
  created_at?: string
  event_outcome?: EventOutcome
  expired_at?: string | null
  expires_at?: string
  extended_hours?: boolean
  failed_at?: string | null
  filled_at?: string | null
  filled_avg_price?: string | null
  filled_qty?: string
  group_id?: string
  group_role?: OrderGroupRole
  hwm?: string | null
  id?: string
  legs?: OrderLeg[] | null
  limit_price?: string | null
  notional: string | null
  order_class?: OrderClass
  order_type?: string
  position_intent?: PositionIntent
  qty?: string | null
  ratio_qty?: string | null
  replaced_at?: string | null
  replaced_by?: string | null
  replaces?: string | null
  side?: OrderSide
  status?: OrderStatus
  stop_price?: string | null
  submitted_at?: string
  symbol?: string
  time_in_force: TimeInForce
  trail_percent?: string | null
  trail_price?: string | null
  type: OrderType
  updated_at?: string
}
type AdvancedInstructions = {
  algorithm?: 'DMA' | 'TWAP' | 'VWAP'
  destination?: 'NYSE' | 'NASDAQ' | 'ARCA' | 'IEX' | 'MEMX'
  display_qty?: string
  end_time?: string
  max_percentage?: string
  start_time?: string
}
type MLegOrderLeg = {
  position_intent?: PositionIntent
  ratio_qty: string
  side?: OrderSide
  symbol: string
}
type CreateOrderRequest = {
  advanced_instructions?: AdvancedInstructions
  client_order_id?: string
  event_outcome?: EventOutcome
  expires_at?: string
  extended_hours?: boolean
  legs?: MLegOrderLeg[]
  limit_price?: string
  notional?: string
  order_class?: OrderClass
  position_intent?: PositionIntent
  qty?: string
  side?: OrderSide
  stop_loss?: { limit_price?: string; stop_price?: string }
  stop_price?: string
  symbol?: string
  take_profit?: { limit_price?: string }
  time_in_force: TimeInForce
  trail_percent?: string
  trail_price?: string
  type: OrderType
}
type PatchOrderRequest = {
  advanced_instructions?: AdvancedInstructions
  client_order_id?: string
  limit_price?: string
  notional?: string
  qty?: string
  stop_price?: string
  time_in_force?: TimeInForce
  trail?: string
}
type ClosePositionError = {
  available?: string
  code: number
  existing_qty?: string
  held_for_options?: string
  held_for_orders?: string
  message: string
  symbol?: string
}
type PositionClosedResponse = { body?: Order | ClosePositionError; status: number; symbol: string }
type ExchangeForPosition =
  | 'AMEX'
  | 'ARCA'
  | 'BATS'
  | 'NYSE'
  | 'NASDAQ'
  | 'NYSEARCA'
  | 'OTC'
  | 'CRYPTO'
  | 'kalshi'
  | 'TXSE'
  | 'ERSX'
  | 'CRXL'
  | 'ASCX'
  | 'INDEX'
  | ''
type USDPositionValues = {
  avg_entry_price: string
  change_today?: string
  cost_basis: string
  current_price?: string
  lastday_price?: string
  market_value?: string
  unrealized_intraday_pl?: string
  unrealized_intraday_plpc?: string
  unrealized_pl?: string
  unrealized_plpc?: string
}
type Position = {
  asset_class: AssetClass
  asset_id: string
  asset_marginable: boolean
  avg_entry_price: string
  avg_entry_swap_rate?: string
  change_today: string
  cost_basis: string
  current_price: string
  event_outcome?: EventOutcome
  exchange: ExchangeForPosition
  lastday_price: string
  market_value: string
  prev_swap_rate?: string
  qty: string
  qty_available?: string
  side: 'long' | 'short'
  swap_rate?: string
  symbol: string
  unrealized_intraday_pl: string
  unrealized_intraday_plpc: string
  unrealized_pl: string
  unrealized_plpc: string
  usd?: USDPositionValues
}
type TokenizationIssuer =
  | 'binance'
  | 'bitget'
  | 'coinbase'
  | 'ondo'
  | 'robinhood'
  | 'st0x'
  | 'xstocks'
type TokenizationNetwork =
  | 'arbitrum'
  | 'base'
  | 'binance'
  | 'cronos'
  | 'ethereum'
  | 'hypercore'
  | 'hyperevm'
  | 'mantle'
  | 'robinhood'
  | 'solana'
  | 'ton'
  | 'tron'
type TokenizationMintRequest = {
  client_request_id?: string
  issuer: TokenizationIssuer
  network: TokenizationNetwork
  qty: string
  underlying_symbol: string
  wallet_address: string
}
type TokenizationRequestStatus = 'pending' | 'rejected' | 'completed'
type TokenizationMintResponse = {
  client_request_id?: string
  created_at: string
  issuer: TokenizationIssuer
  network: TokenizationNetwork
  qty: string
  status: TokenizationRequestStatus
  token_symbol: string
  tokenization_request_id: string
  underlying_symbol: string
}
type TokenizationRequestType = 'mint' | 'redeem'
type TokenizationTransferStatus = 'pending' | 'completed' | 'rejected'
type TokenizationRequest = {
  account?: string
  client_account_id?: string
  client_external_account_id?: string
  client_request_id?: string
  created_at: string
  fees?: string | null
  issuer: TokenizationIssuer
  issuer_account?: string
  issuer_request_id?: string | null
  network: TokenizationNetwork
  qty: string
  status: TokenizationRequestStatus
  token_symbol: string
  tokenization_request_id: string
  transfer_status?: TokenizationTransferStatus
  tx_hash?: string | null
  type: TokenizationRequestType
  underlying_symbol: string
  updated_at?: string | null
  wallet_address: string
}
type CryptoChain = 'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'
type CryptoWallet = { address?: string; chain?: string; created_at?: string }
type WalletFeeEstimateResponse = { fee?: string; network_fee?: string }
type TransferDirection = 'INCOMING' | 'OUTGOING'
type CryptoTransferStatus = 'PROCESSING' | 'FAILED' | 'COMPLETE'
type CryptoTransfer = {
  amount?: string
  asset?: string
  chain?: string
  created_at?: string
  direction?: TransferDirection
  fees?: string
  from_address?: string
  id?: string
  network_fee?: string
  status?: CryptoTransferStatus
  to_address?: string
  tx_hash?: string
  usd_value?: string
}
type VASP = {
  address?: string
  city?: string
  country?: string
  did?: string
  emailDomain?: string
  id: string
  name: string
  postalCode?: string
  state?: string
  website?: string
}
type SearchVASPsResponse = { page?: number; pages?: number; total?: number; vasps: VASP[] }
type TravelRuleManualEntry = { vasp_name: string; vasp_website: string }
type TravelRuleInfo = {
  beneficiary_country_of_residence?: string
  beneficiary_entity_name?: string
  beneficiary_family_name?: string
  beneficiary_geographic_address_building_number?: string
  beneficiary_geographic_address_country?: string
  beneficiary_geographic_address_post_code?: string
  beneficiary_geographic_address_street_name?: string
  beneficiary_geographic_address_town_name?: string
  beneficiary_given_name?: string
  beneficiary_is_self_hosted?: boolean
  beneficiary_manual_entry?: TravelRuleManualEntry
  beneficiary_vasp_id?: string
}
type WhitelistedAddress = {
  address?: string
  asset?: string
  chain?: string
  created_at?: string
  id?: string
  status?: 'APPROVED' | 'PENDING'
  travel_rule_info?: TravelRuleInfo
}
type CreateWhitelistedAddressRequest = {
  address?: string
  asset?: string
  chain?: CryptoChain
  travel_rule_info?: TravelRuleInfo
}
type TravelRuleValidationErrorCode =
  | 'INVALID_DATA'
  | 'UNKNOWN_VASP'
  | 'ADDRESS_BELONGS_TO_VASP'
  | 'TRAVEL_RULE_ACTION_REQUIRED'
  | 'BENEFICIARY_NAME_REQUIRED'
type TravelRuleFieldOption = { description: string; value: string }
type TravelRuleRequiredField = {
  description: string
  field: string
  options?: TravelRuleFieldOption[] | null
  value_type: 'string' | 'bool'
}
type TravelRuleNextAction = {
  description: string
  name: string
  required_fields?: TravelRuleRequiredField[]
  type: 'REQUIRED' | 'ONE_OF'
}
type TravelRuleValidationError = {
  error_code: TravelRuleValidationErrorCode
  message: string
  next_actions: TravelRuleNextAction[]
}
type WalletError = { message: string }
type TravelRuleErrorResponse = TravelRuleValidationError | WalletError
type UpdateWhitelistedAddressTravelRuleInfoRequest = { travel_rule_info: TravelRuleInfo }
type WatchlistWithoutAsset = {
  account_id: string
  created_at: string
  id: string
  name: string
  updated_at: string
}
type CreateWatchlistRequest = { name: string; symbols?: string[] }
type Watchlist = {
  account_id: string
  assets?: Assets[]
  created_at: string
  id: string
  name: string
  updated_at: string
}
type AddAssetToWatchlistRequest = { symbol?: string }
type UpdateWatchlistRequest = unknown | unknown
type Market =
  | 'BMO'
  | 'BNYM'
  | 'BOATS'
  | 'BOSS'
  | 'BRUCE'
  | 'CEUX'
  | 'CHIX'
  | 'FX'
  | 'HKEX'
  | 'IEX'
  | 'IEXG'
  | 'ISE'
  | 'JPX'
  | 'KRX'
  | 'LSE'
  | 'MTA'
  | 'MTAA'
  | 'NASDAQ'
  | 'NYSE'
  | 'OCEA'
  | 'OPRA'
  | 'OTC'
  | 'OTCM'
  | 'SIFMA'
  | 'TADAWUL'
  | 'XADS'
  | 'XAMS'
  | 'XBRU'
  | 'XCSE'
  | 'XDUB'
  | 'XDFM'
  | 'XETR'
  | 'XETRA'
  | 'XHEL'
  | 'XHKG'
  | 'XKRX'
  | 'XLIS'
  | 'XLON'
  | 'XMIL'
  | 'XNAS'
  | 'XNYS'
  | 'XOSL'
  | 'XPAR'
  | 'XSAU'
  | 'XSTO'
  | 'XTKS'
type CalendarDay = {
  core_end: string
  core_start: string
  date: string
  lunch_end?: string
  lunch_start?: string
  overnight_end?: string
  overnight_start?: string
  post_end?: string
  post_start?: string
  pre_end?: string
  pre_start?: string
  settlement_date?: string
}
type MarketAcronym = string
type Bic = string
type Mic = string
type MarketName = string
type MarketTimezone = string
type PublicMarket = {
  acronym: MarketAcronym
  bic?: Bic
  mic?: Mic
  name: MarketName
  timezone: MarketTimezone
}
type PublicCalendarResp = { calendar: CalendarDay[]; market: PublicMarket }
type Phase = 'closed' | 'overnight' | 'pre' | 'core' | 'lunch' | 'post'
type Clock = {
  is_market_day: boolean
  market: PublicMarket
  next_market_close: string
  next_market_open: string
  phase: Phase
  phase_until: string
  timestamp: string
}
type ClockResp = { clocks: Clock[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v1/locates': {
      $get:
        | {
            input: {
              query: {
                page_token?: string
                limit?: unknown
                status?: LocateStatus
                symbol?: string
                start?: string
                end?: string
              }
            }
            output: ListLocatesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_token?: string
                limit?: unknown
                status?: LocateStatus
                symbol?: string
                start?: string
                end?: string
              }
            }
            output: LocateError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                page_token?: string
                limit?: unknown
                status?: LocateStatus
                symbol?: string
                start?: string
                end?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                page_token?: string
                limit?: unknown
                status?: LocateStatus
                symbol?: string
                start?: string
                end?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                page_token?: string
                limit?: unknown
                status?: LocateStatus
                symbol?: string
                start?: string
                end?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateLocateRequest }
            output: Locate
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateLocateRequest }
            output: LocateError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateLocateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateLocateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateLocateRequest }
            output: LocateError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateLocateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/locates/:locate_id': {
      $get:
        | {
            input: { param: { locate_id: string } }
            output: Locate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { locate_id: string } }
            output: LocateError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { locate_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { locate_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { locate_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { locate_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/locates/quotes': {
      $get:
        | {
            input: { query: { symbols: string } }
            output: ListLocateQuotesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { symbols: string } }
            output: LocateError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { symbols: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { symbols: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { symbols: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2beta1/events/activities': {
      $get: {
        input: { query: { since?: string; until?: string; since_id?: string; until_id?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/account': { $get: { input: {}; output: Account; outputFormat: 'json'; status: 200 } }
  } & {
    '/v2/account/activities': {
      $get: {
        input: {
          query: {
            activity_types?: unknown
            category?: 'trade_activity' | 'non_trade_activity'
            order_id?: string
            date?: string
            until?: string
            after?: string
            direction?: 'asc' | 'desc'
            page_size?: unknown
            page_token?: string
          }
        }
        output: (TradingActivities | NonTradeActivities)[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/account/activities/:activity_type': {
      $get: {
        input: { param: { activity_type: ActivityTypeFilter } } & {
          query: {
            order_id?: string
            date?: string
            until?: string
            after?: string
            direction?: 'asc' | 'desc'
            page_size?: unknown
            page_token?: string
          }
        }
        output: (TradingActivities | NonTradeActivities)[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/account/configurations': {
      $get: { input: {}; output: AccountConfigurations; outputFormat: 'json'; status: 200 }
      $patch: {
        input: { json: AccountConfigurations }
        output: AccountConfigurations
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/account/portfolio/history': {
      $get:
        | {
            input: {
              query: {
                period?: string
                timeframe?: PortfolioHistoryTimeframe
                intraday_reporting?: 'market_hours' | 'extended_hours' | 'continuous'
                start?: string
                pnl_reset?: 'no_reset' | 'per_day'
                end?: string
                extended_hours?: string
                cashflow_types?: string
                date_start?: string
                date_end?: string
              }
            }
            output: PortfolioHistory
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                period?: string
                timeframe?: PortfolioHistoryTimeframe
                intraday_reporting?: 'market_hours' | 'extended_hours' | 'continuous'
                start?: string
                pnl_reset?: 'no_reset' | 'per_day'
                end?: string
                extended_hours?: string
                cashflow_types?: string
                date_start?: string
                date_end?: string
              }
            }
            output: PortfolioHistoryError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                period?: string
                timeframe?: PortfolioHistoryTimeframe
                intraday_reporting?: 'market_hours' | 'extended_hours' | 'continuous'
                start?: string
                pnl_reset?: 'no_reset' | 'per_day'
                end?: string
                extended_hours?: string
                cashflow_types?: string
                date_start?: string
                date_end?: string
              }
            }
            output: PortfolioHistoryError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                period?: string
                timeframe?: PortfolioHistoryTimeframe
                intraday_reporting?: 'market_hours' | 'extended_hours' | 'continuous'
                start?: string
                pnl_reset?: 'no_reset' | 'per_day'
                end?: string
                extended_hours?: string
                cashflow_types?: string
                date_start?: string
                date_end?: string
              }
            }
            output: PortfolioHistoryError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                period?: string
                timeframe?: PortfolioHistoryTimeframe
                intraday_reporting?: 'market_hours' | 'extended_hours' | 'continuous'
                start?: string
                pnl_reset?: 'no_reset' | 'per_day'
                end?: string
                extended_hours?: string
                cashflow_types?: string
                date_start?: string
                date_end?: string
              }
            }
            output: PortfolioHistoryError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                period?: string
                timeframe?: PortfolioHistoryTimeframe
                intraday_reporting?: 'market_hours' | 'extended_hours' | 'continuous'
                start?: string
                pnl_reset?: 'no_reset' | 'per_day'
                end?: string
                extended_hours?: string
                cashflow_types?: string
                date_start?: string
                date_end?: string
              }
            }
            output: PortfolioHistoryError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: {
                period?: string
                timeframe?: PortfolioHistoryTimeframe
                intraday_reporting?: 'market_hours' | 'extended_hours' | 'continuous'
                start?: string
                pnl_reset?: 'no_reset' | 'per_day'
                end?: string
                extended_hours?: string
                cashflow_types?: string
                date_start?: string
                date_end?: string
              }
            }
            output: PortfolioHistoryError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                period?: string
                timeframe?: PortfolioHistoryTimeframe
                intraday_reporting?: 'market_hours' | 'extended_hours' | 'continuous'
                start?: string
                pnl_reset?: 'no_reset' | 'per_day'
                end?: string
                extended_hours?: string
                cashflow_types?: string
                date_start?: string
                date_end?: string
              }
            }
            output: PortfolioHistoryError
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v2/assets': {
      $get: {
        input: {
          query: { status?: string; asset_class?: string; exchange?: string; attributes?: unknown }
        }
        output: Assets[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/assets/:symbol_or_asset_id': {
      $get:
        | {
            input: { param: { symbol_or_asset_id: string } }
            output: Assets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { symbol_or_asset_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v2/calendar': {
      $get:
        | {
            input: { query: { start?: string; end?: string; date_type?: 'TRADING' | 'SETTLEMENT' } }
            output: LegacyPublicCalendarResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { start?: string; end?: string; date_type?: 'TRADING' | 'SETTLEMENT' } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { start?: string; end?: string; date_type?: 'TRADING' | 'SETTLEMENT' } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { start?: string; end?: string; date_type?: 'TRADING' | 'SETTLEMENT' } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/clock': {
      $get:
        | { input: {}; output: LegacyClock; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/v2/corporate_actions/announcements': {
      $get: {
        input: {
          query: {
            ca_types: unknown
            since: string
            until: string
            symbol?: string
            cusip?: string
            date_type?: 'declaration_date' | 'ex_date' | 'record_date' | 'payable_date'
          }
        }
        output: CorporateAnnouncement[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/corporate_actions/announcements/:id': {
      $get: {
        input: { param: { id: string } }
        output: CorporateAnnouncement
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/options/contracts': {
      $get: {
        input: {
          query: {
            underlying_symbols?: string
            show_deliverables?: string
            status?: 'active' | 'inactive'
            expiration_date?: string
            expiration_date_gte?: string
            expiration_date_lte?: string
            root_symbol?: string
            type?: OptionContractType
            style?: OptionContractStyle
            strike_price_gte?: unknown
            strike_price_lte?: unknown
            page_token?: string
            limit?: unknown
            ppind?: string
          }
        }
        output: OptionContractsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/options/contracts/:symbol_or_id': {
      $get:
        | {
            input: { param: { symbol_or_id: string } }
            output: OptionContract
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { symbol_or_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v2/orders': {
      $delete:
        | { input: {}; output: CanceledOrderResponse[]; outputFormat: 'json'; status: 207 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
      $get: {
        input: {
          query: {
            status?: 'open' | 'closed' | 'all'
            limit?: unknown
            after?: string
            until?: string
            direction?: 'asc' | 'desc'
            nested?: string
            symbols?: string
            side?: string
            asset_class?: unknown
            before_order_id?: string
            after_order_id?: string
          }
        }
        output: Order[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | { input: { json: CreateOrderRequest }; output: Order; outputFormat: 'json'; status: 200 }
        | { input: { json: CreateOrderRequest }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { json: CreateOrderRequest }; output: {}; outputFormat: string; status: 422 }
    }
  } & {
    '/v2/orders/:order_id': {
      $delete:
        | { input: { param: { order_id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { order_id: string } }; output: {}; outputFormat: string; status: 422 }
      $get: {
        input: { param: { order_id: string } } & { query: { nested?: string } }
        output: Order
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { order_id: string } } & { json: PatchOrderRequest }
        output: Order
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/orders:by_client_order_id': {
      $get: {
        input: { query: { client_order_id: string } }
        output: Order
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/positions': {
      $delete:
        | {
            input: { query: { cancel_orders?: string } }
            output: PositionClosedResponse[]
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { query: { cancel_orders?: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { cancel_orders?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $get: { input: {}; output: Position[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/v2/positions/:symbol_or_asset_id': {
      $delete: {
        input: { param: { symbol_or_asset_id: string } } & {
          query: { qty?: unknown; percentage?: unknown }
        }
        output: Order
        outputFormat: 'json'
        status: 200
      }
      $get: {
        input: { param: { symbol_or_asset_id: string } }
        output: Position
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/positions/:symbol_or_contract_id/do-not-exercise': {
      $post:
        | {
            input: { param: { symbol_or_contract_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { symbol_or_contract_id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { symbol_or_contract_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v2/positions/:symbol_or_contract_id/exercise': {
      $post:
        | {
            input: { param: { symbol_or_contract_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { symbol_or_contract_id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { symbol_or_contract_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v2/tokenization/mint': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TokenizationMintRequest }
            output: TokenizationMintResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TokenizationMintRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TokenizationMintRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TokenizationMintRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TokenizationMintRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v2/tokenization/requests': {
      $get:
        | {
            input: {
              query: {
                type?: TokenizationRequestType
                status?: TokenizationRequestStatus
                underlying_symbol?: string
                issuer?: TokenizationIssuer
                network?: TokenizationNetwork
                after?: string
                before?: string
              }
            }
            output: TokenizationRequest[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                type?: TokenizationRequestType
                status?: TokenizationRequestStatus
                underlying_symbol?: string
                issuer?: TokenizationIssuer
                network?: TokenizationNetwork
                after?: string
                before?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                type?: TokenizationRequestType
                status?: TokenizationRequestStatus
                underlying_symbol?: string
                issuer?: TokenizationIssuer
                network?: TokenizationNetwork
                after?: string
                before?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                type?: TokenizationRequestType
                status?: TokenizationRequestStatus
                underlying_symbol?: string
                issuer?: TokenizationIssuer
                network?: TokenizationNetwork
                after?: string
                before?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v2/tokenization/requests/:tokenization_request_id': {
      $get:
        | {
            input: { param: { tokenization_request_id: string } }
            output: TokenizationRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tokenization_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tokenization_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tokenization_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tokenization_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v2/tokenization/requests:by_client_request_id': {
      $get:
        | {
            input: { query: { client_request_id: string } }
            output: TokenizationRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { client_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { client_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { client_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { client_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v2/wallets': {
      $get: {
        input: { query: { asset?: string; chain?: CryptoChain; network?: 'ethereum' | 'solana' } }
        output: CryptoWallet
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/wallets/fees/estimate': {
      $get: {
        input: {
          query: { asset?: string; from_address?: string; to_address?: string; amount?: string }
        }
        output: WalletFeeEstimateResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/wallets/transfers': {
      $get: { input: {}; output: CryptoTransfer; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/v2/wallets/transfers/:transfer_id': {
      $get: {
        input: { param: { transfer_id: string } }
        output: CryptoTransfer
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/wallets/travel-rule/vasps': {
      $get: {
        input: {
          query: {
            q?: string
            emailDomain?: string
            chainalysisName?: string
            fields?: string
            page?: unknown
            per_page?: unknown
            order?: string
            includeSubsidiaryVASPs?: string
          }
        }
        output: SearchVASPsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/wallets/whitelists': {
      $get: { input: {}; output: WhitelistedAddress; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: CreateWhitelistedAddressRequest }
            output: WhitelistedAddress
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateWhitelistedAddressRequest }
            output: TravelRuleErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/wallets/whitelists/:whitelisted_address_id': {
      $delete: {
        input: { param: { whitelisted_address_id: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/wallets/whitelists/:whitelisted_address_id/travel-rule-info': {
      $patch:
        | {
            input: { param: { whitelisted_address_id: string } } & {
              json: UpdateWhitelistedAddressTravelRuleInfoRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { whitelisted_address_id: string } } & {
              json: UpdateWhitelistedAddressTravelRuleInfoRequest
            }
            output: TravelRuleErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/watchlists': {
      $get: { input: {}; output: WatchlistWithoutAsset[]; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: CreateWatchlistRequest }
            output: Watchlist
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateWatchlistRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v2/watchlists/:watchlist_id': {
      $delete:
        | {
            input: { param: { watchlist_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { watchlist_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $get: {
        input: { param: { watchlist_id: string } }
        output: Watchlist
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { watchlist_id: string } } & { json: AddAssetToWatchlistRequest }
            output: Watchlist
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { watchlist_id: string } } & { json: AddAssetToWatchlistRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { watchlist_id: string } } & { json: UpdateWatchlistRequest }
            output: Watchlist
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { watchlist_id: string } } & { json: UpdateWatchlistRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v2/watchlists/:watchlist_id/:symbol': {
      $delete: {
        input: { param: { watchlist_id: string; symbol: string } }
        output: Watchlist
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/watchlists:by_name': {
      $delete: { input: { query: { name: string } }; output: {}; outputFormat: string; status: 204 }
      $get: {
        input: { query: { name: string } }
        output: Watchlist
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { query: { name: string } } & { json: AddAssetToWatchlistRequest }
            output: Watchlist
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name: string } } & { json: AddAssetToWatchlistRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { query: { name: string } } & { json: UpdateWatchlistRequest }
            output: Watchlist
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name: string } } & { json: UpdateWatchlistRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v3/calendar/:market': {
      $get:
        | {
            input: { param: { market: Market } } & {
              query: { start?: string; end?: string; timezone?: 'UTC' }
            }
            output: PublicCalendarResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { market: Market } } & {
              query: { start?: string; end?: string; timezone?: 'UTC' }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { market: Market } } & {
              query: { start?: string; end?: string; timezone?: 'UTC' }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { market: Market } } & {
              query: { start?: string; end?: string; timezone?: 'UTC' }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v3/clock': {
      $get:
        | {
            input: { query: { markets?: string; time?: string } }
            output: ClockResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { markets?: string; time?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { markets?: string; time?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { markets?: string; time?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  },
  '/'
>
export default routes
