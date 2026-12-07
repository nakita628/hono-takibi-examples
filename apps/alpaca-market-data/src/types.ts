type EventId = string
type Timestamp = string
type FixedIncomePrice = { p: number; t: Timestamp; ytm?: number; ytw?: number }
type FixedIncomeLatestPricesResp = { prices: { [key: string]: FixedIncomePrice } }
type FixedIncomeQuote = {
  ams: bigint
  ap: number
  as: bigint
  aytm: number
  aytw: number
  bms: bigint
  bp: number
  bs: bigint
  bytm: number
  bytw: number
  t: Timestamp
}
type FixedIncomeLatestQuotesResp = { quotes: { [key: string]: FixedIncomeQuote } }
type NewsImage = { size: 'thumb' | 'small' | 'large'; url: string }
type News = {
  author: string
  content: string
  created_at: string
  headline: string
  id: bigint
  images: NewsImage[]
  source: string
  summary: string
  symbols: string[]
  updated_at: string
  url?: string | null
}
type NextPageToken = string | null
type NewsResp = { news: News[]; next_page_token: NextPageToken }
type Sort = 'asc' | 'desc'
type OptionBar = {
  c: number
  h: number
  l: number
  n: bigint
  o: number
  t: Timestamp
  v: bigint
  vw: number
}
type OptionBarsResp = {
  bars: { [key: string]: OptionBar[] }
  currency?: string
  next_page_token: NextPageToken
}
type OptionConditions = { [key: string]: string }
type OptionExchanges = { [key: string]: string }
type OptionFeed = 'opra' | 'indicative'
type OptionQuote = {
  ap: number
  as: number
  ax: string
  bp: number
  bs: number
  bx: string
  c: string
  t: Timestamp
}
type OptionLatestQuotesResp = { quotes: { [key: string]: OptionQuote } }
type OptionGreeks = { delta: number; gamma: number; rho: number; theta: number; vega: number }
type OptionTrade = { c: string; p: number; s: number; t: Timestamp; x: string }
type OptionSnapshot = {
  dailyBar?: OptionBar
  greeks?: OptionGreeks
  impliedVolatility?: number
  latestQuote?: OptionQuote
  latestTrade?: OptionTrade
  minuteBar?: OptionBar
  prevDailyBar?: OptionBar
}
type OptionSnapshotsResp = {
  next_page_token: NextPageToken
  snapshots: { [key: string]: OptionSnapshot }
}
type OptionTradesResp = {
  currency?: string
  next_page_token: NextPageToken
  trades: { [key: string]: OptionTrade[] }
}
type OptionLatestTradesResp = { trades: { [key: string]: OptionTrade } }
type MarketType = 'stocks' | 'crypto'
type Mover = { change: number; percent_change: number; price: number; symbol: string }
type MoversResp = {
  gainers: Mover[]
  last_updated: string
  losers: Mover[]
  market_type: MarketType
}
type MostActive = { symbol: string; trade_count: bigint; volume: bigint }
type MostActivesResp = { last_updated: string; most_actives: MostActive[] }
type CryptoHistoricalLoc = 'us' | 'us-1' | 'us-2' | 'eu-1' | 'bs-1'
type CryptoBar = {
  c: number
  h: number
  l: number
  n: bigint
  o: number
  t: Timestamp
  v: number
  vw: number
}
type CryptoBarsResp = { bars: { [key: string]: CryptoBar[] }; next_page_token: NextPageToken }
type CryptoLatestLoc = 'us' | 'us-1' | 'us-2' | 'eu-1' | 'bs-1'
type CryptoLatestBarsResp = { bars: { [key: string]: CryptoBar } }
type CryptoOrderbookEntry = { p: number; s: number }
type CryptoOrderbook = { a: CryptoOrderbookEntry[]; b: CryptoOrderbookEntry[]; t: Timestamp }
type CryptoLatestOrderbooksResp = { orderbooks: { [key: string]: CryptoOrderbook } }
type CryptoQuote = { ap: number; as: number; bp: number; bs: number; t: Timestamp }
type CryptoLatestQuotesResp = { quotes: { [key: string]: CryptoQuote } }
type CryptoTakerSide = 'B' | 'S' | '-'
type CryptoTrade = { i: bigint; p: number; s: number; t: Timestamp; tks: CryptoTakerSide }
type CryptoLatestTradesResp = { trades: { [key: string]: CryptoTrade } }
type CryptoQuotesResp = { next_page_token: NextPageToken; quotes: { [key: string]: CryptoQuote[] } }
type CryptoSnapshot = {
  dailyBar?: CryptoBar
  latestQuote?: CryptoQuote
  latestTrade?: CryptoTrade
  minuteBar?: CryptoBar
  prevDailyBar?: CryptoBar
}
type CryptoSnapshotsResp = { snapshots: { [key: string]: CryptoSnapshot } }
type CryptoTradesResp = { next_page_token: NextPageToken; trades: { [key: string]: CryptoTrade[] } }
type Region = 'us' | 'non_us' | 'all'
type DataQuality = 'complete' | 'all'
type Currency = string
type ExDate = string
type CaId = string
type Isin = string
type PayableDate = string
type ProcessDate = string
type RecordDate = string
type CapitalGainsDistribution = {
  currency?: Currency
  cusip: string
  ex_date: ExDate
  id: CaId
  isin?: Isin
  long_term_rate?: number
  payable_date?: PayableDate
  process_date: ProcessDate
  record_date?: RecordDate
  short_term_rate?: number
  symbol: string
}
type CashDividend = {
  currency?: Currency
  cusip: string
  due_bill_off_date?: string
  due_bill_on_date?: string
  ex_date: ExDate
  foreign: boolean
  id: CaId
  isin?: Isin
  payable_date?: PayableDate
  process_date: ProcessDate
  rate: number
  record_date?: RecordDate
  special: boolean
  sub_type?: 'interest' | 'return_of_capital'
  symbol: string
}
type EffectiveDate = string
type CashMerger = {
  acquiree_cusip: string
  acquiree_isin?: Isin
  acquiree_symbol: string
  acquirer_cusip?: string
  acquirer_isin?: Isin
  acquirer_symbol?: string
  currency?: Currency
  effective_date: EffectiveDate
  id: CaId
  payable_date?: PayableDate
  process_date: ProcessDate
  rate: number
}
type DueBillRedemptionDate = string
type ForwardSplit = {
  currency?: Currency
  cusip: string
  due_bill_redemption_date?: DueBillRedemptionDate
  ex_date: ExDate
  id: CaId
  isin?: Isin
  new_rate: number
  old_rate: number
  payable_date?: PayableDate
  process_date: ProcessDate
  record_date?: RecordDate
  symbol: string
}
type NameChange = {
  currency?: Currency
  id: CaId
  new_cusip: string
  new_isin?: Isin
  new_symbol: string
  old_cusip: string
  old_isin?: Isin
  old_symbol: string
  process_date: ProcessDate
}
type PartialCall = {
  currency?: Currency
  cusip?: string
  dividend_rate?: number
  id: CaId
  isin?: Isin
  lottery_date?: string
  lottery_type?: 'original' | 'supplemental'
  payable_date?: PayableDate
  price?: number
  process_date: ProcessDate
  record_date?: RecordDate
  results_publication_date?: string
  symbol: string
}
type Redemption = {
  currency?: Currency
  cusip: string
  id: CaId
  isin?: Isin
  payable_date?: PayableDate
  process_date: ProcessDate
  rate: number
  symbol: string
}
type ReorganizationStockMovement = {
  cusip: string
  isin?: string
  new_rate: number
  source_rate: number
  symbol: string
}
type Reorganization = {
  cash_rate?: number
  currency?: Currency
  cusip: string
  effective_date: EffectiveDate
  id: CaId
  isin?: string
  payable_date?: PayableDate
  process_date: ProcessDate
  stock_movements?: ReorganizationStockMovement[]
  symbol: string
}
type ReverseSplit = {
  currency?: Currency
  ex_date: ExDate
  id: CaId
  new_cusip: string
  new_isin?: Isin
  new_rate: number
  new_symbol?: string
  old_cusip: string
  old_isin?: Isin
  old_rate: number
  payable_date?: PayableDate
  process_date: ProcessDate
  record_date?: RecordDate
  symbol: string
}
type ExpirationDate = string
type RightsDistribution = {
  currency?: Currency
  ex_date: ExDate
  expiration_date?: ExpirationDate
  id: CaId
  new_cusip: string
  new_isin?: Isin
  new_symbol: string
  payable_date: PayableDate
  process_date: ProcessDate
  rate: number
  record_date?: RecordDate
  source_cusip: string
  source_isin?: Isin
  source_symbol: string
}
type SpinOff = {
  currency?: Currency
  due_bill_redemption_date?: DueBillRedemptionDate
  ex_date: ExDate
  id: CaId
  new_cusip: string
  new_isin?: Isin
  new_rate: number
  new_symbol: string
  payable_date?: PayableDate
  process_date: ProcessDate
  record_date?: RecordDate
  source_cusip: string
  source_isin?: Isin
  source_rate: number
  source_symbol: string
}
type StockAndCashMerger = {
  acquiree_cusip: string
  acquiree_isin?: Isin
  acquiree_rate: number
  acquiree_symbol: string
  acquirer_cusip: string
  acquirer_isin?: Isin
  acquirer_rate: number
  acquirer_symbol: string
  cash_rate: number
  currency?: Currency
  effective_date: EffectiveDate
  id: CaId
  payable_date?: PayableDate
  process_date: ProcessDate
}
type StockDividend = {
  currency?: Currency
  cusip: string
  ex_date: ExDate
  id: CaId
  isin?: Isin
  payable_date?: PayableDate
  process_date: ProcessDate
  rate: number
  record_date?: RecordDate
  symbol: string
}
type StockMerger = {
  acquiree_cusip: string
  acquiree_isin?: Isin
  acquiree_rate: number
  acquiree_symbol: string
  acquirer_cusip: string
  acquirer_isin?: Isin
  acquirer_rate: number
  acquirer_symbol: string
  currency?: Currency
  effective_date: EffectiveDate
  id: CaId
  payable_date?: PayableDate
  process_date: ProcessDate
}
type UnitSplit = {
  alternate_cusip: string
  alternate_isin?: Isin
  alternate_rate: number
  alternate_symbol: string
  currency?: Currency
  effective_date: EffectiveDate
  id: CaId
  new_cusip: string
  new_isin?: Isin
  new_rate: number
  new_symbol: string
  old_cusip: string
  old_isin?: Isin
  old_rate: number
  old_symbol: string
  payable_date?: PayableDate
  process_date: ProcessDate
}
type WorthlessRemoval = {
  currency?: Currency
  cusip: string
  id: CaId
  isin?: Isin
  process_date: ProcessDate
  symbol: string
}
type CorporateActions = {
  capital_gains_distributions?: CapitalGainsDistribution[]
  cash_dividends?: CashDividend[]
  cash_mergers?: CashMerger[]
  forward_splits?: ForwardSplit[]
  name_changes?: NameChange[]
  partial_calls?: PartialCall[]
  redemptions?: Redemption[]
  reorganizations?: Reorganization[]
  reverse_splits?: ReverseSplit[]
  rights_distributions?: RightsDistribution[]
  spin_offs?: SpinOff[]
  stock_and_cash_mergers?: StockAndCashMerger[]
  stock_dividends?: StockDividend[]
  stock_mergers?: StockMerger[]
  unit_splits?: UnitSplit[]
  worthless_removals?: WorthlessRemoval[]
}
type CorporateActionsResp = { corporate_actions: CorporateActions; next_page_token: NextPageToken }
type StockAuctionFeed = string
type StockAuction = { c: string; p: number; s?: bigint; t: Timestamp; x: string }
type Date = string
type StockDailyAuctions = { c: StockAuction[]; d: Date; o: StockAuction[] }
type StockAuctionsRespSingle = {
  auctions: StockDailyAuctions[]
  currency?: string
  next_page_token: NextPageToken
  symbol: string
}
type StockHistoricalFeed = 'iex' | 'otc' | 'sip' | 'boats'
type StockBar = {
  c: number
  h: number
  l: number
  n: bigint
  o: number
  t: Timestamp
  v: bigint
  vw: number
}
type StockBarsRespSingle = {
  bars: StockBar[]
  currency?: string
  next_page_token: NextPageToken
  symbol: string
}
type StockLatestFeed = 'delayed_sip' | 'iex' | 'otc' | 'sip' | 'boats' | 'overnight'
type StockLatestBarsRespSingle = { bar: StockBar; currency?: string; symbol: string }
type StockTape = 'A' | 'B' | 'C' | 'N' | 'O'
type StockQuote = {
  ap: number
  as: number
  ax: string
  bp: number
  bs: number
  bx: string
  c: string[]
  t: Timestamp
  z: StockTape
}
type StockQuotesRespSingle = {
  currency?: string
  next_page_token: NextPageToken
  quotes: StockQuote[]
  symbol: string
}
type StockLatestQuotesRespSingle = { currency?: string; quote: StockQuote; symbol: string }
type StockTradeUpdate = 'canceled' | 'incorrect' | 'corrected'
type StockTrade = {
  c: string[]
  i: bigint
  p: number
  s: number
  t: Timestamp
  u?: StockTradeUpdate
  x: string
  z: StockTape
}
type StockSnapshot = {
  dailyBar?: StockBar
  latestQuote?: StockQuote
  latestTrade?: StockTrade
  minuteBar?: StockBar
  prevDailyBar?: StockBar
}
type StockSnapshotsRespSingle = StockSnapshot & { currency?: string; symbol?: string }
type StockTradesRespSingle = {
  currency?: string
  next_page_token: NextPageToken
  symbol: string
  trades: StockTrade[]
}
type StockLatestTradesRespSingle = { currency?: string; symbol: string; trade: StockTrade }
type StockAuctionsResp = {
  auctions: { [key: string]: StockDailyAuctions[] }
  currency?: string
  next_page_token: NextPageToken
}
type StockBarsResp = {
  bars: { [key: string]: StockBar[] }
  currency?: string
  next_page_token: NextPageToken
}
type StockLatestBarsResp = { bars: { [key: string]: StockBar }; currency?: string }
type StockConditions = { [key: string]: string }
type StockExchanges = { [key: string]: string }
type StockQuotesResp = {
  currency?: string
  next_page_token: NextPageToken
  quotes: { [key: string]: StockQuote[] }
}
type StockLatestQuotesResp = { currency?: string; quotes: { [key: string]: StockQuote } }
type StockSnapshotsResp = { [key: string]: StockSnapshot }
type StockTradesResp = {
  currency?: string
  next_page_token: NextPageToken
  trades: { [key: string]: StockTrade[] }
}
type StockLatestTradesResp = { currency?: string; trades: { [key: string]: StockTrade } }
type StockV3HistoricalFeed = 'euroctp' | 'xetr' | 'xhkg' | 'xlon' | 'xsau'
type StockV3Bar = {
  c: string
  h: string
  l: string
  n: string
  o: string
  t: Timestamp
  v: string
  vw: string
}
type StockV3BarsResp = { bars: { [key: string]: StockV3Bar[] }; next_page_token: NextPageToken }
type StockV3LatestFeed = 'delayed_xlon' | 'euroctp' | 'xetr' | 'xhkg' | 'xlon' | 'xsau'
type StockV3LatestBarsResp = { bars: { [key: string]: StockV3Bar } }
type StockV3Quote = { ap: string; as: string; bp: string; bs: string; t: Timestamp }
type StockV3LatestQuotesResp = { quotes: { [key: string]: StockV3Quote } }
type StockV3Trade = { i?: string; m: string; p: string; s: string; t: Timestamp }
type StockV3LatestTradesResp = { trades: { [key: string]: StockV3Trade } }
type StockV3QuotesResp = {
  next_page_token: NextPageToken
  quotes: { [key: string]: StockV3Quote[] }
}
type StockV3Snapshot = {
  daily_bar?: StockV3Bar
  latest_quote?: StockV3Quote
  latest_trade?: StockV3Trade
  minute_bar?: StockV3Bar
  prev_daily_bar?: StockV3Bar
}
type StockV3SnapshotsResp = { snapshots: { [key: string]: StockV3Snapshot } }
type StockV3TradesResp = {
  next_page_token: NextPageToken
  trades: { [key: string]: StockV3Trade[] }
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v1beta1/events/corporate-actions': {
      $get:
        | {
            input: {
              query: {
                type?: unknown
                region?: 'all' | 'us' | 'non_us'
                since?: string
                until?: string
                since_id?: EventId
                until_id?: EventId
              }
            } & { header: { 'Last-Event-Id'?: EventId } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                type?: unknown
                region?: 'all' | 'us' | 'non_us'
                since?: string
                until?: string
                since_id?: EventId
                until_id?: EventId
              }
            } & { header: { 'Last-Event-Id'?: EventId } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                type?: unknown
                region?: 'all' | 'us' | 'non_us'
                since?: string
                until?: string
                since_id?: EventId
                until_id?: EventId
              }
            } & { header: { 'Last-Event-Id'?: EventId } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                type?: unknown
                region?: 'all' | 'us' | 'non_us'
                since?: string
                until?: string
                since_id?: EventId
                until_id?: EventId
              }
            } & { header: { 'Last-Event-Id'?: EventId } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                type?: unknown
                region?: 'all' | 'us' | 'non_us'
                since?: string
                until?: string
                since_id?: EventId
                until_id?: EventId
              }
            } & { header: { 'Last-Event-Id'?: EventId } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                type?: unknown
                region?: 'all' | 'us' | 'non_us'
                since?: string
                until?: string
                since_id?: EventId
                until_id?: EventId
              }
            } & { header: { 'Last-Event-Id'?: EventId } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/fixed_income/latest/prices': {
      $get:
        | {
            input: { query: { isins: string } }
            output: FixedIncomeLatestPricesResp
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { isins: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { query: { isins: string } }; output: {}; outputFormat: string; status: 401 }
        | { input: { query: { isins: string } }; output: {}; outputFormat: string; status: 403 }
        | { input: { query: { isins: string } }; output: {}; outputFormat: string; status: 429 }
        | { input: { query: { isins: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/v1beta1/fixed_income/latest/quotes': {
      $get:
        | {
            input: { query: { isins: string; trade_size?: unknown } }
            output: FixedIncomeLatestQuotesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { isins: string; trade_size?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { isins: string; trade_size?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { isins: string; trade_size?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { isins: string; trade_size?: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { isins: string; trade_size?: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/logos/:symbol': {
      $get:
        | {
            input: { param: { symbol: string } } & { query: { placeholder?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { symbol: string } } & { query: { placeholder?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { symbol: string } } & { query: { placeholder?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { symbol: string } } & { query: { placeholder?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { symbol: string } } & { query: { placeholder?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { symbol: string } } & { query: { placeholder?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/news': {
      $get:
        | {
            input: {
              query: {
                start?: string
                end?: string
                sort?: 'asc' | 'desc'
                symbols?: string
                limit?: unknown
                include_content?: string
                exclude_contentless?: string
                page_token?: string
              }
            }
            output: NewsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start?: string
                end?: string
                sort?: 'asc' | 'desc'
                symbols?: string
                limit?: unknown
                include_content?: string
                exclude_contentless?: string
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                start?: string
                end?: string
                sort?: 'asc' | 'desc'
                symbols?: string
                limit?: unknown
                include_content?: string
                exclude_contentless?: string
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                start?: string
                end?: string
                sort?: 'asc' | 'desc'
                symbols?: string
                limit?: unknown
                include_content?: string
                exclude_contentless?: string
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                start?: string
                end?: string
                sort?: 'asc' | 'desc'
                symbols?: string
                limit?: unknown
                include_content?: string
                exclude_contentless?: string
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                start?: string
                end?: string
                sort?: 'asc' | 'desc'
                symbols?: string
                limit?: unknown
                include_content?: string
                exclude_contentless?: string
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/options/bars': {
      $get:
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: OptionBarsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/options/meta/conditions/:ticktype': {
      $get:
        | {
            input: { param: { ticktype: 'trade' | 'quote' } }
            output: OptionConditions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticktype: 'trade' | 'quote' } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { ticktype: 'trade' | 'quote' } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { ticktype: 'trade' | 'quote' } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { ticktype: 'trade' | 'quote' } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { ticktype: 'trade' | 'quote' } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/options/meta/exchanges': {
      $get:
        | { input: {}; output: OptionExchanges; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 400 }
        | { input: {}; output: {}; outputFormat: string; status: 401 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/v1beta1/options/quotes/latest': {
      $get:
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: OptionLatestQuotesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/options/snapshots': {
      $get:
        | {
            input: {
              query: {
                symbols: string
                feed?: OptionFeed
                updated_since?: string
                limit?: unknown
                page_token?: string
              }
            }
            output: OptionSnapshotsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                symbols: string
                feed?: OptionFeed
                updated_since?: string
                limit?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                symbols: string
                feed?: OptionFeed
                updated_since?: string
                limit?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                symbols: string
                feed?: OptionFeed
                updated_since?: string
                limit?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                symbols: string
                feed?: OptionFeed
                updated_since?: string
                limit?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                symbols: string
                feed?: OptionFeed
                updated_since?: string
                limit?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/options/snapshots/:underlying_symbol': {
      $get:
        | {
            input: { param: { underlying_symbol: string } } & {
              query: {
                feed?: OptionFeed
                limit?: unknown
                updated_since?: string
                page_token?: string
                type?: 'call' | 'put'
                strike_price_gte?: unknown
                strike_price_lte?: unknown
                expiration_date?: string
                expiration_date_gte?: string
                expiration_date_lte?: string
                root_symbol?: string
              }
            }
            output: OptionSnapshotsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { underlying_symbol: string } } & {
              query: {
                feed?: OptionFeed
                limit?: unknown
                updated_since?: string
                page_token?: string
                type?: 'call' | 'put'
                strike_price_gte?: unknown
                strike_price_lte?: unknown
                expiration_date?: string
                expiration_date_gte?: string
                expiration_date_lte?: string
                root_symbol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { underlying_symbol: string } } & {
              query: {
                feed?: OptionFeed
                limit?: unknown
                updated_since?: string
                page_token?: string
                type?: 'call' | 'put'
                strike_price_gte?: unknown
                strike_price_lte?: unknown
                expiration_date?: string
                expiration_date_gte?: string
                expiration_date_lte?: string
                root_symbol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { underlying_symbol: string } } & {
              query: {
                feed?: OptionFeed
                limit?: unknown
                updated_since?: string
                page_token?: string
                type?: 'call' | 'put'
                strike_price_gte?: unknown
                strike_price_lte?: unknown
                expiration_date?: string
                expiration_date_gte?: string
                expiration_date_lte?: string
                root_symbol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { underlying_symbol: string } } & {
              query: {
                feed?: OptionFeed
                limit?: unknown
                updated_since?: string
                page_token?: string
                type?: 'call' | 'put'
                strike_price_gte?: unknown
                strike_price_lte?: unknown
                expiration_date?: string
                expiration_date_gte?: string
                expiration_date_lte?: string
                root_symbol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { underlying_symbol: string } } & {
              query: {
                feed?: OptionFeed
                limit?: unknown
                updated_since?: string
                page_token?: string
                type?: 'call' | 'put'
                strike_price_gte?: unknown
                strike_price_lte?: unknown
                expiration_date?: string
                expiration_date_gte?: string
                expiration_date_lte?: string
                root_symbol?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/options/trades': {
      $get:
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: OptionTradesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/options/trades/latest': {
      $get:
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: OptionLatestTradesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { symbols: string; feed?: OptionFeed } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/screener/:market_type/movers': {
      $get:
        | {
            input: { param: { market_type: MarketType } } & { query: { top?: unknown } }
            output: MoversResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { market_type: MarketType } } & { query: { top?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { market_type: MarketType } } & { query: { top?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { market_type: MarketType } } & { query: { top?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { market_type: MarketType } } & { query: { top?: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { market_type: MarketType } } & { query: { top?: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta1/screener/stocks/most-actives': {
      $get:
        | {
            input: { query: { by?: 'volume' | 'trades'; top?: unknown } }
            output: MostActivesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { by?: 'volume' | 'trades'; top?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { by?: 'volume' | 'trades'; top?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { by?: 'volume' | 'trades'; top?: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { by?: 'volume' | 'trades'; top?: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { by?: 'volume' | 'trades'; top?: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta3/crypto/:loc/bars': {
      $get:
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: CryptoBarsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta3/crypto/:loc/latest/bars': {
      $get:
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: CryptoLatestBarsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta3/crypto/:loc/latest/orderbooks': {
      $get:
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: CryptoLatestOrderbooksResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta3/crypto/:loc/latest/quotes': {
      $get:
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: CryptoLatestQuotesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta3/crypto/:loc/latest/trades': {
      $get:
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: CryptoLatestTradesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta3/crypto/:loc/quotes': {
      $get:
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: CryptoQuotesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta3/crypto/:loc/snapshots': {
      $get:
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: CryptoSnapshotsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { loc: CryptoLatestLoc } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1beta3/crypto/:loc/trades': {
      $get:
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: CryptoTradesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { loc: CryptoHistoricalLoc } } & {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1/corporate-actions': {
      $get:
        | {
            input: {
              query: {
                symbols?: string
                cusips?: string
                types?: string
                region?: Region
                start?: string
                end?: string
                ids?: string
                limit?: unknown
                data_quality?: DataQuality
                page_token?: string
                sort?: Sort & string
              }
            }
            output: CorporateActionsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                symbols?: string
                cusips?: string
                types?: string
                region?: Region
                start?: string
                end?: string
                ids?: string
                limit?: unknown
                data_quality?: DataQuality
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                symbols?: string
                cusips?: string
                types?: string
                region?: Region
                start?: string
                end?: string
                ids?: string
                limit?: unknown
                data_quality?: DataQuality
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                symbols?: string
                cusips?: string
                types?: string
                region?: Region
                start?: string
                end?: string
                ids?: string
                limit?: unknown
                data_quality?: DataQuality
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                symbols?: string
                cusips?: string
                types?: string
                region?: Region
                start?: string
                end?: string
                ids?: string
                limit?: unknown
                data_quality?: DataQuality
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                symbols?: string
                cusips?: string
                types?: string
                region?: Region
                start?: string
                end?: string
                ids?: string
                limit?: unknown
                data_quality?: DataQuality
                page_token?: string
                sort?: Sort & string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/:symbol/auctions': {
      $get:
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: StockAuctionsRespSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/:symbol/bars': {
      $get:
        | {
            input: { param: { symbol: string } } & {
              query: {
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: StockBarsRespSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/:symbol/bars/latest': {
      $get:
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: StockLatestBarsRespSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/:symbol/quotes': {
      $get:
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: StockQuotesRespSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/:symbol/quotes/latest': {
      $get:
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: StockLatestQuotesRespSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/:symbol/snapshot': {
      $get:
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: StockSnapshotsRespSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/:symbol/trades': {
      $get:
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: StockTradesRespSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { symbol: string } } & {
              query: {
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/:symbol/trades/latest': {
      $get:
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: StockLatestTradesRespSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { symbol: string } } & {
              query: { feed?: StockLatestFeed; currency?: string }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/auctions': {
      $get:
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: StockAuctionsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockAuctionFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/bars': {
      $get:
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: StockBarsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                symbols: string
                timeframe: string
                start?: string
                end?: string
                limit?: unknown
                adjustment?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/bars/latest': {
      $get:
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: StockLatestBarsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/meta/conditions/:ticktype': {
      $get:
        | {
            input: { param: { ticktype: 'trade' | 'quote' } } & {
              query: { tape: 'A' | 'B' | 'C' }
            } & { header: { 'End-User-Id'?: string } }
            output: StockConditions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticktype: 'trade' | 'quote' } } & {
              query: { tape: 'A' | 'B' | 'C' }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { ticktype: 'trade' | 'quote' } } & {
              query: { tape: 'A' | 'B' | 'C' }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { ticktype: 'trade' | 'quote' } } & {
              query: { tape: 'A' | 'B' | 'C' }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { ticktype: 'trade' | 'quote' } } & {
              query: { tape: 'A' | 'B' | 'C' }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { ticktype: 'trade' | 'quote' } } & {
              query: { tape: 'A' | 'B' | 'C' }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/meta/exchanges': {
      $get:
        | {
            input: { header: { 'End-User-Id'?: string } }
            output: StockExchanges
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/quotes': {
      $get:
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: StockQuotesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/quotes/latest': {
      $get:
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: StockLatestQuotesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/snapshots': {
      $get:
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: StockSnapshotsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/trades': {
      $get:
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: StockTradesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                symbols: string
                start?: string
                end?: string
                limit?: unknown
                asof?: string
                feed?: StockHistoricalFeed
                currency?: string
                page_token?: string
                sort?: Sort & string
              }
            } & { header: { 'End-User-Id'?: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/stocks/trades/latest': {
      $get:
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: StockLatestTradesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { symbols: string; feed?: StockLatestFeed; currency?: string } } & {
              header: { 'End-User-Id'?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v3/stocks/:feed/bars': {
      $get:
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                timeframe: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: StockV3BarsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                timeframe: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                timeframe: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                timeframe: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                timeframe: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                timeframe: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                timeframe: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v3/stocks/:feed/latest/bars': {
      $get:
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: StockV3LatestBarsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v3/stocks/:feed/latest/quotes': {
      $get:
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: StockV3LatestQuotesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v3/stocks/:feed/latest/trades': {
      $get:
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: StockV3LatestTradesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v3/stocks/:feed/quotes': {
      $get:
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: StockV3QuotesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v3/stocks/:feed/snapshots': {
      $get:
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: StockV3SnapshotsResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { feed: StockV3LatestFeed } } & { query: { symbols: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v3/stocks/:feed/trades': {
      $get:
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: StockV3TradesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { feed: StockV3HistoricalFeed } } & {
              query: {
                symbols: string
                start: string | string
                end?: string | string
                sort?: Sort & string
                page_size?: unknown
                page_token?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  },
  '/'
>
export default routes
