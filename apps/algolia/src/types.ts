type ErrorBase = { message?: string }
type ParamsAsString = string
type SearchParamsString = { params?: ParamsAsString }
type Query = string
type SearchParamsQuery = { query?: Query }
type SimilarQuery = string
type Filters = string
type FacetFilters = FacetFilters[] | string
type OptionalFilters = OptionalFilters[] | string
type NumericFilters = NumericFilters[] | string
type TagFilters = TagFilters[] | string
type SumOrFiltersScores = boolean
type RestrictSearchableAttributes = string[]
type FacetingAfterDistinct = boolean
type Page = number
type Length = number
type AroundLatLng = string
type AroundLatLngViaIP = boolean
type AroundRadiusAll = 'all'
type AroundRadius = number | AroundRadiusAll
type AroundPrecisionFromValue = { from?: number; value?: number }[]
type AroundPrecision = number | AroundPrecisionFromValue
type MinimumAroundRadius = number
type InsideBoundingBoxArray = number[][]
type InsideBoundingBox = string | null | InsideBoundingBoxArray
type InsidePolygon = number[][]
type SupportedLanguage =
  | 'af'
  | 'ar'
  | 'az'
  | 'bg'
  | 'bn'
  | 'ca'
  | 'cs'
  | 'cy'
  | 'da'
  | 'de'
  | 'el'
  | 'en'
  | 'eo'
  | 'es'
  | 'et'
  | 'eu'
  | 'fa'
  | 'fi'
  | 'fo'
  | 'fr'
  | 'ga'
  | 'gl'
  | 'he'
  | 'hi'
  | 'hu'
  | 'hy'
  | 'id'
  | 'is'
  | 'it'
  | 'ja'
  | 'ka'
  | 'kk'
  | 'ko'
  | 'ku'
  | 'ky'
  | 'lt'
  | 'lv'
  | 'mi'
  | 'mn'
  | 'mr'
  | 'ms'
  | 'mt'
  | 'nb'
  | 'nl'
  | 'no'
  | 'ns'
  | 'pl'
  | 'ps'
  | 'pt'
  | 'pt-br'
  | 'qu'
  | 'ro'
  | 'ru'
  | 'sk'
  | 'sq'
  | 'sv'
  | 'sw'
  | 'ta'
  | 'te'
  | 'th'
  | 'tl'
  | 'tn'
  | 'tr'
  | 'tt'
  | 'uk'
  | 'ur'
  | 'uz'
  | 'zh'
type NaturalLanguages = SupportedLanguage[]
type RuleContexts = string[]
type PersonalizationImpact = number
type UserToken = string
type GetRankingInfo = boolean
type Synonyms = boolean
type ClickAnalytics = boolean
type Analytics = boolean
type AnalyticsTags = string[]
type PercentileComputation = boolean
type EnableABTest = boolean
type BaseSearchParamsWithoutQuery = {
  similarQuery?: SimilarQuery
  filters?: Filters
  facetFilters?: FacetFilters
  optionalFilters?: OptionalFilters
  numericFilters?: NumericFilters
  tagFilters?: TagFilters
  sumOrFiltersScores?: SumOrFiltersScores
  restrictSearchableAttributes?: RestrictSearchableAttributes
  facets?: string[]
  facetingAfterDistinct?: FacetingAfterDistinct
  page?: Page
  offset?: number
  length?: Length
  aroundLatLng?: AroundLatLng
  aroundLatLngViaIP?: AroundLatLngViaIP
  aroundRadius?: AroundRadius
  aroundPrecision?: AroundPrecision
  minimumAroundRadius?: MinimumAroundRadius
  insideBoundingBox?: InsideBoundingBox
  insidePolygon?: InsidePolygon
  naturalLanguages?: NaturalLanguages
  ruleContexts?: RuleContexts
  personalizationImpact?: PersonalizationImpact
  userToken?: UserToken
  getRankingInfo?: GetRankingInfo
  synonyms?: Synonyms
  clickAnalytics?: ClickAnalytics
  analytics?: Analytics
  analyticsTags?: AnalyticsTags
  percentileComputation?: PercentileComputation
  enableABTest?: EnableABTest
}
type BaseSearchParams = SearchParamsQuery & BaseSearchParamsWithoutQuery
type AttributesToRetrieve = string[]
type RelevancyStrictness = number
type AttributesToHighlight = string[]
type AttributesToSnippet = string[]
type HighlightPreTag = string
type HighlightPostTag = string
type SnippetEllipsisText = string
type RestrictHighlightAndSnippetArrays = boolean
type HitsPerPage = number
type MinWordSizefor1Typo = number
type MinWordSizefor2Typos = number
type TypoToleranceEnum = 'min' | 'strict' | 'true' | 'false'
type TypoTolerance = boolean | TypoToleranceEnum
type AllowTyposOnNumericTokens = boolean
type DisableTypoToleranceOnAttributes = string[]
type BooleanString = 'true' | 'false'
type IgnorePlurals = SupportedLanguage[] | BooleanString | boolean
type RemoveStopWords = SupportedLanguage[] | boolean
type QueryLanguages = SupportedLanguage[]
type DecompoundQuery = boolean
type EnableRules = boolean
type EnablePersonalization = boolean
type QueryType = 'prefixLast' | 'prefixAll' | 'prefixNone'
type RemoveWordsIfNoResults = 'none' | 'lastWords' | 'firstWords' | 'allOptional'
type Mode = 'neuralSearch' | 'keywordSearch'
type SemanticSearch = { eventSources?: string[] | null }
type AdvancedSyntax = boolean
type OptionalWordsArray = string[]
type OptionalWords = string | null | OptionalWordsArray
type DisableExactOnAttributes = string[]
type ExactOnSingleWordQuery = 'attribute' | 'none' | 'word'
type AlternativesAsExact =
  | 'ignorePlurals'
  | 'singleWordSynonym'
  | 'multiWordsSynonym'
  | 'ignoreConjugations'
