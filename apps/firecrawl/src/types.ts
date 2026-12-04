type MonitorSchedule = { cron?: string; text?: string; timezone?: string }
type MonitorWebhook = {
  url: string
  headers?: { [key: string]: string }
  metadata?: { [key: string]: unknown }
  events?: ('monitor.page' | 'monitor.check.completed')[]
}
type MonitorNotification = {
  email?: { enabled?: boolean; recipients?: string[]; includeDiffs?: boolean }
}
type Formats = (
  | { type: 'markdown' }
  | { type: 'summary' }
  | { type: 'html' }
  | { type: 'rawHtml' }
  | { type: 'rawBase64' }
  | { type: 'links' }
  | { type: 'images' }
  | { type: 'attributes'; selectors: { selector: string; attribute: string }[] }
  | {
      type: 'screenshot'
      fullPage?: boolean
      quality?: number
      viewport?: { width: number; height: number }
    }
  | {
      type: 'json'
      schema?: { [key: string]: unknown }
      prompt?: string
      checkPromptInjection?: boolean
    }
  | {
      type: 'changeTracking'
      modes?: ('git-diff' | 'json')[]
      schema?: { [key: string]: unknown }
      prompt?: string
      tag?: string | null
    }
  | { type: 'branding' }
  | { type: 'product' }
  | { type: 'menu' }
  | { type: 'audio' }
  | { type: 'video' }
  | { type: 'question'; question: string }
  | { type: 'highlights'; query: string }
)[]
type RedactPIIEntity = 'PERSON' | 'EMAIL' | 'PHONE' | 'LOCATION' | 'FINANCIAL' | 'SECRET'
type RedactPIIOptions = {
  mode?: 'accurate' | 'aggressive' | 'fast'
  entities?: RedactPIIEntity[]
  replaceStyle?: 'tag' | 'mask' | 'remove'
}
type ThreatProtectionOverride = {
  mode?: 'off' | 'normal'
  riskScoreThreshold?: number
  blacklist?: string[]
  whitelist?: string[]
  blockedTlds?: string[]
  failurePolicy?: 'open' | 'closed'
}
type AuditMetadata = { username: string }
type ScrapeOptions = {
  formats?: Formats
  onlyMainContent?: boolean
  onlyCleanContent?: boolean
  includeTags?: string[]
  excludeTags?: string[]
  maxAge?: number
  minAge?: number
  headers?: { [key: string]: unknown }
  waitFor?: number
  mobile?: boolean
  skipTlsVerification?: boolean
  timeout?: number
  parsers?: (
    | 'pdf'
    | 'image'
    | {
        type: 'pdf'
        mode?: 'fast' | 'auto' | 'ocr'
        maxPages?: number
        pages?: boolean
        blocks?: boolean
        pageMarkers?: boolean
      }
    | { type: 'image' }
  )[]
  actions?: (
    | ({ type: 'wait'; milliseconds: number } | { type: 'wait'; selector: string })
    | {
        type: 'screenshot'
        fullPage?: boolean
        quality?: number
        viewport?: { width: number; height: number }
      }
    | { type: 'click'; selector: string; all?: boolean }
    | { type: 'write'; text: string }
    | { type: 'press'; key: string }
    | { type: 'scroll'; direction?: 'up' | 'down'; selector?: string }
    | { type: 'scrape' }
    | { type: 'executeJavascript'; script: string }
    | {
        type: 'pdf'
        format?:
          | 'A0'
          | 'A1'
          | 'A2'
          | 'A3'
          | 'A4'
          | 'A5'
          | 'A6'
          | 'Letter'
          | 'Legal'
          | 'Tabloid'
          | 'Ledger'
        landscape?: boolean
        scale?: number
      }
  )[]
  location?: { country?: string; languages?: string[] }
  removeBase64Images?: boolean
  blockAds?: boolean
  proxy?: 'basic' | 'enhanced' | 'auto'
  storeInCache?: boolean
  lockdown?: boolean
  checkPromptInjection?: boolean
  redactPII?: boolean | RedactPIIOptions
  profile?: { name: string; saveChanges?: boolean }
  threatProtection?: ThreatProtectionOverride
  auditMetadata?: AuditMetadata
}
type MonitorTarget =
  | { id?: string; type: 'scrape'; urls: string[]; scrapeOptions?: ScrapeOptions }
  | {
      id?: string
      type: 'crawl'
      url: string
      crawlOptions?: { [key: string]: unknown }
      scrapeOptions?: ScrapeOptions
    }
  | {
      id?: string
      type: 'search'
      queries: string[]
      searchWindow?: '5m' | '15m' | '1h' | '6h' | '24h' | '7d'
      maxResults?: number
      includeDomains?: string[]
      excludeDomains?: string[]
    }