type IndexSettingsAlternativesAsExact = AlternativesAsExact[]
type AdvancedSyntaxFeatures = 'exactPhrase' | 'excludeWords'
type IndexSettingsAdvancedSyntaxFeatures = AdvancedSyntaxFeatures[]
type Distinct = boolean | number
type ReplaceSynonymsInHighlight = boolean
type MinProximity = number
type ResponseFields = string[]
type MaxValuesPerFacet = number
type SortFacetValuesBy = string
type AttributeCriteriaComputedByMinProximity = boolean
type AttributeCriteriaComputedBy = 'minProximity' | 'best' | 'sum'
type Order = string[]
type Facets = { order?: Order }
type SortRemainingBy = 'count' | 'alpha' | 'hidden'
type Hide = string[]
type Value = { order?: Order; sortRemainingBy?: SortRemainingBy; hide?: Hide }
type Values = { [key: string]: Value }
type FacetOrdering = { facets?: Facets; values?: Values }
type RedirectURL = { url?: string }
type BannerImageUrl = { url?: string }
type BannerImage = { urls?: BannerImageUrl[]; title?: string }
type BannerLink = { url?: string }
type Banner = { image?: BannerImage; link?: BannerLink }
type Banners = Banner[]
type ResultCard = { enabled?: boolean }
type Widgets = { banners?: Banners; resultCard?: ResultCard }
type RenderingContent = { facetOrdering?: FacetOrdering; redirect?: RedirectURL; widgets?: Widgets }
type EnableReRanking = boolean
type ReRankingApplyFilter = ReRankingApplyFilter[] | string
type IndexSettingsAsSearchParams = {
  attributesToRetrieve?: AttributesToRetrieve
  ranking?: string[]
  relevancyStrictness?: RelevancyStrictness
  attributesToHighlight?: AttributesToHighlight
  attributesToSnippet?: AttributesToSnippet
  highlightPreTag?: HighlightPreTag
  highlightPostTag?: HighlightPostTag
  snippetEllipsisText?: SnippetEllipsisText
  restrictHighlightAndSnippetArrays?: RestrictHighlightAndSnippetArrays
  hitsPerPage?: HitsPerPage
  minWordSizefor1Typo?: MinWordSizefor1Typo
  minWordSizefor2Typos?: MinWordSizefor2Typos
  typoTolerance?: TypoTolerance
  allowTyposOnNumericTokens?: AllowTyposOnNumericTokens
  disableTypoToleranceOnAttributes?: DisableTypoToleranceOnAttributes
  ignorePlurals?: IgnorePlurals
  removeStopWords?: RemoveStopWords
  queryLanguages?: QueryLanguages
  decompoundQuery?: DecompoundQuery
  enableRules?: EnableRules
  enablePersonalization?: EnablePersonalization
  queryType?: QueryType
  removeWordsIfNoResults?: RemoveWordsIfNoResults
  mode?: Mode
  semanticSearch?: SemanticSearch
  advancedSyntax?: AdvancedSyntax
  optionalWords?: OptionalWords
  disableExactOnAttributes?: DisableExactOnAttributes
  exactOnSingleWordQuery?: ExactOnSingleWordQuery
  alternativesAsExact?: IndexSettingsAlternativesAsExact
  advancedSyntaxFeatures?: IndexSettingsAdvancedSyntaxFeatures
  distinct?: Distinct
  replaceSynonymsInHighlight?: ReplaceSynonymsInHighlight
  minProximity?: MinProximity
  responseFields?: ResponseFields
  maxValuesPerFacet?: MaxValuesPerFacet
  sortFacetValuesBy?: SortFacetValuesBy
  attributeCriteriaComputedByMinProximity?: AttributeCriteriaComputedByMinProximity
  attributeCriteriaComputedBy?: AttributeCriteriaComputedBy
  renderingContent?: RenderingContent
  enableReRanking?: EnableReRanking
  reRankingApplyFilter?: ReRankingApplyFilter | null
}
type AllowReRankingOnPersonalization = boolean
type SearchParamsAllowReRanking = {
  allowReRankingOnPersonalization?: AllowReRankingOnPersonalization
}
type DisableNeuralSearch = boolean
type SearchParamsDisableNeuralSearch = { disableNeuralSearch?: DisableNeuralSearch }
type SearchParamsObject = BaseSearchParams &
  IndexSettingsAsSearchParams &
  SearchParamsAllowReRanking &
  SearchParamsDisableNeuralSearch
type SearchParams = SearchParamsString | SearchParamsObject
type ProcessingTimeMS = number
type RedirectRuleIndexMetadata = {
  source: string
  dest: string
  reason: string
  succeed: boolean
  data: { ruleObjectID: string }
}
type UserData = any
type BaseSearchResponse = {
  abTestID?: number
  abTestVariantID?: number
  aroundLatLng?: string
  automaticRadius?: string
  exhaustive?: {
    facetsCount?: boolean
    facetValues?: boolean
    nbHits?: boolean
    rulesMatch?: boolean
    typo?: boolean
  }
  appliedRules?: { [key: string]: unknown }[]
  exhaustiveFacetsCount?: boolean
  exhaustiveNbHits?: boolean
  exhaustiveTypo?: boolean
  facets?: { [key: string]: { [key: string]: number } }
  facets_stats?: { [key: string]: { min?: number; max?: number; avg?: number; sum?: number } }
  index?: string
  indexUsed?: string
  message?: string
  nbSortedHits?: number
  parsedQuery?: string
  processingTimeMS?: ProcessingTimeMS
  processingTimingsMS?: { [key: string]: unknown }
  queryAfterRemoval?: string
  redirect?: { index?: RedirectRuleIndexMetadata[] }
  renderingContent?: RenderingContent
  serverTimeMS?: number
  serverUsed?: string
  userData?: UserData
  queryID?: string
  _automaticInsights?: boolean
}
type NbHits = number
type NbPages = number
type SearchPagination = {
  page?: Page
  nbHits?: NbHits
  nbPages?: NbPages
  hitsPerPage?: HitsPerPage
}
type ObjectID = string
type HighlightedValue = string
type MatchLevel = 'none' | 'partial' | 'full'
type HighlightResultOption = {
  value: HighlightedValue
  matchLevel: MatchLevel
  matchedWords: string[]
  fullyHighlighted?: boolean
}
type HighlightResultArray = HighlightResult[]
type HighlightResult = HighlightResultOption | HighlightResultMap | HighlightResultArray
type HighlightResultMap = { [key: string]: HighlightResult }
type SnippetResultOption = { value: HighlightedValue; matchLevel: MatchLevel }
type SnippetResultArray = SnippetResult[]
type SnippetResult = SnippetResultOption | SnippetResultMap | SnippetResultArray
type SnippetResultMap = { [key: string]: SnippetResult }
type MatchedGeoLocation = { lat?: number; lng?: number; distance?: number }
type Personalization = { filtersScore?: number; rankingScore?: number; score?: number }
type RankingInfo = {
  filters?: number
  firstMatchedWord: number
  geoDistance: number
  geoPrecision?: number
  matchedGeoLocation?: MatchedGeoLocation
  personalization?: Personalization
  nbExactWords: number
  nbTypos: number
  promoted?: boolean
  proximityDistance?: number
  userScore: number
  words?: number
  promotedByReRanking?: boolean
}
type DistinctSeqID = number
type Hit = {
  objectID: ObjectID
  _highlightResult?: HighlightResultMap
  _snippetResult?: SnippetResultMap
  _rankingInfo?: RankingInfo
  _distinctSeqID?: DistinctSeqID
}
type QueryCategorizationType = 'narrow' | 'broad' | 'ambiguous' | 'none'
type CategoryPredictionBin = 'certain' | 'very high' | 'high' | 'low' | 'very low'
type HierarchyPathEntry = { facetName?: string; facetValue?: string; depth?: number }
type CategoryPrediction = { bin?: CategoryPredictionBin; hierarchyPath?: HierarchyPathEntry[] }
type AutoFilteringFilterEntry = string | string[]
type AutoFilteringResult = {
  enabled?: boolean
  maxDepth?: number
  facetFilters?: AutoFilteringFilterEntry[]
  optionalFilters?: AutoFilteringFilterEntry[]
}
type QueryCategorization = {
  normalizedQuery?: string
  count?: number
  type?: QueryCategorizationType
  categories?: CategoryPrediction[]
  autofiltering?: AutoFilteringResult
}
type ResponseExtensions = { queryCategorization?: QueryCategorization }
type SearchHits = { hits: Hit[]; query?: Query; params?: string; extensions?: ResponseExtensions }
type SearchResponse = BaseSearchResponse & SearchPagination & SearchHits
type IndexName = string
type SearchTypeDefault = 'default'
type SearchExtensionsQueryCategorization = {
  enableCategoriesRetrieval?: boolean
  enableAutoFiltering?: boolean
}
type SearchExtensions = { queryCategorization?: SearchExtensionsQueryCategorization }
type SearchForHitsOptions = {
  indexName: IndexName
  type?: SearchTypeDefault
  extensions?: SearchExtensions
}
type SearchForHits = SearchParams & SearchForHitsOptions
type FacetQuery = string
type MaxFacetHits = number
type SearchTypeFacet = 'facet'
type SearchForFacetsOptions = {
  facet: string
  indexName: IndexName
  facetQuery?: FacetQuery
  maxFacetHits?: MaxFacetHits
  type: SearchTypeFacet
}
type SearchForFacets = SearchParams & SearchForFacetsOptions
type SearchQuery = SearchForHits | SearchForFacets
type SearchStrategy = 'none' | 'stopIfEnoughMatches'
type SearchForFacetValuesResponse = {
  facetHits: { value: string; highlighted: HighlightedValue; count: number }[]
  exhaustiveFacetsCount: boolean
  processingTimeMS?: ProcessingTimeMS
}
type SearchResponsePartial = BaseSearchResponse &
  SearchPagination & {
    hits?: Hit[]
    query?: Query
    params?: string
    extensions?: ResponseExtensions
  }
type SearchResult = SearchResponse | SearchForFacetValuesResponse | SearchResponsePartial
type Cursor = { cursor?: string }
type BrowseParamsObject = SearchParamsObject & Cursor
type BrowseParams = BrowseParamsObject | SearchParamsString
type BrowsePagination = {
  page?: Page
  nbHits?: NbHits
  nbPages?: NbPages
  hitsPerPage?: HitsPerPage
}
type BrowseResponse = BaseSearchResponse & BrowsePagination & SearchHits & Cursor
type CreatedAt = string
type TaskID = bigint
type DeletedAt = string
type UpdatedAt = string
type DeleteByParams = {
  facetFilters?: FacetFilters
  filters?: Filters
  numericFilters?: NumericFilters
  tagFilters?: TagFilters
  aroundLatLng?: AroundLatLng
  aroundRadius?: AroundRadius
  insideBoundingBox?: InsideBoundingBox
  insidePolygon?: InsidePolygon
}
type UpdatedAtResponse = { taskID: TaskID; updatedAt: UpdatedAt }
type Action =
  | 'addObject'
  | 'updateObject'
  | 'partialUpdateObject'
  | 'partialUpdateObjectNoCreate'
  | 'deleteObject'
  | 'delete'
  | 'clear'
type BatchWriteParams = { requests: { action: Action; body: { [key: string]: unknown } }[] }
type ObjectIDs = string[]
type BatchResponse = { taskID: TaskID; objectIDs: ObjectIDs }
type BaseIndexSettings = {
  attributesForFaceting?: string[]
  replicas?: string[]
  paginationLimitedTo?: bigint
  unretrievableAttributes?: string[]
  disableTypoToleranceOnWords?: string[]
  attributesToTransliterate?: string[]
  camelCaseAttributes?: string[]
  decompoundedAttributes?: { [key: string]: unknown }
  indexLanguages?: SupportedLanguage[]
  disablePrefixOnAttributes?: string[]
  allowCompressionOfIntegerArray?: boolean
  numericAttributesForFiltering?: string[]
  separatorsToIndex?: string
  searchableAttributes?: string[]
  userData?: UserData
  customNormalization?: { [key: string]: { [key: string]: string } }
  attributeForDistinct?: string
  maxFacetHits?: MaxFacetHits
  keepDiacriticsOnCharacters?: string
  customRanking?: string[]
}
type IndexSettings = BaseIndexSettings & IndexSettingsAsSearchParams
type WithPrimary = { primary?: string }
type SettingsResponse = IndexSettings & WithPrimary
type SynonymType =
  | 'synonym'
  | 'onewaysynonym'
  | 'altcorrection1'
  | 'altcorrection2'
  | 'placeholder'
  | 'oneWaySynonym'
  | 'altCorrection1'
  | 'altCorrection2'
type SynonymHit = {
  objectID: string
  type: SynonymType
  synonyms?: string[]
  input?: string
  word?: string
  corrections?: string[]
  placeholder?: string
  replacements?: string[]
}
type Id = string
type SynonymHits = SynonymHit[]
type SearchSynonymsResponse = { hits: SynonymHits; nbHits: NbHits }
type KeyString = string
type CreatedAtTimestamp = bigint
type BaseGetApiKeyResponse = { value: KeyString; createdAt: CreatedAtTimestamp }
type Acl =
  | 'addObject'
  | 'analytics'
  | 'browse'
  | 'deleteObject'
  | 'deleteIndex'
  | 'editSettings'
  | 'inference'
  | 'listIndexes'
  | 'logs'
  | 'personalization'
  | 'recommendation'
  | 'search'
  | 'seeUnretrievableAttributes'
  | 'settings'
  | 'usage'
  | 'nluWriteProject'
  | 'nluReadProject'
  | 'nluWriteEntity'
  | 'nluReadEntity'
  | 'nluWriteIntent'
  | 'nluReadIntent'
  | 'nluPrediction'
  | 'nluReadAnswers'