type MonitorCreateRequest = {
  name: string
  schedule: MonitorSchedule
  webhook?: MonitorWebhook
  notification?: MonitorNotification
  targets: MonitorTarget[]
  retentionDays?: number
  goal?: string | null
  judgeEnabled?: boolean
}
type MonitorSummary = {
  totalPages?: number
  same?: number
  changed?: number
  new?: number
  removed?: number
  error?: number
}
type Monitor = {
  id?: string
  name?: string
  status?: 'active' | 'paused' | 'deleted'
  schedule?: { cron?: string; timezone?: string }
  nextRunAt?: string | null
  lastRunAt?: string | null
  currentCheckId?: string | null
  targets?: MonitorTarget[]
  webhook?: MonitorWebhook
  notification?: MonitorNotification
  retentionDays?: number
  estimatedCreditsPerMonth?: number | null
  lastCheckSummary?: MonitorSummary
  goal?: string | null
  judgeEnabled?: boolean
  createdAt?: string
  updatedAt?: string
}
type MonitorResponse = { success?: boolean; data?: Monitor }
type MonitorListResponse = { success?: boolean; data?: Monitor[] }
type MonitorUpdateRequest = {
  name?: string
  schedule?: MonitorSchedule
  webhook?: MonitorWebhook
  notification?: MonitorNotification
  targets?: MonitorTarget[]
  retentionDays?: number
  goal?: string | null
  judgeEnabled?: boolean
  status?: 'active' | 'paused'
}
type SuccessResponse = { success?: boolean }
type MonitorCheck = {
  id?: string
  monitorId?: string
  status?:
    | 'queued'
    | 'running'
    | 'completed'
    | 'failed'
    | 'partial'
    | 'skipped_overlap'
    | 'skipped_no_credits'
  trigger?: 'scheduled' | 'manual'
  scheduledFor?: string | null
  startedAt?: string | null
  finishedAt?: string | null
  estimatedCredits?: number | null
  reservedCredits?: number | null
  actualCredits?: number | null
  billingStatus?: string
  summary?: MonitorSummary
  targetResults?: any[] | null
  notificationStatus?: { [key: string]: unknown } | null
  error?: string | null
  createdAt?: string
  updatedAt?: string
}
type MonitorRunResponse = { success?: boolean; id?: string; data?: MonitorCheck }
type MonitorCheckListResponse = { success?: boolean; data?: MonitorCheck[] }
type MonitorPageJudgment = {
  meaningful?: boolean
  confidence?: 'high' | 'medium' | 'low'
  reason?: string
  meaningfulChanges?: {
    type?: 'added' | 'removed' | 'changed'
    before?: string | null
    after?: string | null
    reason?: string
  }[]
} | null
type MonitorCheckPage = {
  id?: string
  targetId?: string
  url?: string
  status?: 'same' | 'new' | 'changed' | 'removed' | 'error'
  previousScrapeId?: string | null
  currentScrapeId?: string | null
  statusCode?: number | null
  error?: string | null
  metadata?: { [key: string]: unknown } | null
  judgment?: MonitorPageJudgment
  diff?: { text?: string; json?: { [key: string]: unknown } } | null
  snapshot?: { json?: { [key: string]: unknown } } | null
  createdAt?: string
}
type MonitorCheckDetailResponse = {
  success?: boolean
  next?: string | null
  data?: MonitorCheck & { pages?: MonitorCheckPage[]; next?: string | null }
}
type FindToolsOptions = {
  query?: string
  urls?: string[]
  providers?: string[]
  categories?: string[]
  groups?: string[]
  capabilities?: string[]
  level?: 'providers' | 'groups' | 'tools'
  expand?: ('options' | 'response' | 'examples')[]
  limit?: number
  offset?: number
}
type AlexandriaCall = {
  provider: string
  capability: string
  options?: FindToolsOptions | { [key: string]: unknown }
}
type DiscoveredTool = {
  id?: string
  provider: string
  capability: string
  name?: string
  description: string
  creditsCost?: number
  perRecord?: boolean
  options?: { name?: string; type?: string }[]
  response?: { about?: string; key?: string; fields?: { [key: string]: unknown }[] }
  matchedBy?: ('semantic' | 'domain')[]
  matchedUrls?: string[]
}
type ScrapeResponse = {
  success?: boolean
  data?: {
    markdown?: string
    pages?: { pageNumber?: number; markdown?: string }[] | null
    blocks?:
      | {
          pageNumber?: number
          width?: number | null
          height?: number | null
          status?: string
          items?: {
            id?: string
            type?: string
            label?: string | null
            bbox?: number[] | null
            content?: string
            markdownSpan?: number[] | null
            readingOrder?: number
            source?: string | null
            confidence?: { layout?: number | null; ocr?: number | null }
          }[]
        }[]
      | null
    summary?: string | null
    html?: string | null
    rawHtml?: string | null
    rawBase64?: string | null
    screenshot?: string | null
    audio?: string | null
    video?: string | null
    answer?: string | null
    highlights?: string | null
    links?: string[]
    attributes?: { selector?: string; attribute?: string; values?: string[] }[]
    actions?: {
      screenshots?: string[]
      scrapes?: { url?: string; html?: string }[]
      javascriptReturns?: { type?: string; value?: any }[]
      pdfs?: string[]
    } | null
    metadata?: {
      title?: string | string[]
      description?: string | string[]
      language?: (string | string[]) | null
      sourceURL?: string
      url?: string
      keywords?: string | string[]
      ogLocaleAlternate?: string[]
      '<any other metadata> '?: string | string[]
      statusCode?: number
      numPages?: number
      totalPages?: number
      contentType?: string
      error?: string | null
      concurrencyLimited?: boolean
      concurrencyQueueDurationMs?: number
      provider?: {
        id?: string
        creditsCost?: number
        steps?: {
          provider?: string
          status?: 'matched' | 'not_found' | 'error'
          creditsCost?: number
        }[]
      }
    }
    warning?: string | null
    changeTracking?: {
      previousScrapeAt?: string | null
      changeStatus?: 'new' | 'same' | 'changed' | 'removed'
      visibility?: 'visible' | 'hidden'
      diff?: string | null
      json?: { [key: string]: unknown } | null
    } | null
    branding?: {
      colorScheme?: 'light' | 'dark'
      logo?: string | null
      colors?: {
        primary?: string
        secondary?: string
        accent?: string
        background?: string
        textPrimary?: string
        textSecondary?: string
        link?: string
        success?: string
        warning?: string
        error?: string
      } | null
      fonts?: { family?: string }[] | null
      typography?: {
        fontFamilies?: { primary?: string; heading?: string; code?: string }
        fontSizes?: { h1?: string; h2?: string; h3?: string; body?: string }
        fontWeights?: { light?: number; regular?: number; medium?: number; bold?: number }
        lineHeights?: { heading?: string; body?: string }
      } | null
      spacing?: {
        baseUnit?: number
        borderRadius?: string
        padding?: { [key: string]: unknown }
        margins?: { [key: string]: unknown }
      } | null
      components?: {
        buttonPrimary?: { background?: string; textColor?: string; borderRadius?: string }
        buttonSecondary?: {
          background?: string
          textColor?: string
          borderColor?: string
          borderRadius?: string
        }
        input?: { [key: string]: unknown }
      } | null
      icons?: { [key: string]: unknown } | null
      images?: { logo?: string; favicon?: string; ogImage?: string } | null
      animations?: { [key: string]: unknown } | null
      layout?: { [key: string]: unknown } | null
      personality?: { [key: string]: unknown } | null
    } | null
    product?: {
      title: string
      brand?: string
      category?: string
      url: string
      description?: string
      variants: {
        id?: string
        sku?: string
        title?: string
        values?: { [key: string]: string }
        price?: { amount: number; currency?: string; formatted?: string }
        sale?: { originalPrice: { amount: number; currency?: string; formatted?: string } }
        availability: { inStock: boolean | null; text?: string }
        images?: { url: string; alt?: string }[]
      }[]
    } | null
    menu?: {
      isMenu: boolean
      confidence?: number
      merchant?: { name: string; type?: string }
      currency?: string
      sections: {
        id?: string
        name: string
        description?: string | null
        items: {
          id?: string
          name: string
          description?: string | null
          images?: { url: string; alt?: string | null }[]
          price?: { amount: number; currency?: string; formatted?: string }
          availability?: { inStock: boolean; text?: string | null }
          dietary?: string[]
          calories?: number | null
          optionGroups?: { [key: string]: unknown }[]
          identifiers?: { merchantItemId?: string }
          url?: string | null
          sourceUrl?: string | null
        }[]
      }[]
      sourceUrl?: string | null
    } | null
    tools?: DiscoveredTool[] | null
  }
}
type FindToolsData = {
  level: 'providers' | 'groups' | 'tools'
  items: {
    id: string
    name: string
    next?: AlexandriaCall
    execute?: { provider: string; capability: string }
  }[]
  total: number
  next?: AlexandriaCall | null
}
type AlexandriaResult =
  | {
      provider: string
      capability: string
      creditsCost: number
      data: FindToolsData | any
      records?: number
      upstreamStatus?: number
    }
  | {
      provider?: string
      capability?: string
      creditsCost?: number
      error: { code: string; message: string; status?: number }
    }