type ApiKey = {
  acl: Acl[]
  description?: string
  indexes?: string[]
  maxHitsPerQuery?: number
  maxQueriesPerIPPerHour?: number
  queryParameters?: string
  referers?: string[]
  validity?: number
}
type GetApiKeyResponse = BaseGetApiKeyResponse & ApiKey
type AddApiKeyResponse = { key: KeyString; createdAt: CreatedAt }
type RuleID = string
type Anchoring = 'is' | 'startsWith' | 'endsWith' | 'contains'
type Context = string
type Condition = {
  pattern?: string
  anchoring?: Anchoring
  alternatives?: boolean
  context?: Context
  filters?: string
}
type EditType = 'remove' | 'replace'
type Edit = { type?: EditType; delete?: string; insert?: string }
type ConsequenceQueryObject = { remove?: string[]; edits?: Edit[] }
type ConsequenceQuery = ConsequenceQueryObject | string
type AutomaticFacetFilter = { facet: string; score?: number; disjunctive?: boolean }
type AutomaticFacetFilters = AutomaticFacetFilter[] | string[]
type Params = {
  query?: ConsequenceQuery
  automaticFacetFilters?: AutomaticFacetFilters
  automaticOptionalFacetFilters?: AutomaticFacetFilters
  renderingContent?: RenderingContent
}
type ConsequenceParams = BaseSearchParamsWithoutQuery &
  IndexSettingsAsSearchParams &
  Params &
  SearchParamsAllowReRanking &
  SearchParamsDisableNeuralSearch