type AlexandriaScrapeResponse = {
  success: boolean
  scrape_id: string
  data: { alexandria: AlexandriaResult[]; creditsCost: number }
}
type ParseFormats = (
  | { type: 'markdown' }
  | { type: 'summary' }
  | { type: 'html' }
  | { type: 'rawHtml' }
  | { type: 'links' }
  | { type: 'images' }
  | { type: 'json'; schema?: { [key: string]: unknown }; prompt?: string }
)[]
type ParseOptions = {
  formats?: ParseFormats
  onlyMainContent?: boolean
  includeTags?: string[]
  excludeTags?: string[]
  headers?: { [key: string]: unknown }
  timeout?: number
  parsers?: {
    type: 'pdf'
    mode?: 'fast' | 'auto' | 'ocr'
    maxPages?: number
    pages?: boolean
    blocks?: boolean
    pageMarkers?: boolean
  }[]
  skipTlsVerification?: boolean
  removeBase64Images?: boolean
  blockAds?: boolean
  checkPromptInjection?: boolean
  redactPII?: boolean | RedactPIIOptions
  proxy?: 'basic' | 'auto'
  origin?: string
  integration?: string | null
  auditMetadata?: AuditMetadata
  zeroDataRetention?: boolean
}
type BatchScrapeResponseObj = {
  success?: boolean
  id?: string
  url?: string
  invalidURLs?: string[] | null
}
type BatchScrapeStatusResponseObj = {
  status?: string
  total?: number
  completed?: number
  creditsUsed?: number
  expiresAt?: string
  createdAt?: string
  completedAt?: string
  duration?: number
  next?: string | null
  data?: {
    markdown?: string
    pages?: { pageNumber?: number; markdown?: string }[] | null
    blocks?:
      | {
          pageNumber?: number
          width?: number | null
          height?: number | null
          status?: string
          items?: {
            id?: string
            type?: string
            label?: string | null
            bbox?: number[] | null
            content?: string
            markdownSpan?: number[] | null
            readingOrder?: number
            source?: string | null
            confidence?: { layout?: number | null; ocr?: number | null }
          }[]
        }[]
      | null
    html?: string | null
    rawHtml?: string | null
    rawBase64?: string | null
    links?: string[]
    screenshot?: string | null
    metadata?: {
      title?: string | string[]
      description?: string | string[]
      language?: (string | string[]) | null
      sourceURL?: string
      url?: string
      keywords?: string | string[]
      ogLocaleAlternate?: string[]
      '<any other metadata> '?: string
      statusCode?: number
      numPages?: number
      totalPages?: number
      error?: string | null
      concurrencyLimited?: boolean
      concurrencyQueueDurationMs?: number
    }
  }[]
}
type CrawlErrorsResponseObj = {
  errors?: { id?: string; timestamp?: string | null; url?: string; error?: string }[]
  robotsBlocked?: string[]
}
type CrawlStatusResponseObj = {
  status?: string
  total?: number
  completed?: number
  creditsUsed?: number
  expiresAt?: string
  createdAt?: string
  completedAt?: string
  duration?: number
  next?: string | null
  data?: {
    markdown?: string
    pages?: { pageNumber?: number; markdown?: string }[] | null
    blocks?:
      | {
          pageNumber?: number
          width?: number | null
          height?: number | null
          status?: string
          items?: {
            id?: string
            type?: string
            label?: string | null
            bbox?: number[] | null
            content?: string
            markdownSpan?: number[] | null
            readingOrder?: number
            source?: string | null
            confidence?: { layout?: number | null; ocr?: number | null }
          }[]
        }[]
      | null
    html?: string | null
    rawHtml?: string | null
    rawBase64?: string | null
    links?: string[]
    screenshot?: string | null
    metadata?: {
      title?: string | string[]
      description?: string | string[]
      language?: (string | string[]) | null
      sourceURL?: string
      url?: string
      keywords?: string | string[]
      ogLocaleAlternate?: string[]
      '<any other metadata> '?: string
      statusCode?: number
      numPages?: number
      totalPages?: number
      error?: string | null
      concurrencyLimited?: boolean
      concurrencyQueueDurationMs?: number
    }
  }[]
}
type CrawlResponse = { success?: boolean; id?: string; url?: string }
type MapResponse = {
  success?: boolean
  links?: { url: string; title?: string; description?: string }[]
}
type ExtractResponse = { success?: boolean; id?: string; invalidURLs?: string[] | null }
type ExtractStatusResponse = {
  success?: boolean
  data?: { [key: string]: unknown }
  status?: 'completed' | 'processing' | 'failed' | 'cancelled'
  expiresAt?: string
  tokensUsed?: number
}
type AgentPendingApproval = {
  id?: string
  kind?: 'calls' | 'terms'
  reason?: string
  calls?: {
    id?: string
    provider?: string
    capability?: string
    input?: { [key: string]: unknown }
    more?: { [key: string]: unknown }[]
    creditsEstimate?: number | null
  }[]
  terms?: {
    provider?: string
    name?: string
    capability?: string
    adds?: string
    version?: string
    digest?: string | null
    url?: string
  }[]
  resolution?: { approved?: boolean; callIds?: string[]; always?: boolean; byRunId?: string } | null
}
type AgentExchangeSummary = {
  enabled?: boolean
  toolkits?: string[]
  requireApproval?: boolean
  onTermsRequired?: 'skip' | 'ask'
  paidCalls?: number
  creditsUsed?: number | null
  skippedProviders?: {
    provider?: string
    name?: string
    capability?: string
    adds?: string
    reason?: 'terms_required'
    version?: string
    termsUrl?: string
  }[]
  requiresAction?: {
    type?: 'accept_terms'
    approvalId?: string
    providers?: {
      provider?: string
      name?: string
      capability?: string
      adds?: string
      version?: string
      digest?: string | null
      url?: string
      show?: { [key: string]: unknown }
      accept?: { [key: string]: unknown }
    }[]
  }
}
type AgentTraceAgent = {
  id: string
  role: 'orchestrator' | 'subagent' | 'system'
  name: string
  parentId?: string
}
type AgentTraceError = {
  code: 'cancelled' | 'credit_limit_reached' | 'parent_finished' | 'refused' | 'internal'
  source: 'agent' | 'tool' | 'billing' | 'system'
  retryable: boolean
  message: string
}
type AgentTraceArtifact = {
  kind: 'json' | 'markdown' | 'html' | 'screenshot' | 'text'
  artifactId: string
  path?: string
  snapshotId: string
  change: 'init' | 'partial' | 'append' | 'modify' | 'update'
  changedFields?: string[]
  itemCount?: number
  sourceToolCallId?: string
}
type AgentTraceEvent =
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'run.started'
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'run.cancel_requested'
      reason: 'user'
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'run.finished'
      outcome: 'succeeded' | 'failed' | 'cancelled' | 'refused' | 'credit_limit_reached'
      error: AgentTraceError | null
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'agent.started'
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'agent.finished'
      outcome: 'succeeded' | 'failed' | 'cancelled' | 'refused'
      durationMs: number
      error: AgentTraceError | null
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'browser.session.started'
      sessionId: string
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'browser.session.finished'
      sessionId: string
      durationMs: number
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'progress.reported'
      phase: 'planning' | 'working' | 'finalizing'
      message: string
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'reasoning.summary'
      text: string
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'tool_call.started'
      toolCallId: string
      toolName: string
      parameters: any
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'tool_call.finished'
      toolCallId: string
      toolName: string
      result: any
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'artifact.updated'
      artifact: AgentTraceArtifact
    }
  | {
      schemaVersion: 1
      eventId: string
      runId: string
      occurredAt: string
      producerSequence: number
      agent: AgentTraceAgent
      type: 'error.occurred'
      error: AgentTraceError
    }
type SearchFeedbackRequest = {
  rating: 'good' | 'partial' | 'bad'
  valuableSources?: { url: string; reason?: string }[]
  missingContent?: { topic: string; description?: string }[]
  querySuggestions?: string
  origin?: string
  integration?: string | null
}
type FeedbackResponse = {
  success: boolean
  feedbackId: string
  creditsRefunded: number
  alreadySubmitted?: boolean
  dailyCapReached?: boolean
  creditsRefundedToday?: number
  dailyRefundCap?: number
  warning?: string
}
type FeedbackErrorResponse = {
  success: boolean
  error: string
  feedbackErrorCode?: string
  details?: { [key: string]: unknown }[]
}
type SupportAskRequest = { question: string; rationale?: string }
type SupportAskResponse = {
  answer?: string
  confidence?: 'high' | 'medium' | 'low'
  fixParameters?: { [key: string]: unknown } | null
  validation?: { [key: string]: unknown } | null
  feedback?: { [key: string]: unknown } | null
  durationMs?: number
}
type SupportProxyErrorResponse = { error?: string }
type ResearchIdMap = { [key: string]: string[] }
type ResearchPaperSignals = {
  structural: number
  semantic: number
  articleRank: number
  seedOverlap: number
}
type ResearchPaperResult = {
  paperId: string
  primaryId: string
  ids?: ResearchIdMap
  title: string
  abstract: string
  score: number
  signals?: ResearchPaperSignals
}
type ResearchSearchPapersResponse = { success: boolean; results: ResearchPaperResult[] }
type ResearchPaperMetadata = {
  paperId: string
  ids?: ResearchIdMap
  title: string
  abstract: string
  authors?: string
  categories?: string[]
  createdDate?: string
  updateDate?: string
}
type ResearchPaperMetadataResponse = { success: boolean; paper: ResearchPaperMetadata }
type ResearchPassage = { text: string; score: number }
type ResearchReadPaperResponse = {
  success: boolean
  paper: ResearchPaperMetadata
  paperId: string
  query: string
  passages: ResearchPassage[]
}
type ResearchSimilarPapersResponse = {
  success: boolean
  results: ResearchPaperResult[]
  poolSize: number
  truncated: boolean
  note?: string | null
}
type DeveloperSearchResult = {
  id?: string
  url?: string
  title?: string
  passages?: {
    text?: string
    citation_url?: string
    truncated?: boolean
    served_span?: { start: number; end: number }
    full_tokens_est?: number
  }[]
  license?: string
}
type DeveloperSearchResponse = {
  success?: boolean
  results?: DeveloperSearchResult[]
  coverage?: {
    doc?: 'ok' | 'degraded' | 'unavailable' | 'skipped'
    issue?: 'ok' | 'degraded' | 'unavailable' | 'skipped'
    pull_request?: 'ok' | 'degraded' | 'unavailable' | 'skipped'
    readme?: 'ok' | 'degraded' | 'unavailable' | 'skipped'
  }
  reranked?: boolean
  repos?: {
    repo?: string
    indexed?: boolean
    types?: { issue?: boolean; pullRequest?: boolean; readme?: boolean }
  }[]
  sources?: { source?: string; indexed?: boolean }[]
}
type GovSearchResponse = {
  success?: boolean
  data?: { web?: { url?: string; title?: string; description?: string; position?: number }[] }
}
type EndpointFeedbackRequest = SearchFeedbackRequest & {
  endpoint: 'search' | 'scrape' | 'parse' | 'map'
  jobId: string
  issues?: string[]
  tags?: string[]
  note?: string
  url?: string
  pageNumbers?: number[]
  metadata?: { [key: string]: unknown }
  missingContent?: { topic: string; description?: string }[]
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/monitor': {
      $post:
        | {
            input: { json: MonitorCreateRequest }
            output: MonitorResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: MonitorCreateRequest }; output: {}; outputFormat: string; status: 400 }
      $get: {
        input: { query: { limit?: unknown; offset?: unknown } }
        output: MonitorListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/monitor/:monitorId': {
      $get:
        | {
            input: { param: { monitorId: string } }
            output: MonitorResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { monitorId: string } }; output: {}; outputFormat: string; status: 404 }
      $patch:
        | {
            input: { param: { monitorId: string } } & { json: MonitorUpdateRequest }
            output: MonitorResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { monitorId: string } } & { json: MonitorUpdateRequest }
            output: {}
            outputFormat: string
            status: 404
          }
      $delete:
        | {
            input: { param: { monitorId: string } }
            output: SuccessResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { monitorId: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/monitor/:monitorId/run': {
      $post:
        | {
            input: { param: { monitorId: string } }
            output: MonitorRunResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { monitorId: string } }; output: {}; outputFormat: string; status: 409 }
    }
  } & {
    '/monitor/:monitorId/checks': {
      $get: {
        input: { param: { monitorId: string } } & {
          query: {
            limit?: unknown
            offset?: unknown
            status?:
              | 'queued'
              | 'running'
              | 'completed'
              | 'failed'
              | 'partial'
              | 'skipped_overlap'
              | 'skipped_no_credits'
          }
        }
        output: MonitorCheckListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/monitor/:monitorId/checks/:checkId': {
      $get:
        | {
            input: { param: { monitorId: string; checkId: string } } & {
              query: {
                limit?: unknown
                skip?: unknown
                status?: 'same' | 'new' | 'changed' | 'removed' | 'error'
              }
            }
            output: MonitorCheckDetailResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { monitorId: string; checkId: string } } & {
              query: {
                limit?: unknown
                skip?: unknown
                status?: 'same' | 'new' | 'changed' | 'removed' | 'error'
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/scrape': {
      $post:
        | {
            input: {
              json: { url: string } & ScrapeOptions & { zeroDataRetention?: boolean } & {
                  alexandria?: AlexandriaCall | AlexandriaCall[]
                  domainTools?: boolean
                  toolDetail?: 'compact' | 'summary' | 'full'
                }
            }
            output: ScrapeResponse | AlexandriaScrapeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: { url: string } & ScrapeOptions & { zeroDataRetention?: boolean } & {
                  alexandria?: AlexandriaCall | AlexandriaCall[]
                  domainTools?: boolean
                  toolDetail?: 'compact' | 'summary' | 'full'
                }
            }
            output: { success?: boolean; error?: string; code?: string; chargeId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: { url: string } & ScrapeOptions & { zeroDataRetention?: boolean } & {
                  alexandria?: AlexandriaCall | AlexandriaCall[]
                  domainTools?: boolean
                  toolDetail?: 'compact' | 'summary' | 'full'
                }
            }
            output: { success?: boolean; error?: string; code?: string; chargeId?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              json: { url: string } & ScrapeOptions & { zeroDataRetention?: boolean } & {
                  alexandria?: AlexandriaCall | AlexandriaCall[]
                  domainTools?: boolean
                  toolDetail?: 'compact' | 'summary' | 'full'
                }
            }
            output: {
              success?: boolean
              error?: string
              code?: string
              requiresAction?: { type: 'accept_terms'; terms: string; version: string; url: string }
              chargeId?: string
            }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: { url: string } & ScrapeOptions & { zeroDataRetention?: boolean } & {
                  alexandria?: AlexandriaCall | AlexandriaCall[]
                  domainTools?: boolean
                  toolDetail?: 'compact' | 'summary' | 'full'
                }
            }
            output: { success?: boolean; error?: string; code?: string; chargeId?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: { url: string } & ScrapeOptions & { zeroDataRetention?: boolean } & {
                  alexandria?: AlexandriaCall | AlexandriaCall[]
                  domainTools?: boolean
                  toolDetail?: 'compact' | 'summary' | 'full'
                }
            }
            output: { success?: boolean; error?: string; code?: string; chargeId?: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: { url: string } & ScrapeOptions & { zeroDataRetention?: boolean } & {
                  alexandria?: AlexandriaCall | AlexandriaCall[]
                  domainTools?: boolean
                  toolDetail?: 'compact' | 'summary' | 'full'
                }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              json: { url: string } & ScrapeOptions & { zeroDataRetention?: boolean } & {
                  alexandria?: AlexandriaCall | AlexandriaCall[]
                  domainTools?: boolean
                  toolDetail?: 'compact' | 'summary' | 'full'
                }
            }
            output: { success?: boolean; code?: string; error?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              json: { url: string } & ScrapeOptions & { zeroDataRetention?: boolean } & {
                  alexandria?: AlexandriaCall | AlexandriaCall[]
                  domainTools?: boolean
                  toolDetail?: 'compact' | 'summary' | 'full'
                }
            }
            output: { success?: boolean; error?: string; code?: string; chargeId?: string }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/scrape/:jobId/interact': {
      $post:
        | {
            input: { param: { jobId: string } } & {
              json: {
                code: string
                language?: 'python' | 'node' | 'bash'
                timeout?: number
                origin?: string
              }
            }
            output: {
              success?: boolean
              cdpUrl?: string | null
              liveViewUrl?: string | null
              interactiveLiveViewUrl?: string | null
              output?: string | null
              stdout?: string | null
              result?: string | null
              stderr?: string | null
              exitCode?: number | null
              killed?: boolean
              error?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { jobId: string } } & {
              json: {
                code: string
                language?: 'python' | 'node' | 'bash'
                timeout?: number
                origin?: string
              }
            }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { jobId: string } } & {
              json: {
                code: string
                language?: 'python' | 'node' | 'bash'
                timeout?: number
                origin?: string
              }
            }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { jobId: string } } & {
              json: {
                code: string
                language?: 'python' | 'node' | 'bash'
                timeout?: number
                origin?: string
              }
            }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { jobId: string } } & {
              json: {
                code: string
                language?: 'python' | 'node' | 'bash'
                timeout?: number
                origin?: string
              }
            }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { jobId: string } } & {
              json: {
                code: string
                language?: 'python' | 'node' | 'bash'
                timeout?: number
                origin?: string
              }
            }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { jobId: string } } & {
              json: {
                code: string
                language?: 'python' | 'node' | 'bash'
                timeout?: number
                origin?: string
              }
            }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 410
          }
        | {
            input: { param: { jobId: string } } & {
              json: {
                code: string
                language?: 'python' | 'node' | 'bash'
                timeout?: number
                origin?: string
              }
            }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { jobId: string } } & {
              json: {
                code: string
                language?: 'python' | 'node' | 'bash'
                timeout?: number
                origin?: string
              }
            }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 502
          }
      $delete:
        | {
            input: { param: { jobId: string } }
            output: { success?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { jobId: string } }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { jobId: string } }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/parse': {
      $post:
        | {
            input: { form: { file: File; options?: ParseOptions } }
            output: ScrapeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { form: { file: File; options?: ParseOptions } }
            output: { success?: boolean; code?: string; error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: { file: File; options?: ParseOptions } }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { form: { file: File; options?: ParseOptions } }
            output: { error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { form: { file: File; options?: ParseOptions } }
            output: { success?: boolean; code?: string; error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/parse/formats': {
      $get:
        | {
            input: {}
            output: {
              success?: boolean
              data?: {
                formats?: {
                  format?: string
                  kind?: 'document' | 'image'
                  extensions?: string[]
                  mimeTypes?: string[]
                  available?: boolean
                }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/batch/scrape': {
      $post:
        | {
            input: {
              json: {
                urls: string[]
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: unknown }
                  events?: ('completed' | 'page' | 'failed' | 'started')[]
                }
                maxConcurrency?: number
                ignoreInvalidURLs?: boolean
              } & ScrapeOptions & { zeroDataRetention?: boolean }
            }
            output: BatchScrapeResponseObj
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                urls: string[]
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: unknown }
                  events?: ('completed' | 'page' | 'failed' | 'started')[]
                }
                maxConcurrency?: number
                ignoreInvalidURLs?: boolean
              } & ScrapeOptions & { zeroDataRetention?: boolean }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              json: {
                urls: string[]
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: unknown }
                  events?: ('completed' | 'page' | 'failed' | 'started')[]
                }
                maxConcurrency?: number
                ignoreInvalidURLs?: boolean
              } & ScrapeOptions & { zeroDataRetention?: boolean }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              json: {
                urls: string[]
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: unknown }
                  events?: ('completed' | 'page' | 'failed' | 'started')[]
                }
                maxConcurrency?: number
                ignoreInvalidURLs?: boolean
              } & ScrapeOptions & { zeroDataRetention?: boolean }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/batch/scrape/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: BatchScrapeStatusResponseObj
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } }
            output: { status?: 'cancelled' }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/batch/scrape/:id/errors': {
      $get:
        | {
            input: { param: { id: string } }
            output: CrawlErrorsResponseObj
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/crawl/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: CrawlStatusResponseObj
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { id: string } }
            output: { status?: 'cancelled' }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/crawl/:id/errors': {
      $get:
        | {
            input: { param: { id: string } }
            output: CrawlErrorsResponseObj
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/crawl': {
      $post:
        | {
            input: {
              json: {
                url: string
                prompt?: string
                excludePaths?: string[]
                includePaths?: string[]
                maxDiscoveryDepth?: number
                sitemap?: 'skip' | 'include' | 'only'
                ignoreQueryParameters?: boolean
                regexOnFullURL?: boolean
                limit?: number
                crawlEntireDomain?: boolean
                allowExternalLinks?: boolean
                allowSubdomains?: boolean
                ignoreRobotsTxt?: boolean
                robotsUserAgent?: string
                delay?: number
                maxConcurrency?: number
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: unknown }
                  events?: ('completed' | 'page' | 'failed' | 'started')[]
                }
                scrapeOptions?: ScrapeOptions
                zeroDataRetention?: boolean
              }
            }
            output: CrawlResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                url: string
                prompt?: string
                excludePaths?: string[]
                includePaths?: string[]
                maxDiscoveryDepth?: number
                sitemap?: 'skip' | 'include' | 'only'
                ignoreQueryParameters?: boolean
                regexOnFullURL?: boolean
                limit?: number
                crawlEntireDomain?: boolean
                allowExternalLinks?: boolean
                allowSubdomains?: boolean
                ignoreRobotsTxt?: boolean
                robotsUserAgent?: string
                delay?: number
                maxConcurrency?: number
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: unknown }
                  events?: ('completed' | 'page' | 'failed' | 'started')[]
                }
                scrapeOptions?: ScrapeOptions
                zeroDataRetention?: boolean
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              json: {
                url: string
                prompt?: string
                excludePaths?: string[]
                includePaths?: string[]
                maxDiscoveryDepth?: number
                sitemap?: 'skip' | 'include' | 'only'
                ignoreQueryParameters?: boolean
                regexOnFullURL?: boolean
                limit?: number
                crawlEntireDomain?: boolean
                allowExternalLinks?: boolean
                allowSubdomains?: boolean
                ignoreRobotsTxt?: boolean
                robotsUserAgent?: string
                delay?: number
                maxConcurrency?: number
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: unknown }
                  events?: ('completed' | 'page' | 'failed' | 'started')[]
                }
                scrapeOptions?: ScrapeOptions
                zeroDataRetention?: boolean
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              json: {
                url: string
                prompt?: string
                excludePaths?: string[]
                includePaths?: string[]
                maxDiscoveryDepth?: number
                sitemap?: 'skip' | 'include' | 'only'
                ignoreQueryParameters?: boolean
                regexOnFullURL?: boolean
                limit?: number
                crawlEntireDomain?: boolean
                allowExternalLinks?: boolean
                allowSubdomains?: boolean
                ignoreRobotsTxt?: boolean
                robotsUserAgent?: string
                delay?: number
                maxConcurrency?: number
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: unknown }
                  events?: ('completed' | 'page' | 'failed' | 'started')[]
                }
                scrapeOptions?: ScrapeOptions
                zeroDataRetention?: boolean
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/crawl/params-preview': {
      $post:
        | {
            input: { json: { url: string; prompt: string } }
            output: {
              success?: boolean
              data?: {
                url?: string
                includePaths?: string[]
                excludePaths?: string[]
                maxDepth?: number
                maxDiscoveryDepth?: number
                crawlEntireDomain?: boolean
                allowExternalLinks?: boolean
                allowSubdomains?: boolean
                sitemap?: 'skip' | 'include'
                ignoreQueryParameters?: boolean
                ignoreRobotsTxt?: boolean
                robotsUserAgent?: string
                deduplicateSimilarURLs?: boolean
                delay?: number
                limit?: number
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { url: string; prompt: string } }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { url: string; prompt: string } }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { url: string; prompt: string } }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/map': {
      $post:
        | {
            input: {
              json: {
                url: string
                search?: string
                sitemap?: 'skip' | 'include' | 'only'
                includeSubdomains?: boolean
                ignoreQueryParameters?: boolean
                ignoreCache?: boolean
                limit?: number
                timeout?: number
                location?: { country?: string; languages?: string[] }
                auditMetadata?: AuditMetadata
                threatProtection?: ThreatProtectionOverride
              }
            }
            output: MapResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                url: string
                search?: string
                sitemap?: 'skip' | 'include' | 'only'
                includeSubdomains?: boolean
                ignoreQueryParameters?: boolean
                ignoreCache?: boolean
                limit?: number
                timeout?: number
                location?: { country?: string; languages?: string[] }
                auditMetadata?: AuditMetadata
                threatProtection?: ThreatProtectionOverride
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              json: {
                url: string
                search?: string
                sitemap?: 'skip' | 'include' | 'only'
                includeSubdomains?: boolean
                ignoreQueryParameters?: boolean
                ignoreCache?: boolean
                limit?: number
                timeout?: number
                location?: { country?: string; languages?: string[] }
                auditMetadata?: AuditMetadata
                threatProtection?: ThreatProtectionOverride
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              json: {
                url: string
                search?: string
                sitemap?: 'skip' | 'include' | 'only'
                includeSubdomains?: boolean
                ignoreQueryParameters?: boolean
                ignoreCache?: boolean
                limit?: number
                timeout?: number
                location?: { country?: string; languages?: string[] }
                auditMetadata?: AuditMetadata
                threatProtection?: ThreatProtectionOverride
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/extract': {
      $post:
        | {
            input: {
              json: {
                urls: string[]
                prompt?: string
                schema?: { [key: string]: unknown }
                enableWebSearch?: boolean
                ignoreSitemap?: boolean
                includeSubdomains?: boolean
                showSources?: boolean
                scrapeOptions?: ScrapeOptions
                ignoreInvalidURLs?: boolean
                threatProtection?: ThreatProtectionOverride
              }
            }
            output: ExtractResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                urls: string[]
                prompt?: string
                schema?: { [key: string]: unknown }
                enableWebSearch?: boolean
                ignoreSitemap?: boolean
                includeSubdomains?: boolean
                showSources?: boolean
                scrapeOptions?: ScrapeOptions
                ignoreInvalidURLs?: boolean
                threatProtection?: ThreatProtectionOverride
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                urls: string[]
                prompt?: string
                schema?: { [key: string]: unknown }
                enableWebSearch?: boolean
                ignoreSitemap?: boolean
                includeSubdomains?: boolean
                showSources?: boolean
                scrapeOptions?: ScrapeOptions
                ignoreInvalidURLs?: boolean
                threatProtection?: ThreatProtectionOverride
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/extract/:id': {
      $get: {
        input: { param: { id: string } }
        output: ExtractStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/agent': {
      $get:
        | {
            input: { query: { before?: unknown } }
            output: {
              success?: boolean
              agents?: {
                id?: string
                createdAt?: string
                targetHint?: string
                origin?: string
                integration?: string
                settings?: { hidden?: boolean; starred?: boolean; label?: string }
                status?: 'processing' | 'completed' | 'failed'
                options?: {
                  urls?: string[]
                  prompt?: string
                  schema?: { [key: string]: unknown }
                  model?: 'spark-2' | 'spark-1-pro' | 'spark-1-mini'
                  effort?: 'low' | 'medium' | 'high'
                }
              }[]
              next?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { before?: unknown } }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                urls?: string[]
                prompt: string
                schema?: { [key: string]: unknown }
                maxCredits?: number
                strictConstrainToURLs?: boolean
                model?: 'spark-2' | 'spark-1-mini' | 'spark-1-pro'
                effort?: 'low' | 'medium' | 'high'
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: string }
                  events?: ('started' | 'action' | 'completed' | 'failed' | 'cancelled')[]
                }
                auditMetadata?: AuditMetadata
                threatProtection?: ThreatProtectionOverride
                threadId?: string
                mode?: 'extract' | 'chat'
                exchange?: {
                  enabled?: boolean
                  toolkits?: string[]
                  maxCalls?: number
                  requireApproval?: boolean
                  approve?: { approvalId: string; callIds?: string[]; always?: boolean }
                  decline?: { approvalId: string }
                  onTermsRequired?: 'skip' | 'ask'
                }
              }
            }
            output: { success?: boolean; id?: string; threadId?: string; threadTurn?: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                urls?: string[]
                prompt: string
                schema?: { [key: string]: unknown }
                maxCredits?: number
                strictConstrainToURLs?: boolean
                model?: 'spark-2' | 'spark-1-mini' | 'spark-1-pro'
                effort?: 'low' | 'medium' | 'high'
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: string }
                  events?: ('started' | 'action' | 'completed' | 'failed' | 'cancelled')[]
                }
                auditMetadata?: AuditMetadata
                threatProtection?: ThreatProtectionOverride
                threadId?: string
                mode?: 'extract' | 'chat'
                exchange?: {
                  enabled?: boolean
                  toolkits?: string[]
                  maxCalls?: number
                  requireApproval?: boolean
                  approve?: { approvalId: string; callIds?: string[]; always?: boolean }
                  decline?: { approvalId: string }
                  onTermsRequired?: 'skip' | 'ask'
                }
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                urls?: string[]
                prompt: string
                schema?: { [key: string]: unknown }
                maxCredits?: number
                strictConstrainToURLs?: boolean
                model?: 'spark-2' | 'spark-1-mini' | 'spark-1-pro'
                effort?: 'low' | 'medium' | 'high'
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: string }
                  events?: ('started' | 'action' | 'completed' | 'failed' | 'cancelled')[]
                }
                auditMetadata?: AuditMetadata
                threatProtection?: ThreatProtectionOverride
                threadId?: string
                mode?: 'extract' | 'chat'
                exchange?: {
                  enabled?: boolean
                  toolkits?: string[]
                  maxCalls?: number
                  requireApproval?: boolean
                  approve?: { approvalId: string; callIds?: string[]; always?: boolean }
                  decline?: { approvalId: string }
                  onTermsRequired?: 'skip' | 'ask'
                }
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              json: {
                urls?: string[]
                prompt: string
                schema?: { [key: string]: unknown }
                maxCredits?: number
                strictConstrainToURLs?: boolean
                model?: 'spark-2' | 'spark-1-mini' | 'spark-1-pro'
                effort?: 'low' | 'medium' | 'high'
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: string }
                  events?: ('started' | 'action' | 'completed' | 'failed' | 'cancelled')[]
                }
                auditMetadata?: AuditMetadata
                threatProtection?: ThreatProtectionOverride
                threadId?: string
                mode?: 'extract' | 'chat'
                exchange?: {
                  enabled?: boolean
                  toolkits?: string[]
                  maxCalls?: number
                  requireApproval?: boolean
                  approve?: { approvalId: string; callIds?: string[]; always?: boolean }
                  decline?: { approvalId: string }
                  onTermsRequired?: 'skip' | 'ask'
                }
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                urls?: string[]
                prompt: string
                schema?: { [key: string]: unknown }
                maxCredits?: number
                strictConstrainToURLs?: boolean
                model?: 'spark-2' | 'spark-1-mini' | 'spark-1-pro'
                effort?: 'low' | 'medium' | 'high'
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: string }
                  events?: ('started' | 'action' | 'completed' | 'failed' | 'cancelled')[]
                }
                auditMetadata?: AuditMetadata
                threatProtection?: ThreatProtectionOverride
                threadId?: string
                mode?: 'extract' | 'chat'
                exchange?: {
                  enabled?: boolean
                  toolkits?: string[]
                  maxCalls?: number
                  requireApproval?: boolean
                  approve?: { approvalId: string; callIds?: string[]; always?: boolean }
                  decline?: { approvalId: string }
                  onTermsRequired?: 'skip' | 'ask'
                }
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              json: {
                urls?: string[]
                prompt: string
                schema?: { [key: string]: unknown }
                maxCredits?: number
                strictConstrainToURLs?: boolean
                model?: 'spark-2' | 'spark-1-mini' | 'spark-1-pro'
                effort?: 'low' | 'medium' | 'high'
                webhook?: {
                  url: string
                  headers?: { [key: string]: string }
                  metadata?: { [key: string]: string }
                  events?: ('started' | 'action' | 'completed' | 'failed' | 'cancelled')[]
                }
                auditMetadata?: AuditMetadata
                threatProtection?: ThreatProtectionOverride
                threadId?: string
                mode?: 'extract' | 'chat'
                exchange?: {
                  enabled?: boolean
                  toolkits?: string[]
                  maxCalls?: number
                  requireApproval?: boolean
                  approve?: { approvalId: string; callIds?: string[]; always?: boolean }
                  decline?: { approvalId: string }
                  onTermsRequired?: 'skip' | 'ask'
                }
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/agent/:jobId': {
      $get:
        | {
            input: { param: { jobId: string } }
            output: {
              success?: boolean
              status?: 'processing' | 'completed' | 'failed'
              data?: { [key: string]: unknown }
              partial?: any
              partialSchemaValid?: boolean
              stopReason?: 'credit_limit_reached'
              message?: string
              model?: 'spark-2' | 'spark-1-pro' | 'spark-1-mini'
              effort?: 'low' | 'medium' | 'high'
              error?: string
              expiresAt?: string
              creditsUsed?: number
              threadId?: string
              threadTurn?: number
              mode?: 'extract' | 'chat'
              suggestions?: { label?: string; prompt?: string }[]
              pendingApproval?: AgentPendingApproval
              exchange?: AgentExchangeSummary
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { jobId: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { jobId: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { jobId: string } }
            output: { success?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { jobId: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { jobId: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { jobId: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/agent/:jobId/trace': {
      $get:
        | {
            input: { param: { jobId: string } } & { query: { liveView?: 'true' | 'false' } }
            output: {
              success?: boolean
              id?: string
              events?: AgentTraceEvent[]
              creditsUsed?: number
              activeBrowserSessions?: {
                id?: string
                liveViewUrl?: string
                viewport?: { width?: number; height?: number }
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { jobId: string } } & { query: { liveView?: 'true' | 'false' } }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { jobId: string } } & { query: { liveView?: 'true' | 'false' } }
            output: { error?: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/agent/:jobId/snapshots/:snapshotId': {
      $get:
        | {
            input: { param: { jobId: string; snapshotId: string } }
            output: { success?: boolean; id?: string; snapshotId?: string; snapshot?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { jobId: string; snapshotId: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { jobId: string; snapshotId: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/crawl/active': {
      $get:
        | {
            input: {}
            output: {
              success: boolean
              crawls?: {
                id: string
                teamId: string
                url: string
                options: { scrapeOptions?: ScrapeOptions }
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {}
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {}
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/team/credit-usage': {
      $get:
        | {
            input: {}
            output: {
              success?: boolean
              data?: {
                remainingCredits?: number
                planCredits?: number
                billingPeriodStart?: string | null
                billingPeriodEnd?: string | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {}
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/team/credit-usage/historical': {
      $get:
        | {
            input: { query: { byApiKey?: string } }
            output: {
              success?: boolean
              periods?: {
                startDate?: string
                endDate?: string
                apiKey?: string | null
                totalCredits?: number
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { byApiKey?: string } }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/team/token-usage': {
      $get:
        | {
            input: {}
            output: {
              success?: boolean
              data?: {
                remainingTokens?: number
                planTokens?: number
                billingPeriodStart?: string | null
                billingPeriodEnd?: string | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {}
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/team/token-usage/historical': {
      $get:
        | {
            input: { query: { byApiKey?: string } }
            output: {
              success?: boolean
              periods?: {
                startDate?: string
                endDate?: string
                apiKey?: string | null
                totalTokens?: number
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { byApiKey?: string } }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/team/queue-status': {
      $get: {
        input: {}
        output: {
          success?: boolean
          jobsInQueue?: number
          activeJobsInQueue?: number
          waitingJobsInQueue?: number
          maxConcurrency?: number
          mostRecentSuccess?: string | null
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/team/activity': {
      $get: {
        input: {
          query: {
            endpoint?:
              | 'scrape'
              | 'crawl'
              | 'batch_scrape'
              | 'search'
              | 'extract'
              | 'llmstxt'
              | 'deep_research'
              | 'map'
              | 'agent'
              | 'browser'
              | 'interact'
            limit?: unknown
            cursor?: string
          }
        }
        output: {
          success?: boolean
          data?: {
            id?: string
            endpoint?:
              | 'scrape'
              | 'crawl'
              | 'batch_scrape'
              | 'search'
              | 'extract'
              | 'llmstxt'
              | 'deep_research'
              | 'map'
              | 'agent'
              | 'browser'
              | 'interact'
            api_version?: string
            created_at?: string
            target?: string | null
          }[]
          cursor?: string | null
          has_more?: boolean
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/search': {
      $post:
        | {
            input: {
              json: {
                query: string
                limit?: number
                sources?: (
                  | { type: 'web'; tbs?: string; location?: string }
                  | { type: 'images' }
                  | { type: 'news' }
                  | { type: 'alexandria' }
                )[]
                domainTools?: boolean
                toolDetail?: 'compact' | 'summary' | 'full'
                categories?: (
                  | { type: 'developer' }
                  | { type: 'gov' }
                  | { type: 'research' }
                  | { type: 'pdf' }
                )[]
                includeDomains?: string[]
                excludeDomains?: string[]
                tbs?: string
                location?: string
                country?: string
                safe?: boolean
                timeout?: number
                ignoreInvalidURLs?: boolean
                highlights?: boolean
                enterprise?: ('anon' | 'zdr')[]
                scrapeOptions?: ScrapeOptions
                threatProtection?: ThreatProtectionOverride
              }
            }
            output: {
              success?: boolean
              data?: {
                web?: {
                  title?: string
                  description?: string
                  url?: string
                  markdown?: string | null
                  html?: string | null
                  rawHtml?: string | null
                  links?: string[]
                  screenshot?: string | null
                  audio?: string | null
                  video?: string | null
                  metadata?: {
                    title?: string
                    description?: string
                    sourceURL?: string
                    url?: string
                    statusCode?: number
                    numPages?: number
                    totalPages?: number
                    error?: string | null
                  }
                }[]
                images?: {
                  title?: string
                  imageUrl?: string
                  imageWidth?: number
                  imageHeight?: number
                  url?: string
                  position?: number
                }[]
                news?: {
                  title?: string
                  snippet?: string
                  url?: string
                  date?: string
                  imageUrl?: string
                  position?: number
                  markdown?: string | null
                  html?: string | null
                  rawHtml?: string | null
                  links?: string[]
                  screenshot?: string | null
                  audio?: string | null
                  video?: string | null
                  metadata?: {
                    title?: string
                    description?: string
                    sourceURL?: string
                    url?: string
                    statusCode?: number
                    numPages?: number
                    totalPages?: number
                    error?: string | null
                  }
                }[]
                tools?: DiscoveredTool[]
              }
              warning?: string | null
              id?: string
              creditsUsed?: number
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                query: string
                limit?: number
                sources?: (
                  | { type: 'web'; tbs?: string; location?: string }
                  | { type: 'images' }
                  | { type: 'news' }
                  | { type: 'alexandria' }
                )[]
                domainTools?: boolean
                toolDetail?: 'compact' | 'summary' | 'full'
                categories?: (
                  | { type: 'developer' }
                  | { type: 'gov' }
                  | { type: 'research' }
                  | { type: 'pdf' }
                )[]
                includeDomains?: string[]
                excludeDomains?: string[]
                tbs?: string
                location?: string
                country?: string
                safe?: boolean
                timeout?: number
                ignoreInvalidURLs?: boolean
                highlights?: boolean
                enterprise?: ('anon' | 'zdr')[]
                scrapeOptions?: ScrapeOptions
                threatProtection?: ThreatProtectionOverride
              }
            }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 408
          }
        | {
            input: {
              json: {
                query: string
                limit?: number
                sources?: (
                  | { type: 'web'; tbs?: string; location?: string }
                  | { type: 'images' }
                  | { type: 'news' }
                  | { type: 'alexandria' }
                )[]
                domainTools?: boolean
                toolDetail?: 'compact' | 'summary' | 'full'
                categories?: (
                  | { type: 'developer' }
                  | { type: 'gov' }
                  | { type: 'research' }
                  | { type: 'pdf' }
                )[]
                includeDomains?: string[]
                excludeDomains?: string[]
                tbs?: string
                location?: string
                country?: string
                safe?: boolean
                timeout?: number
                ignoreInvalidURLs?: boolean
                highlights?: boolean
                enterprise?: ('anon' | 'zdr')[]
                scrapeOptions?: ScrapeOptions
                threatProtection?: ThreatProtectionOverride
              }
            }
            output: { success?: boolean; code?: string; error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/interact': {
      $post:
        | {
            input: {
              json: {
                ttl?: number
                activityTtl?: number
                streamWebView?: boolean
                blockAds?: boolean
                profile?: { name: string; saveChanges?: boolean }
                location?: { country: string }
              }
            }
            output: {
              success?: boolean
              id?: string
              cdpUrl?: string
              liveViewUrl?: string
              interactiveLiveViewUrl?: string
              expiresAt?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                ttl?: number
                activityTtl?: number
                streamWebView?: boolean
                blockAds?: boolean
                profile?: { name: string; saveChanges?: boolean }
                location?: { country: string }
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
      $get:
        | {
            input: { query: { status?: 'active' | 'destroyed' } }
            output: {
              success?: boolean
              sessions?: {
                id?: string
                status?: 'active' | 'destroyed'
                cdpUrl?: string
                liveViewUrl?: string
                interactiveLiveViewUrl?: string
                streamWebView?: boolean
                createdAt?: string
                lastActivity?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { status?: 'active' | 'destroyed' } }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
    }
  } & {
    '/interact/:sessionId/execute': {
      $post:
        | {
            input: { param: { sessionId: string } } & {
              json: { code: string; language?: 'python' | 'node' | 'bash'; timeout?: number }
            }
            output: {
              success?: boolean
              stdout?: string | null
              result?: string | null
              stderr?: string | null
              exitCode?: number | null
              killed?: boolean
              error?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sessionId: string } } & {
              json: { code: string; language?: 'python' | 'node' | 'bash'; timeout?: number }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
    }
  } & {
    '/interact/:sessionId': {
      $delete:
        | {
            input: { param: { sessionId: string } }
            output: { success?: boolean; sessionDurationMs?: number; creditsBilled?: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sessionId: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 402
          }
    }
  } & {
    '/scrape/:jobId': {
      $get:
        | {
            input: { param: { jobId: string } }
            output: ScrapeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { jobId: string } }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { jobId: string } }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { jobId: string } }
            output: { success?: boolean; error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/search/:jobId/feedback': {
      $post:
        | {
            input: { param: { jobId: string } } & { json: SearchFeedbackRequest }
            output: FeedbackResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { jobId: string } } & { json: SearchFeedbackRequest }
            output: FeedbackErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { jobId: string } } & { json: SearchFeedbackRequest }
            output: FeedbackErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { jobId: string } } & { json: SearchFeedbackRequest }
            output: FeedbackErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { jobId: string } } & { json: SearchFeedbackRequest }
            output: FeedbackErrorResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { jobId: string } } & { json: SearchFeedbackRequest }
            output: FeedbackErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/support/ask': {
      $post:
        | {
            input: { json: SupportAskRequest }
            output: SupportAskResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SupportAskRequest }
            output: SupportProxyErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: SupportAskRequest }
            output: SupportProxyErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: SupportAskRequest }
            output: SupportProxyErrorResponse
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { json: SupportAskRequest }
            output: SupportProxyErrorResponse
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/search/research/papers': {
      $get:
        | {
            input: {
              query: {
                query: string
                k?: unknown
                authors?: string
                categories?: string
                from?: string
                to?: string
              }
            }
            output: ResearchSearchPapersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                authors?: string
                categories?: string
                from?: string
                to?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                authors?: string
                categories?: string
                from?: string
                to?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                authors?: string
                categories?: string
                from?: string
                to?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                authors?: string
                categories?: string
                from?: string
                to?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/search/research/papers/:id': {
      $get:
        | {
            input: { param: { id: string } } & { query: { query?: string; k?: unknown } }
            output: ResearchPaperMetadataResponse | ResearchReadPaperResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { query?: string; k?: unknown } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { query?: string; k?: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { query?: string; k?: unknown } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { query?: string; k?: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { id: string } } & { query: { query?: string; k?: unknown } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/search/research/papers/:id/similar': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: {
                intent: string
                mode?: 'similar' | 'citers' | 'references'
                k?: unknown
                rerank?: string
                anchor?: string
              }
            }
            output: ResearchSimilarPapersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: {
                intent: string
                mode?: 'similar' | 'citers' | 'references'
                k?: unknown
                rerank?: string
                anchor?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: {
                intent: string
                mode?: 'similar' | 'citers' | 'references'
                k?: unknown
                rerank?: string
                anchor?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: {
                intent: string
                mode?: 'similar' | 'citers' | 'references'
                k?: unknown
                rerank?: string
                anchor?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { id: string } } & {
              query: {
                intent: string
                mode?: 'similar' | 'citers' | 'references'
                k?: unknown
                rerank?: string
                anchor?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/search/developer': {
      $get:
        | {
            input: {
              query: {
                query: string
                k?: unknown
                types?: unknown
                repos?: unknown
                sources?: unknown
                skills?: 'only'
                passages?: unknown
                language?: string
                topic?: string
                license?: string
                min_stars?: unknown
                max_stars?: unknown
                archived?: string
                fork?: string
              }
            }
            output: DeveloperSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                types?: unknown
                repos?: unknown
                sources?: unknown
                skills?: 'only'
                passages?: unknown
                language?: string
                topic?: string
                license?: string
                min_stars?: unknown
                max_stars?: unknown
                archived?: string
                fork?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                types?: unknown
                repos?: unknown
                sources?: unknown
                skills?: 'only'
                passages?: unknown
                language?: string
                topic?: string
                license?: string
                min_stars?: unknown
                max_stars?: unknown
                archived?: string
                fork?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                types?: unknown
                repos?: unknown
                sources?: unknown
                skills?: 'only'
                passages?: unknown
                language?: string
                topic?: string
                license?: string
                min_stars?: unknown
                max_stars?: unknown
                archived?: string
                fork?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                types?: unknown
                repos?: unknown
                sources?: unknown
                skills?: 'only'
                passages?: unknown
                language?: string
                topic?: string
                license?: string
                min_stars?: unknown
                max_stars?: unknown
                archived?: string
                fork?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                query: string
                k?: number
                types?: ('doc' | 'issue' | 'pull_request' | 'readme')[]
                repos?: string[]
                sources?: string[]
                skills?: 'only'
                passages?: number
                language?: string
                topic?: string
                license?: string
                min_stars?: number
                max_stars?: number
                archived?: boolean
                fork?: boolean
              }
            }
            output: DeveloperSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                query: string
                k?: number
                types?: ('doc' | 'issue' | 'pull_request' | 'readme')[]
                repos?: string[]
                sources?: string[]
                skills?: 'only'
                passages?: number
                language?: string
                topic?: string
                license?: string
                min_stars?: number
                max_stars?: number
                archived?: boolean
                fork?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                query: string
                k?: number
                types?: ('doc' | 'issue' | 'pull_request' | 'readme')[]
                repos?: string[]
                sources?: string[]
                skills?: 'only'
                passages?: number
                language?: string
                topic?: string
                license?: string
                min_stars?: number
                max_stars?: number
                archived?: boolean
                fork?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                query: string
                k?: number
                types?: ('doc' | 'issue' | 'pull_request' | 'readme')[]
                repos?: string[]
                sources?: string[]
                skills?: 'only'
                passages?: number
                language?: string
                topic?: string
                license?: string
                min_stars?: number
                max_stars?: number
                archived?: boolean
                fork?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              json: {
                query: string
                k?: number
                types?: ('doc' | 'issue' | 'pull_request' | 'readme')[]
                repos?: string[]
                sources?: string[]
                skills?: 'only'
                passages?: number
                language?: string
                topic?: string
                license?: string
                min_stars?: number
                max_stars?: number
                archived?: boolean
                fork?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/search/gov': {
      $get:
        | {
            input: {
              query: {
                query: string
                k?: unknown
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: GovSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: {}
            outputFormat: string
            status: 502
          }
        | {
            input: {
              query: {
                query: string
                k?: unknown
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: {}
            outputFormat: string
            status: 504
          }
      $post:
        | {
            input: {
              json: {
                query: string
                k?: number
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: GovSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                query: string
                k?: number
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                query: string
                k?: number
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              json: {
                query: string
                k?: number
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              json: {
                query: string
                k?: number
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: {}
            outputFormat: string
            status: 502
          }
        | {
            input: {
              json: {
                query: string
                k?: number
                jurisdiction?: string
                court?: string
                courtType?:
                  | 'federal-supreme'
                  | 'federal-appellate'
                  | 'federal-district'
                  | 'federal-bankruptcy'
                  | 'federal-special'
                  | 'military'
                  | 'state-supreme'
                  | 'state-appellate'
                  | 'state-trial'
                  | 'state-special'
                  | 'state-attorney-general'
                cites?: string
                domain?: string
              }
            }
            output: {}
            outputFormat: string
            status: 504
          }
    }
  } & {
    '/feedback': {
      $post:
        | {
            input: { json: EndpointFeedbackRequest }
            output: FeedbackResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: EndpointFeedbackRequest }
            output: FeedbackErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: EndpointFeedbackRequest }
            output: FeedbackErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: EndpointFeedbackRequest }
            output: FeedbackErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: EndpointFeedbackRequest }
            output: FeedbackErrorResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: EndpointFeedbackRequest }
            output: FeedbackErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/team/threat-protection': {
      $get:
        | {
            input: {}
            output: {
              success?: boolean
              data?: {
                mode?: 'off' | 'normal'
                riskScoreThreshold?: number
                blacklist?: string[]
                whitelist?: string[]
                blockedTlds?: string[]
                failurePolicy?: 'open' | 'closed'
                allowRequestOverrides?: boolean
                configured?: boolean
                updatedAt?: string | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
      $put:
        | {
            input: {
              json: {
                mode: 'off' | 'normal'
                riskScoreThreshold?: number
                blacklist?: string[]
                whitelist?: string[]
                blockedTlds?: string[]
                failurePolicy?: 'open' | 'closed'
                allowRequestOverrides?: boolean
              }
            }
            output: {
              success?: boolean
              data?: {
                mode?: 'off' | 'normal'
                riskScoreThreshold?: number
                blacklist?: string[]
                whitelist?: string[]
                blockedTlds?: string[]
                failurePolicy?: 'open' | 'closed'
                allowRequestOverrides?: boolean
                configured?: boolean
                updatedAt?: string | null
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                mode: 'off' | 'normal'
                riskScoreThreshold?: number
                blacklist?: string[]
                whitelist?: string[]
                blockedTlds?: string[]
                failurePolicy?: 'open' | 'closed'
                allowRequestOverrides?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              json: {
                mode: 'off' | 'normal'
                riskScoreThreshold?: number
                blacklist?: string[]
                whitelist?: string[]
                blockedTlds?: string[]
                failurePolicy?: 'open' | 'closed'
                allowRequestOverrides?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  },
  '/'
>
export default routes