type PromotePosition = number
type PromoteObjectIDs = { objectIDs: ObjectID[]; position: PromotePosition }
type PromoteObjectID = { objectID: ObjectID; position: PromotePosition }
type Promote = PromoteObjectIDs | PromoteObjectID
type Consequence = {
  params?: ConsequenceParams
  promote?: Promote[]
  filterPromotes?: boolean
  hide?: { objectID: ObjectID }[]
  redirect?: { indexName: string }
  userData?: { [key: string]: unknown }
}
type TimeRange = { from?: bigint; until?: bigint }
type Rule = {
  objectID: RuleID
  conditions?: Condition[]
  consequence: Consequence
  description?: string
  enabled?: boolean
  validity?: TimeRange[]
  tags?: string[]
  scope?: string
  condition?: Condition
}
type ParametersQuery = string
type ParametersPage = number
type ParametersHitsPerPage = number
type DictionaryType = 'plurals' | 'stopwords' | 'compounds'
type DictionaryAction = 'addEntry' | 'deleteEntry'
type DictionaryEntryState = 'enabled' | 'disabled'
type DictionaryEntryType = 'custom' | 'standard'
type DictionaryEntry = {
  objectID: string
  language?: SupportedLanguage
  word?: string
  words?: string[]
  decomposition?: string[]
  state?: DictionaryEntryState
  type?: DictionaryEntryType
}
type SearchDictionaryEntriesResponse = {
  hits: DictionaryEntry[]
  page: ParametersPage
  nbHits: NbHits
  nbPages: NbPages
}
type StandardEntry = { [key: string]: boolean } | null
type StandardEntries = {
  plurals?: StandardEntry
  stopwords?: StandardEntry
  compounds?: StandardEntry
}
type DictionaryLanguage = { nbCustomEntries?: number } | null
type Languages = {
  plurals: DictionaryLanguage
  stopwords: DictionaryLanguage
  compounds: DictionaryLanguage
}
type UserID = string
type ClusterName = string
type UserId = { userID: UserID; clusterName: string; nbRecords: number; dataSize: number }
type NbRecords = number
type DataSize = number
type Source = { source: string; description?: string }
type Sources = Source[]
type LogType = 'all' | 'query' | 'build' | 'error'
type TaskStatus = 'published' | 'notPublished'
type GetTaskResponse = { status: TaskStatus; pendingTask?: boolean }
type OperationType = 'move' | 'copy'
type ScopeType = 'settings' | 'synonyms' | 'rules'
type FetchedIndexAbTestTarget = { indexName: string }
type FetchedIndexAbTestVariant = {
  indexName?: string
  percentage: number
  customSearchParameters?: string
  payload?: { [key: string]: unknown }
}
type FetchedIndexAbTest = {
  id: number
  version?: number
  type?: string
  target?: FetchedIndexAbTestTarget
  variants: FetchedIndexAbTestVariant[]
}
type FetchedIndex = {
  name: string
  createdAt: string
  updatedAt: UpdatedAt
  entries: number
  dataSize: bigint
  fileSize: bigint
  lastBuildTimeS: number
  numberOfPendingTasks: number
  pendingTask: boolean
  primary?: string
  replicas?: string[]
  virtual?: boolean
  abTest?: FetchedIndexAbTest
  sourceABTest?: string
}
type ListIndicesResponse = { items: FetchedIndex[]; nbPages?: number }
type ApiKeyOperation = 'add' | 'delete' | 'update'
type SecuredApiKeyRestrictions = {
  searchParams?: SearchParamsObject
  filters?: string
  validUntil?: bigint
  restrictIndices?: string[]
  restrictSources?: string
  userToken?: string
}
type ReplaceAllObjectsResponse = {
  copyOperationResponse: UpdatedAtResponse
  batchResponses: BatchResponse[]
  moveOperationResponse: UpdatedAtResponse
}
type RunID = string
type EventID = string
type EventStatus = 'created' | 'started' | 'retried' | 'failed' | 'succeeded' | 'critical' | null
type EventType = 'fetch' | 'record' | 'log' | 'transform'
type PublishedAt = string
type Event = {
  eventID: EventID
  runID: RunID
  status: EventStatus
  type: EventType
  batchSize: number
  data?: { [key: string]: unknown } | null
  publishedAt: PublishedAt
}
type CreatedAt2 = string
type WatchResponse = {
  runID: RunID
  eventID?: EventID
  data?: { [key: string]: unknown }[]
  events?: Event[]
  message?: string
  createdAt?: CreatedAt2
}
type ReplaceAllObjectsWithTransformationResponse = {
  copyOperationResponse: UpdatedAtResponse
  watchResponses: WatchResponse[]
  moveOperationResponse: UpdatedAtResponse
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/:path': {
      $get:
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { path: string } } & {
              query: { parameters?: { [key: string]: unknown } }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/query': {
      $post:
        | {
            input: { param: { indexName: string } } & { json: SearchParams }
            output: SearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & { json: SearchParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & { json: SearchParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & { json: SearchParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & { json: SearchParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/*/queries': {
      $post:
        | {
            input: { json: { requests: SearchQuery[]; strategy?: SearchStrategy } }
            output: { results: SearchResult[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { requests: SearchQuery[]; strategy?: SearchStrategy } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { requests: SearchQuery[]; strategy?: SearchStrategy } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { json: { requests: SearchQuery[]; strategy?: SearchStrategy } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { requests: SearchQuery[]; strategy?: SearchStrategy } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/facets/:facetName/query': {
      $post:
        | {
            input: { param: { indexName: string; facetName: string } } & {
              json: {
                params?: ParamsAsString
                facetQuery?: FacetQuery
                maxFacetHits?: MaxFacetHits
              }
            }
            output: SearchForFacetValuesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; facetName: string } } & {
              json: {
                params?: ParamsAsString
                facetQuery?: FacetQuery
                maxFacetHits?: MaxFacetHits
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; facetName: string } } & {
              json: {
                params?: ParamsAsString
                facetQuery?: FacetQuery
                maxFacetHits?: MaxFacetHits
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; facetName: string } } & {
              json: {
                params?: ParamsAsString
                facetQuery?: FacetQuery
                maxFacetHits?: MaxFacetHits
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; facetName: string } } & {
              json: {
                params?: ParamsAsString
                facetQuery?: FacetQuery
                maxFacetHits?: MaxFacetHits
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/browse': {
      $post:
        | {
            input: { param: { indexName: string } } & { json: BrowseParams }
            output: BrowseResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & { json: BrowseParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & { json: BrowseParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & { json: BrowseParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & { json: BrowseParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName': {
      $post:
        | {
            input: { param: { indexName: string } } & { json: { [key: string]: unknown } }
            output: { createdAt: CreatedAt; taskID: TaskID; objectID?: ObjectID }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { indexName: string } } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { indexName: string } }
            output: { taskID: TaskID; deletedAt: DeletedAt }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/:objectID': {
      $get:
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              query: { attributesToRetrieve?: unknown }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              query: { attributesToRetrieve?: unknown }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              query: { attributesToRetrieve?: unknown }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              query: { attributesToRetrieve?: unknown }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              query: { attributesToRetrieve?: unknown }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              json: { [key: string]: unknown }
            }
            output: { taskID?: TaskID; updatedAt?: UpdatedAt; objectID?: ObjectID }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              json: { [key: string]: unknown }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { indexName: string; objectID: ObjectID } }
            output: { taskID: TaskID; deletedAt: DeletedAt }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/deleteByQuery': {
      $post:
        | {
            input: { param: { indexName: string } } & { json: DeleteByParams }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & { json: DeleteByParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & { json: DeleteByParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & { json: DeleteByParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & { json: DeleteByParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/clear': {
      $post:
        | {
            input: { param: { indexName: string } }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/:objectID/partial': {
      $post:
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              query: { createIfNotExists?: string }
            } & { json: { [key: string]: unknown } }
            output: { taskID?: TaskID; updatedAt?: UpdatedAt; objectID?: ObjectID }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              query: { createIfNotExists?: string }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              query: { createIfNotExists?: string }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              query: { createIfNotExists?: string }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; objectID: ObjectID } } & {
              query: { createIfNotExists?: string }
            } & { json: { [key: string]: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/batch': {
      $post:
        | {
            input: { param: { indexName: string } } & { json: BatchWriteParams }
            output: BatchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & { json: BatchWriteParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & { json: BatchWriteParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & { json: BatchWriteParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & { json: BatchWriteParams }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/*/batch': {
      $post:
        | {
            input: {
              json: {
                requests: {
                  action: Action
                  body?: { [key: string]: unknown }
                  indexName: IndexName
                }[]
              }
            }
            output: { taskID: { [key: string]: TaskID }; objectIDs: ObjectIDs }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                requests: {
                  action: Action
                  body?: { [key: string]: unknown }
                  indexName: IndexName
                }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                requests: {
                  action: Action
                  body?: { [key: string]: unknown }
                  indexName: IndexName
                }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              json: {
                requests: {
                  action: Action
                  body?: { [key: string]: unknown }
                  indexName: IndexName
                }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                requests: {
                  action: Action
                  body?: { [key: string]: unknown }
                  indexName: IndexName
                }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/*/objects': {
      $post:
        | {
            input: {
              json: {
                requests: { attributesToRetrieve?: string[]; objectID: string; indexName: string }[]
              }
            }
            output: { message?: string; results: ({ [key: string]: unknown } | null)[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                requests: { attributesToRetrieve?: string[]; objectID: string; indexName: string }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                requests: { attributesToRetrieve?: string[]; objectID: string; indexName: string }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              json: {
                requests: { attributesToRetrieve?: string[]; objectID: string; indexName: string }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                requests: { attributesToRetrieve?: string[]; objectID: string; indexName: string }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/settings': {
      $get:
        | {
            input: { param: { indexName: string } } & { query: { getVersion?: unknown } }
            output: SettingsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & { query: { getVersion?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & { query: { getVersion?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & { query: { getVersion?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & { query: { getVersion?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } } & {
              json: IndexSettings
            }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } } & {
              json: IndexSettings
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } } & {
              json: IndexSettings
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } } & {
              json: IndexSettings
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } } & {
              json: IndexSettings
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/synonyms/:objectID': {
      $get:
        | {
            input: { param: { indexName: string; objectID: string } }
            output: SynonymHit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; objectID: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; objectID: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; objectID: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; objectID: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { indexName: string; objectID: string } } & {
              query: { forwardToReplicas?: string }
            } & { json: SynonymHit }
            output: { taskID: TaskID; updatedAt: UpdatedAt; id: Id }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; objectID: string } } & {
              query: { forwardToReplicas?: string }
            } & { json: SynonymHit }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; objectID: string } } & {
              query: { forwardToReplicas?: string }
            } & { json: SynonymHit }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; objectID: string } } & {
              query: { forwardToReplicas?: string }
            } & { json: SynonymHit }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; objectID: string } } & {
              query: { forwardToReplicas?: string }
            } & { json: SynonymHit }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { indexName: string; objectID: string } } & {
              query: { forwardToReplicas?: string }
            }
            output: { taskID: TaskID; deletedAt: DeletedAt }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; objectID: string } } & {
              query: { forwardToReplicas?: string }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; objectID: string } } & {
              query: { forwardToReplicas?: string }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; objectID: string } } & {
              query: { forwardToReplicas?: string }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; objectID: string } } & {
              query: { forwardToReplicas?: string }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/synonyms/batch': {
      $post:
        | {
            input: { param: { indexName: string } } & {
              query: { forwardToReplicas?: string; replaceExistingSynonyms?: string }
            } & { json: SynonymHits }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & {
              query: { forwardToReplicas?: string; replaceExistingSynonyms?: string }
            } & { json: SynonymHits }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & {
              query: { forwardToReplicas?: string; replaceExistingSynonyms?: string }
            } & { json: SynonymHits }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & {
              query: { forwardToReplicas?: string; replaceExistingSynonyms?: string }
            } & { json: SynonymHits }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & {
              query: { forwardToReplicas?: string; replaceExistingSynonyms?: string }
            } & { json: SynonymHits }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/synonyms/clear': {
      $post:
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/synonyms/search': {
      $post:
        | {
            input: { param: { indexName: string } } & {
              json: { query?: Query; type?: SynonymType; page?: Page; hitsPerPage?: HitsPerPage }
            }
            output: SearchSynonymsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & {
              json: { query?: Query; type?: SynonymType; page?: Page; hitsPerPage?: HitsPerPage }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & {
              json: { query?: Query; type?: SynonymType; page?: Page; hitsPerPage?: HitsPerPage }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & {
              json: { query?: Query; type?: SynonymType; page?: Page; hitsPerPage?: HitsPerPage }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & {
              json: { query?: Query; type?: SynonymType; page?: Page; hitsPerPage?: HitsPerPage }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/keys': {
      $get:
        | { input: {}; output: { keys: GetApiKeyResponse[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 402 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 404 }
      $post:
        | { input: { json: ApiKey }; output: AddApiKeyResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: ApiKey }; output: ErrorBase; outputFormat: 'json'; status: 400 }
        | { input: { json: ApiKey }; output: ErrorBase; outputFormat: 'json'; status: 402 }
        | { input: { json: ApiKey }; output: ErrorBase; outputFormat: 'json'; status: 403 }
        | { input: { json: ApiKey }; output: ErrorBase; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/1/keys/:key': {
      $get:
        | {
            input: { param: { key: string } }
            output: GetApiKeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { key: string } } & { json: ApiKey }
            output: { key: KeyString; updatedAt: UpdatedAt }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key: string } } & { json: ApiKey }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key: string } } & { json: ApiKey }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { key: string } } & { json: ApiKey }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string } } & { json: ApiKey }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { key: string } }
            output: { deletedAt: DeletedAt }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/keys/:key/restore': {
      $post:
        | {
            input: { param: { key: string } }
            output: AddApiKeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/rules/:objectID': {
      $get:
        | {
            input: { param: { indexName: string; objectID: RuleID } }
            output: Rule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { indexName: string; objectID: RuleID } } & {
              query: { forwardToReplicas?: string }
            } & { json: Rule }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } } & {
              query: { forwardToReplicas?: string }
            } & { json: Rule }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } } & {
              query: { forwardToReplicas?: string }
            } & { json: Rule }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } } & {
              query: { forwardToReplicas?: string }
            } & { json: Rule }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } } & {
              query: { forwardToReplicas?: string }
            } & { json: Rule }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { indexName: string; objectID: RuleID } } & {
              query: { forwardToReplicas?: string }
            }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } } & {
              query: { forwardToReplicas?: string }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } } & {
              query: { forwardToReplicas?: string }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } } & {
              query: { forwardToReplicas?: string }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; objectID: RuleID } } & {
              query: { forwardToReplicas?: string }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/rules/batch': {
      $post:
        | {
            input: { param: { indexName: string } } & {
              query: { forwardToReplicas?: string; clearExistingRules?: string }
            } & { json: Rule[] }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & {
              query: { forwardToReplicas?: string; clearExistingRules?: string }
            } & { json: Rule[] }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & {
              query: { forwardToReplicas?: string; clearExistingRules?: string }
            } & { json: Rule[] }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & {
              query: { forwardToReplicas?: string; clearExistingRules?: string }
            } & { json: Rule[] }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & {
              query: { forwardToReplicas?: string; clearExistingRules?: string }
            } & { json: Rule[] }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/rules/clear': {
      $post:
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & { query: { forwardToReplicas?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/rules/search': {
      $post:
        | {
            input: { param: { indexName: string } } & {
              json: {
                query?: ParametersQuery
                anchoring?: Anchoring
                context?: string
                page?: ParametersPage
                hitsPerPage?: ParametersHitsPerPage
                enabled?: (boolean | null) | null
              }
            }
            output: { hits: Rule[]; nbHits: number; page: number; nbPages: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & {
              json: {
                query?: ParametersQuery
                anchoring?: Anchoring
                context?: string
                page?: ParametersPage
                hitsPerPage?: ParametersHitsPerPage
                enabled?: (boolean | null) | null
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & {
              json: {
                query?: ParametersQuery
                anchoring?: Anchoring
                context?: string
                page?: ParametersPage
                hitsPerPage?: ParametersHitsPerPage
                enabled?: (boolean | null) | null
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & {
              json: {
                query?: ParametersQuery
                anchoring?: Anchoring
                context?: string
                page?: ParametersPage
                hitsPerPage?: ParametersHitsPerPage
                enabled?: (boolean | null) | null
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & {
              json: {
                query?: ParametersQuery
                anchoring?: Anchoring
                context?: string
                page?: ParametersPage
                hitsPerPage?: ParametersHitsPerPage
                enabled?: (boolean | null) | null
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/dictionaries/:dictionaryName/batch': {
      $post:
        | {
            input: { param: { dictionaryName: DictionaryType } } & {
              json: {
                clearExistingDictionaryEntries?: boolean
                requests: { action: DictionaryAction; body: DictionaryEntry }[]
              }
            }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dictionaryName: DictionaryType } } & {
              json: {
                clearExistingDictionaryEntries?: boolean
                requests: { action: DictionaryAction; body: DictionaryEntry }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dictionaryName: DictionaryType } } & {
              json: {
                clearExistingDictionaryEntries?: boolean
                requests: { action: DictionaryAction; body: DictionaryEntry }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { dictionaryName: DictionaryType } } & {
              json: {
                clearExistingDictionaryEntries?: boolean
                requests: { action: DictionaryAction; body: DictionaryEntry }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dictionaryName: DictionaryType } } & {
              json: {
                clearExistingDictionaryEntries?: boolean
                requests: { action: DictionaryAction; body: DictionaryEntry }[]
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/dictionaries/:dictionaryName/search': {
      $post:
        | {
            input: { param: { dictionaryName: DictionaryType } } & {
              json: {
                query: Query
                page?: Page
                hitsPerPage?: HitsPerPage
                language?: SupportedLanguage
              }
            }
            output: SearchDictionaryEntriesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dictionaryName: DictionaryType } } & {
              json: {
                query: Query
                page?: Page
                hitsPerPage?: HitsPerPage
                language?: SupportedLanguage
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dictionaryName: DictionaryType } } & {
              json: {
                query: Query
                page?: Page
                hitsPerPage?: HitsPerPage
                language?: SupportedLanguage
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { dictionaryName: DictionaryType } } & {
              json: {
                query: Query
                page?: Page
                hitsPerPage?: HitsPerPage
                language?: SupportedLanguage
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dictionaryName: DictionaryType } } & {
              json: {
                query: Query
                page?: Page
                hitsPerPage?: HitsPerPage
                language?: SupportedLanguage
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/dictionaries/*/settings': {
      $get:
        | {
            input: {}
            output: { disableStandardEntries: StandardEntries }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 402 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 404 }
      $put:
        | {
            input: { json: { disableStandardEntries: StandardEntries } }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { disableStandardEntries: StandardEntries } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { disableStandardEntries: StandardEntries } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { json: { disableStandardEntries: StandardEntries } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { disableStandardEntries: StandardEntries } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/dictionaries/*/languages': {
      $get:
        | { input: {}; output: { [key: string]: Languages }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 402 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/1/clusters/mapping': {
      $post:
        | {
            input: { header: { 'X-Algolia-User-ID': UserID } } & { json: { cluster: ClusterName } }
            output: { createdAt: CreatedAt }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Algolia-User-ID': UserID } } & { json: { cluster: ClusterName } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Algolia-User-ID': UserID } } & { json: { cluster: ClusterName } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { header: { 'X-Algolia-User-ID': UserID } } & { json: { cluster: ClusterName } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Algolia-User-ID': UserID } } & { json: { cluster: ClusterName } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { query: { page?: unknown; hitsPerPage?: unknown } }
            output: { userIDs: UserId[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; hitsPerPage?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { page?: unknown; hitsPerPage?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { query: { page?: unknown; hitsPerPage?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { page?: unknown; hitsPerPage?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/clusters/mapping/batch': {
      $post:
        | {
            input: { header: { 'X-Algolia-User-ID': UserID } } & {
              json: { cluster: ClusterName; users: string[] }
            }
            output: { createdAt: CreatedAt }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Algolia-User-ID': UserID } } & {
              json: { cluster: ClusterName; users: string[] }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Algolia-User-ID': UserID } } & {
              json: { cluster: ClusterName; users: string[] }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { header: { 'X-Algolia-User-ID': UserID } } & {
              json: { cluster: ClusterName; users: string[] }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Algolia-User-ID': UserID } } & {
              json: { cluster: ClusterName; users: string[] }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/clusters/mapping/top': {
      $get:
        | {
            input: {}
            output: { topUsers: { [key: string]: UserId[] }[] }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 402 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/1/clusters/mapping/:userID': {
      $get:
        | {
            input: { param: { userID: UserID } }
            output: UserId
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userID: UserID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userID: UserID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userID: UserID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userID: UserID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { userID: UserID } }
            output: { deletedAt: DeletedAt }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userID: UserID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userID: UserID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userID: UserID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userID: UserID } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/clusters': {
      $get:
        | { input: {}; output: { topUsers: ClusterName[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 402 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/1/clusters/mapping/search': {
      $post:
        | {
            input: {
              json: {
                query: string
                clusterName?: ClusterName
                page?: Page
                hitsPerPage?: HitsPerPage
              }
            }
            output: {
              hits: {
                userID: UserID
                clusterName: ClusterName
                nbRecords: NbRecords
                dataSize: DataSize
                objectID: string
                _highlightResult: { userID: HighlightResult; clusterName: HighlightResult }
              }[]
              nbHits: NbHits
              page: Page
              hitsPerPage: ParametersHitsPerPage
              updatedAt: UpdatedAt
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                query: string
                clusterName?: ClusterName
                page?: Page
                hitsPerPage?: HitsPerPage
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                query: string
                clusterName?: ClusterName
                page?: Page
                hitsPerPage?: HitsPerPage
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              json: {
                query: string
                clusterName?: ClusterName
                page?: Page
                hitsPerPage?: HitsPerPage
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                query: string
                clusterName?: ClusterName
                page?: Page
                hitsPerPage?: HitsPerPage
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/clusters/mapping/pending': {
      $get:
        | {
            input: { query: { getClusters?: string } }
            output: { pending: boolean; clusters?: { [key: string]: string[] } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { getClusters?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { getClusters?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { query: { getClusters?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { getClusters?: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/security/sources': {
      $get:
        | { input: {}; output: Sources; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 402 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorBase; outputFormat: 'json'; status: 404 }
      $put:
        | {
            input: { json: Sources }
            output: { updatedAt: UpdatedAt }
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: Sources }; output: ErrorBase; outputFormat: 'json'; status: 400 }
        | { input: { json: Sources }; output: ErrorBase; outputFormat: 'json'; status: 402 }
        | { input: { json: Sources }; output: ErrorBase; outputFormat: 'json'; status: 403 }
        | { input: { json: Sources }; output: ErrorBase; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/1/security/sources/append': {
      $post:
        | {
            input: { json: Source }
            output: { createdAt: CreatedAt }
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: Source }; output: ErrorBase; outputFormat: 'json'; status: 400 }
        | { input: { json: Source }; output: ErrorBase; outputFormat: 'json'; status: 402 }
        | { input: { json: Source }; output: ErrorBase; outputFormat: 'json'; status: 403 }
        | { input: { json: Source }; output: ErrorBase; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/1/security/sources/:source': {
      $delete:
        | {
            input: { param: { source: string } }
            output: { deletedAt: DeletedAt }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { source: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { source: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { source: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { source: string } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/logs': {
      $get:
        | {
            input: {
              query: { offset?: unknown; length?: unknown; indexName?: unknown; type?: LogType }
            }
            output: {
              logs: {
                cid?: string
                timestamp: string
                method: string
                answer_code: string
                query_body: string
                answer: string
                url: string
                ip: string
                query_headers: string
                sha1: string
                nb_api_calls?: string
                processing_time_ms: string
                index?: string
                query_params?: string
                query_nb_hits?: string
                inner_queries?: { index_name?: string; user_token?: string; query_id?: string }[]
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { offset?: unknown; length?: unknown; indexName?: unknown; type?: LogType }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { offset?: unknown; length?: unknown; indexName?: unknown; type?: LogType }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              query: { offset?: unknown; length?: unknown; indexName?: unknown; type?: LogType }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { offset?: unknown; length?: unknown; indexName?: unknown; type?: LogType }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/task/:taskID': {
      $get:
        | {
            input: { param: { taskID: unknown } }
            output: GetTaskResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { taskID: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { taskID: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { taskID: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/1/indexes/:indexName/task/:taskID': {
      $get:
        | {
            input: { param: { indexName: string; taskID: unknown } }
            output: GetTaskResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string; taskID: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string; taskID: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string; taskID: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string; taskID: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes/:indexName/operation': {
      $post:
        | {
            input: { param: { indexName: string } } & {
              json: { operation: OperationType; destination: IndexName; scope?: ScopeType[] }
            }
            output: UpdatedAtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { indexName: string } } & {
              json: { operation: OperationType; destination: IndexName; scope?: ScopeType[] }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { indexName: string } } & {
              json: { operation: OperationType; destination: IndexName; scope?: ScopeType[] }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { indexName: string } } & {
              json: { operation: OperationType; destination: IndexName; scope?: ScopeType[] }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { indexName: string } } & {
              json: { operation: OperationType; destination: IndexName; scope?: ScopeType[] }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/1/indexes': {
      $get:
        | {
            input: { query: { page?: unknown; hitsPerPage?: unknown } }
            output: ListIndicesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; hitsPerPage?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { page?: unknown; hitsPerPage?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { query: { page?: unknown; hitsPerPage?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { page?: unknown; hitsPerPage?: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/waitForApiKey': {
      $get:
        | {
            input: { query: { key: string; operation: ApiKeyOperation; apiKey?: ApiKey } }
            output: GetApiKeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { key: string; operation: ApiKeyOperation; apiKey?: ApiKey } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/waitForTask': {
      $get:
        | {
            input: { query: { indexName: string; taskID: unknown } }
            output: GetTaskResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { indexName: string; taskID: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/waitForAppTask': {
      $get:
        | {
            input: { query: { taskID: unknown } }
            output: GetTaskResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { taskID: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/browseObjects': {
      $get:
        | {
            input: { query: { indexName: string; browseParams: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { query: { indexName: string; browseParams: unknown } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/generateSecuredApiKey': {
      $get:
        | {
            input: { query: { parentApiKey: string; restrictions: SecuredApiKeyRestrictions } }
            output: string
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { parentApiKey: string; restrictions: SecuredApiKeyRestrictions } }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/accountCopyIndex': {
      $get:
        | {
            input: {
              query: {
                sourceIndexName: string
                destinationAppID: string
                destinationApiKey: string
                destinationIndexName: string
                batchSize?: unknown
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                sourceIndexName: string
                destinationAppID: string
                destinationApiKey: string
                destinationIndexName: string
                batchSize?: unknown
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                sourceIndexName: string
                destinationAppID: string
                destinationApiKey: string
                destinationIndexName: string
                batchSize?: unknown
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/replaceAllObjects': {
      $get:
        | {
            input: {
              query: { indexName: string; objects: unknown; batchSize?: unknown; scopes?: unknown }
            }
            output: ReplaceAllObjectsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { indexName: string; objects: unknown; batchSize?: unknown; scopes?: unknown }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/replaceAllObjectsWithTransformation': {
      $get:
        | {
            input: {
              query: { indexName: string; objects: unknown; batchSize?: unknown; scopes?: unknown }
            }
            output: ReplaceAllObjectsWithTransformationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { indexName: string; objects: unknown; batchSize?: unknown; scopes?: unknown }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/chunkedBatch': {
      $get:
        | {
            input: {
              query: {
                indexName: string
                objects: unknown
                action?: Action
                waitForTasks?: string
                batchSize?: unknown
              }
            }
            output: BatchResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                indexName: string
                objects: unknown
                action?: Action
                waitForTasks?: string
                batchSize?: unknown
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/saveObjects': {
      $get:
        | {
            input: {
              query: {
                indexName: string
                objects: unknown
                waitForTasks?: string
                batchSize?: unknown
                requestOptions?: { [key: string]: unknown }
              }
            }
            output: BatchResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                indexName: string
                objects: unknown
                waitForTasks?: string
                batchSize?: unknown
                requestOptions?: { [key: string]: unknown }
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/saveObjectsWithTransformation': {
      $get:
        | {
            input: {
              query: {
                indexName: string
                objects: unknown
                waitForTasks?: string
                batchSize?: unknown
                requestOptions?: { [key: string]: unknown }
              }
            }
            output: WatchResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                indexName: string
                objects: unknown
                waitForTasks?: string
                batchSize?: unknown
                requestOptions?: { [key: string]: unknown }
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/deleteObjects': {
      $post:
        | {
            input: {
              query: {
                indexName: string
                objectIDs: unknown
                waitForTasks?: string
                batchSize?: unknown
                requestOptions?: { [key: string]: unknown }
              }
            }
            output: BatchResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                indexName: string
                objectIDs: unknown
                waitForTasks?: string
                batchSize?: unknown
                requestOptions?: { [key: string]: unknown }
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/partialUpdateObjects': {
      $post:
        | {
            input: {
              query: {
                indexName: string
                objects: unknown
                createIfNotExists?: string
                waitForTasks?: string
                batchSize?: unknown
                requestOptions?: { [key: string]: unknown }
              }
            }
            output: BatchResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                indexName: string
                objects: unknown
                createIfNotExists?: string
                waitForTasks?: string
                batchSize?: unknown
                requestOptions?: { [key: string]: unknown }
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/partialUpdateObjectsWithTransformation': {
      $post:
        | {
            input: {
              query: {
                indexName: string
                objects: unknown
                createIfNotExists?: string
                waitForTasks?: string
                batchSize?: unknown
                requestOptions?: { [key: string]: unknown }
              }
            }
            output: WatchResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                indexName: string
                objects: unknown
                createIfNotExists?: string
                waitForTasks?: string
                batchSize?: unknown
                requestOptions?: { [key: string]: unknown }
              }
            }
            output: ErrorBase
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/indexExists': {
      $get: {
        input: { query: { indexName: string } }
        output: boolean
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/setClientApiKey': {
      $get: { input: { query: { apiKey: string } }; output: {}; outputFormat: string; status: 204 }
    }
  },
  '/'
>
export default routes
