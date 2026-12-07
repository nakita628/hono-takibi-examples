type ErrorModel = { code?: string; message: string }
type GetSsoToken = { token: string }
type CustomRoleRequest = {
  name: string
  all_features_access?: boolean
  privileges?: { feature: string; permissions: string[] }[]
}
type Inviteuser = {
  all_features_access: true | false
  email: string
  privileges: {
    feature?:
      | 'email_campaigns'
      | 'sms_campaigns'
      | 'contacts'
      | 'templates'
      | 'workflows'
      | 'landing_pages'
      | 'transactional_emails'
      | 'smtp_api'
      | 'user_management'
      | 'sales_platform'
      | 'phone'
      | 'conversations'
      | 'senders_domains_dedicated_ips'
      | 'push_notifications'
      | 'companies'
    permissions?: (
      | 'create_edit_delete'
      | 'send_schedule_suspend'
      | 'view'
      | 'import'
      | 'export'
      | 'list_and_attributes'
      | 'forms'
      | 'activate_deactivate'
      | 'activate_deactivate_pause'
      | 'settings'
      | 'schedule_pause'
      | 'all'
      | 'logs'
      | 'access'
      | 'assign'
      | 'configure'
      | 'create_edit_deals'
      | 'delete_deals'
      | 'manage_others_deals_tasks'
      | 'manage_owned_companies'
      | 'manage_others_companies'
      | 'reports'
      | 'senders_management'
      | 'domains_management'
      | 'dedicated_ips_management'
      | 'send'
      | 'smtp'
      | 'api_keys'
      | 'authorized_ips'
      | 'none'
    )[]
  }[]
}
type GetWebhook = {
  auth?: { [key: string]: unknown }
  batched?: boolean
  createdAt: string
  description: string
  events: string[]
  headers?: { [key: string]: unknown }[]
  id: bigint
  modifiedAt: string
  type: 'marketing' | 'transactional' | 'inbound'
  domain?: string
  url: string
}
type ConsentGroupItem = { id: bigint; status: 'subscribed' | 'unsubscribed' }
type GetContactDetails = {
  attributes: { [key: string]: unknown }
  createdAt: string
  email?: string
  emailBlacklisted: boolean
  id: bigint
  listIds: bigint[]
  listUnsubscribed?: bigint[]
  modifiedAt: string
  smsBlacklisted: boolean
  whatsappBlacklisted: boolean
  consentGroups?: ConsentGroupItem[]
}
type GetContacts = { contacts: GetContactDetails[]; count: bigint }
type ContactErrorModel = {
  code:
    | 'invalid_parameter'
    | 'missing_parameter'
    | 'document_not_found'
    | 'account_in_process'
    | 'duplicate_parameter'
    | 'method_not_allowed'
    | 'out_of_range'
  message: string
  metadata?: { [key: string]: unknown }
}
type GetFolder = {
  id: bigint
  name: string
  totalBlacklisted: bigint
  totalSubscribers: bigint
  uniqueSubscribers: bigint
}
type CreateUpdateFolder = { name?: string }
type GetList = {
  id: bigint
  name: string
  totalBlacklisted: bigint
  totalSubscribers: bigint
  uniqueSubscribers: bigint
}
type GetCampaignStats = {
  appleMppOpens: bigint
  clickers: bigint
  complaints: bigint
  deferred?: bigint
  delivered: bigint
  estimatedViews?: bigint
  hardBounces: bigint
  listId?: bigint
  opensRate: number
  returnBounce?: bigint
  sent: bigint
  softBounces: bigint
  trackableViews: bigint
  trackableViewsRate?: number
  uniqueClicks: bigint
  uniqueViews: bigint
  unsubscriptions: bigint
  viewed: bigint
}
type PostContactInfo = {
  contacts: {
    failure?: string[] | bigint[]
    processId?: bigint
    success?: string[] | bigint[]
    total?: bigint
  }
}
type ConsentGroup = {
  id: bigint
  name: string
  description?: string
  signupMode: 'manual' | 'automatic'
  contactsCount: bigint
  isDefault: boolean
  createdAt: string
  updatedAt: string
}
type ConsentGroupsListResponse = {
  consentGroups: ConsentGroup[]
  total: bigint
  limit: bigint
  offset: bigint
}
type CreateConsentGroupRequest = {
  name: string
  description?: string
  signupMode: 'manual' | 'automatic'
  listIds?: bigint[]
}
type UpdateConsentGroupRequest = {
  name?: string
  description?: string
  signupMode?: 'manual' | 'automatic'
}
type ConversationsMessage = {
  agentId?: string
  agentName?: string
  agentUserpic?: string
  attachments?: {
    name?: string
    link?: string
    mimeType?: string
    isImage?: boolean
    isSticker?: boolean
    isInline?: boolean
    inlineId?: string
    size?: bigint
    imageInfo?: { width?: bigint; height?: bigint; previewLink?: string }
    isAllowedFileType?: boolean
  }[]
  bcc?: { email?: string; name?: string }[]
  cc?: { email?: string; name?: string }[]
  createdAt?: bigint
  file?: {
    name?: string
    link?: string
    mimeType?: string
    isImage?: boolean
    isSticker?: boolean
    isInline?: boolean
    inlineId?: string
    size?: bigint
    imageInfo?: { width?: bigint; height?: bigint; previewLink?: string }
    isAllowedFileType?: boolean
  }
  forwardedToSourceStatus?: { error?: string; isSuccess?: boolean }
  from?: { email?: string; name?: string }
  html?: string
  id?: string
  integrations?: { [key: string]: unknown }
  isBot?: boolean
  isMissed?: boolean
  isMissedByVisitor?: boolean
  isPushed?: boolean
  isTrigger?: boolean
  rawUnsafeHtml?: string
  receivedFrom?: string
  replyTo?: { email?: string; name?: string }
  sourceMessageId?: string
  subject?: string
  text?: string
  to?: { email?: string; name?: string }[]
  type?: 'agent' | 'visitor'
  isSentViaJsApi?: boolean
  messageType?: string
  isForward?: boolean
  source?: { [key: string]: unknown }
  visitorId?: string
}
type GetCategoryDetails = {
  createdAt: string
  id: string
  isDeleted: boolean
  modifiedAt: string
  name: string
  url?: string
}
type GetCouponCollection = {
  createdAt: string
  defaultCoupon: string
  expirationDate?: string
  id: string
  name: string
  remainingCoupons: bigint
  remainingCouponsAlert?: number
  remainingDaysAlert?: number
  totalCoupons: bigint
}
type ConversionSourceMetrics = {
  averageBasket: number
  conversionSource:
    | 'email_campaign'
    | 'sms_campaign'
    | 'automation_workflow_email'
    | 'automation_workflow_sms'
  id: number
  ordersCount: number
  revenue: number
}
type Order = {
  amount: number
  billing?: {
    address?: string
    city?: string
    country?: string
    countryCode?: string
    paymentMethod?: string
    phone?: string
    postCode?: string
    region?: string
  }
  coupons?: string[]
  createdAt: string
  id: string
  identifiers?: {
    email_id?: string
    ext_id?: string
    loyalty_subscription_id?: string
    phone_id?: string
  }
  metaInfo?: { [key: string]: string | number | boolean }
  products: {
    price: number
    productId: string
    variantId?: string
    quantity?: number
    quantityFloat?: number
  }[]
  status: string
  storeId?: string
  updatedAt: string
}
type Cart = { currency: 'EUR'; specificAmount: bigint }
type Configuration = { customSuccessUrl: string }
type Notification = { channel: 'email'; text: string }
type GetProductDetails = {
  brand?: string
  categories?: string[]
  createdAt: string
  description?: string
  id: string
  imageUrl?: string
  isDeleted?: boolean
  metaInfo?: { [key: string]: unknown }
  modifiedAt: string
  name: string
  parentId?: string
  price?: number
  alternativePrice?: number
  s3Original?: string
  s3ThumbAnalytics: string
  s3ThumbEditor: string
  sku?: string
  stock?: number
  url?: string
}
type GetEventsList = {
  events?: {
    contact_id?: bigint
    event_date?: string
    event_name?: string
    event_filter_id?: string
    object_type?: string
    event_properties?: { [key: string]: unknown }
    contact_properties?: { [key: string]: unknown }
  }[]
  count: bigint
}
type BatchAcceptedResponse = { message: string; count: number }
type BatchEventsResponse = {
  status: string
  total_events: number
  successful_events: number
  failed_events: number
  errors: { eventIndex?: number[]; message?: string }[]
}
type BalanceDefinition = {
  id?: string
  name?: string
  description?: string
  imageRef?: string
  meta?: { [key: string]: any }
  unit?:
    | 'POINTS'
    | 'EUR'
    | 'USD'
    | 'MXN'
    | 'GBP'
    | 'INR'
    | 'CAD'
    | 'SGD'
    | 'RON'
    | 'JPY'
    | 'MYR'
    | 'CLP'
    | 'PEN'
    | 'MAD'
    | 'AUD'
    | 'CHF'
    | 'BRL'
  minAmount?: number
  maxAmount?: number
  maxCreditAmountLimit?: number
  maxDebitAmountLimit?: number
  balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
  balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
  balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
  balanceAvailabilityDurationValue?: number
  balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
  balanceAvailabilityDurationModifier?: 'noModification' | 'startOfPeriod' | 'endOfPeriod'
  balanceExpirationDate?: string
  createdAt?: string
  updatedAt?: string
  deletedAt?: string
}
type BalanceLimit = {
  id?: string
  balanceDefinitionId?: string
  transactionType?: 'credit' | 'debit'
  constraintType?: 'transaction' | 'amount'
  durationValue?: number
  durationUnit?: 'hour' | 'day' | 'week' | 'month' | 'year'
  value?: number
  slidingSchedule?: boolean
  createdAt?: string
  updatedAt?: string
}
type Transaction = {
  id?: string
  amount?: number
  balance?: number
  transactionType?: 'credit' | 'debit'
  meta?: { [key: string]: unknown }
  status?: 'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'
  loyaltyProgramId?: string
  balanceDefinitionId?: string
  contactId?: bigint
  eventTime?: string
  rejectReason?: string
  rejectedAt?: string
  expirationDate?: string
  completedAt?: string
  cancelledAt?: string
  createdAt?: string
  updatedAt?: string
}
type LoyaltyProgram = {
  id?: string
  name?: string
  description?: string
  meta?: { [key: string]: any }
  state?: 'inactive' | 'active' | 'draft'
  subscriptionPoolId?: string
  subscriptionGeneratorId?: string
  pattern?: string
  codeCount?: bigint
  documentId?: string
  birthdayAttribute?: string
  createdAt?: string
  updatedAt?: string
}
type Redeem = {
  cancelledAt?: string
  completedAt?: string
  contactId?: bigint
  createdAt?: string
  debitTransactionId?: string
  expiresAt?: string
  id?: string
  loyaltyProgramId?: string
  meta?: { [key: string]: any }
  rejectReason?: string
  rejectedAt?: string
  rewardAttributionId?: string
  status?: string
  updatedAt?: string
}
type NodeResponse = {
  args?: NodeResponse[]
  array?: NodeResponse[]
  boolean?: boolean
  description?: string
  float?: number
  int?: bigint
  op?: string
  string?: string
}
type ValueResponse = {
  array?: ValueResponse[]
  boolean?: boolean
  contactProperty?: string
  date?: string
  eventProperty?: string
  expression?: NodeResponse
  number?: number
  string?: string
}
type RuleConditionResponse = {
  and?: RuleConditionResponse[]
  lhs?: ValueResponse
  op?: string
  or?: RuleConditionResponse[]
  rhs?: ValueResponse
}
type TierGroup = {
  createdAt?: string
  downgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
  id?: string
  loyaltyProgramId?: string
  name?: string
  tierOrder?: string[]
  updatedAt?: string
  upgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
  upgradeSchedule?: {
    strategy?: string
    durationValue?: number
    durationUnit?: 'day' | 'week' | 'month' | 'year'
    durationModifier?: 'start_of_period' | 'end_of_period'
    scheduledDate?: string
  }
  downgradeSchedule?: {
    strategy?: string
    durationValue?: number
    durationUnit?: 'day' | 'week' | 'month' | 'year'
    durationModifier?: 'start_of_period' | 'end_of_period'
    scheduledDate?: string
  }
}
type Tier = {
  accessConditions?: {
    balanceDefinitionId?: string
    createdAt?: string
    minimumValue?: number
    updatedAt?: string
  }[]
  createdAt?: string
  groupId?: string
  imageRef?: string
  loyaltyProgramId?: string
  name?: string
  tierId?: string
  tierRewards?: { createdAt?: string; rewardId?: string; updatedAt?: string }[]
  updatedAt?: string
}
type WalletPassInstallUrl = { url: string }
type WalletPassRedeemRequest = {
  amountSpent?: number
  customData?: { [key: string]: any }
  eventTag?: string
  location?: string
}
type WalletPassRedeemResponse = { message: string; success: boolean }
type AutomationWorkflowDefinition = {
  id: bigint
  name: string
  description?: string
  version: string
  status: 'active' | 'pause' | 'inactive'
  editor?: string
  editor_url?: string
  triggers: {
    id?: number
    type?: string
    source?: string
    reentry?: { allowed?: boolean; delay?: string }
    event_name?: string
    lists?: { [key: string]: unknown }[]
    segment?: { [key: string]: unknown }
    schedule?: { [key: string]: unknown }
    attribute?: string
    when?: string
    offset?: { [key: string]: unknown }
    incomplete?: boolean
  }[]
  steps: { id: number; type: string; next: number | null }[]
}
type AutomationWorkflowEditable = {
  version: string
  request: { [key: string]: unknown }
  templates: {
    [key: string]: {
      template_id?: bigint
      name?: string
      subject?: string
      source_template_id?: number
    }
  }
  unsupported: { kind?: string; id?: number; type?: string; reason?: string }[]
  preserved: {
    conditions?: { kind?: 'exit' | 'reset'; id?: number; type?: string }[]
    settings?: { path?: string; id?: number; fields?: string[] }[]
  }
}
type AutomationChannelMetrics = {
  sent?: number
  delivered?: number
  deliverability_rate?: number | null
  opens?: number | null
  unique_opens?: number | null
  open_rate?: number | null
  clicks?: number | null
  unique_clicks?: number | null
  click_through_rate?: number | null
  click_to_open_rate?: number | null
  soft_bounces?: number | null
  hard_bounces?: number | null
  unsubscribes?: number | null
  unsubscribe_rate?: number | null
  spam_complaints?: number | null
  spam_complaint_rate?: number | null
  untrackable_contacts?: number | null
}
type AutomationWorkflowMetrics = {
  id?: bigint
  name?: string
  status?: 'active' | 'pause' | 'inactive'
  date_range?: { period?: string; from?: string; to?: string }
  throughput?: {
    started?: number
    finished?: number
    suspended?: number
    active_now?: { count?: number; as_of?: string }
    entry_breakdown?: { through_displayed_triggers?: number; through_deleted_triggers?: number }
  }
  conversions?: {
    currency?: string
    events?: { id?: number; name?: string; count?: number; revenue?: number }[]
  } | null
  channels?: { [key: string]: AutomationChannelMetrics }
  steps?: {
    id?: number
    type?: string
    channel?: string | null
    contacts?: number
    metrics?: AutomationChannelMetrics | null
  }[]
}
type GetExtendedCampaignOverview = {
  attachmentFile?: string
  abTesting?: boolean
  id: bigint
  name: string
  previewText?: string
  scheduledAt?: string
  sendAtBestTime?: boolean
  splitRule?: number
  status:
    | 'draft'
    | 'sent'
    | 'archive'
    | 'queued'
    | 'suspended'
    | 'in_process'
    | 'in_review'
    | 'cancelling'
    | 'cancelled'
  subject?: string
  subjectA?: string
  subjectB?: string
  type: 'classic' | 'trigger'
  winnerCriteria?: string
  winnerDelay?: number
} & {
  attachmentUrl?: string
  createdAt: string
  emailExpirationDate?: { duration?: bigint; unit?: 'days' | 'weeks' | 'months' }
  footer: string
  header: string
  htmlContent: string
  inlineImageActivation?: boolean
  mirrorActive?: boolean
  modifiedAt: string
  recurring?: boolean
  replyTo: string
  returnBounce?: bigint
  sender: { email?: string; id?: bigint; name?: string }
  sentDate?: string
  shareLink?: string
  tag?: string
  tags?: string[]
  testSent: boolean
  toField?: string
  utmCampaignValue?: string
  utmContent?: string
  utmID?: bigint
  utmId?: string
  utmMedium?: string
  utmSource?: string
  utmTerm?: string
}
type GetCampaignRecipients = {
  excludedSegments?: bigint[]
  exclusionLists: bigint[]
  lists: bigint[]
  segments?: bigint[]
}
type GetDeviceBrowserStats = {
  clickers: bigint
  uniqueClicks: bigint
  uniqueViews: bigint
  viewed: bigint
}
type GetExtendedCampaignStats = {
  campaignStats: GetCampaignStats[]
  globalStats: GetCampaignStats
  linksStats: { [key: string]: bigint }
  mirrorClick: bigint
  remaining: bigint
  statsByBrowser?: { [key: string]: GetDeviceBrowserStats }
  statsByDevice?: {
    desktop?: { [key: string]: GetDeviceBrowserStats }
    mobile?: { [key: string]: GetDeviceBrowserStats }
    tablet?: { [key: string]: GetDeviceBrowserStats }
    unknown?: { [key: string]: GetDeviceBrowserStats }
  }
  statsByDomain?: { [key: string]: GetCampaignStats }
}
type AbTestVersionClicks = { clickRate: string; clicksCount: bigint; link: string }[]
type AbTestVersionStats = { 'Version A': string; 'Version B': string }
type SendReport = {
  email: { body: string; to: string[] }
  language?: 'fr' | 'es' | 'pt' | 'it' | 'de' | 'en'
}
type SendTestEmail = { emailTo?: string[] }
type PostSendFailed = {
  blackListedEmails?: string[]
  code: string
  message: string
  unexistingEmails?: string[]
  withoutListEmails?: string[]
}
type UpdateCampaignStatus = {
  status?:
    | 'suspended'
    | 'archive'
    | 'darchive'
    | 'sent'
    | 'queued'
    | 'replicate'
    | 'replicateTemplate'
    | 'cancel'
    | 'draft'
}
type GetSmsCampaignOverview = {
  content: string
  createdAt: string
  id: bigint
  modifiedAt: string
  name: string
  organisationPrefix?: string
  scheduledAt?: string
  sender: string
  sentDate?: string
  status: 'draft' | 'sent' | 'archive' | 'queued' | 'suspended' | 'inProcess'
  unsubscribeInstruction?: string
}
type GetSmsCampaignStats = {
  answered: bigint
  delivered: bigint
  hardBounces: bigint
  processing: bigint
  sent: bigint
  softBounces: bigint
  unsubscriptions: bigint
}
type WhatsappCampStats = {
  delivered: number
  notSent: number
  read: number
  sent: number
  unsubscribe: number
}
type VariablesItems = { datatype?: string; default?: string; name?: string }
type Company = {
  attributes?: { [key: string]: unknown }
  id?: string
  linkedContactsIds?: number[]
  linkedDealsIds?: string[]
}
type Deal = {
  id?: string
  attributes?: { [key: string]: unknown }
  linkedContactsIds?: number[]
  linkedCompaniesIds?: string[]
}
type FileData = {
  id?: string
  name?: string
  authorId?: string
  contactId?: bigint
  dealId?: string
  companyId?: string
  size?: bigint
  createdAt?: string
}
type Note = {
  id?: string
  text: string
  contactIds?: number[]
  companyIds?: string[]
  dealIds?: string[]
  authorId?: { [key: string]: unknown }
  createdAt?: string
  updatedAt?: string
}
type NoteData = { companyIds?: string[]; contactIds?: number[]; dealIds?: string[]; text: string }
type Pipeline = {
  pipeline?: string
  pipeline_name?: string
  stages?: { id?: string; name?: string }[]
}
type Pipelines = Pipeline[]
type Task = {
  id?: string
  taskTypeId: string
  name: string
  companiesIds?: string[]
  dealsIds?: string[]
  contactsIds?: number[]
  assignToId?: string
  date: string
  notes?: string
  done?: boolean
  createdAt?: string
  updatedAt?: string
}
type TaskReminder = {
  types: ('email' | 'push')[]
  unit: 'minutes' | 'hours' | 'weeks' | 'days'
  value: number
}
type GetSmtpTemplateOverview = {
  createdAt: string
  doiTemplate?: boolean
  htmlContent: string
  id: bigint
  isActive: boolean
  modifiedAt: string
  name: string
  replyTo: string
  sender: { email?: string; id?: string; name?: string }
  subject: string
  tag: string
  testSent: boolean
  toField: string
  customTemplateId?: string
}
type SendTransacSms = {
  organisationPrefix?: string
  recipient: string
  sender: string
  tag?: string | string[]
  type?: 'transactional' | 'marketing'
  unicodeEnabled?: boolean
  webUrl?: string
  params?: { [key: string]: any }
} & ({ templateId: number; content?: any } | { content: string; templateId?: any })
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/account': {
      $get:
        | {
            input: {}
            output: ({
              organization_id: string
              user_id: number
              enterprise: boolean
              companyName: string
              email: string
              firstName: string
              lastName: string
            } & {
              address?: { city: string; country: string; street: string; zipCode: string }
            }) & {
              marketingAutomation?: { enabled: boolean; key?: string }
              plan: {
                credits: number
                creditsType: 'sendLimit'
                endDate?: string
                startDate?: string
                type: 'payAsYouGo' | 'free' | 'subscription' | 'sms'
              }[]
              planVerticals?: {
                planCategory: 'Marketing' | 'Chat' | 'CRM'
                planType: string
                name: string
                status: 'active' | 'inactive'
                startDate?: string
                endDate?: string
                users?: { purchasedSeats: string; usedSeats: string }
                credits?: string
              }[]
              relay: { data: { port: number; relay: string; userName: string }; enabled: boolean }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/branding/account/website': {
      $put:
        | {
            input: { json: { website: string } }
            output: { message?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { website: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/branding/brand': {
      $get: {
        input: {}
        output: {
          website?: string
          branding?: {
            name?: string
            domain?: string
            description?: string
            logo?: string
            colors?: string[]
            fonts?: {
              name?: string
              role?: 'paragraph' | 'headings'
              type?: 'standard' | 'webfont' | 'custom'
              fallback?: string
              id?: string
            }[]
            socialMediaLinks?: {
              id?: string
              name?: string
              url?: string
              title?: string
              thumbnailUrl?: string
            }[]
            socialMediaIcons?: { id?: string; title?: string; thumbnailUrl?: string }[]
            fetched?: boolean
            updatedAt?: string
          }
        }
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: {
              json: {
                partialUpdateField?: 'logo' | 'colors' | 'socialMediaLinks' | 'fonts'
                logo?: string
                colors?: string[]
                fonts?: {
                  name: string
                  role: 'paragraph' | 'headings'
                  type: 'standard' | 'webfont' | 'custom'
                  fallback?: string
                  id?: string
                }[]
                socialMediaLinks?: { id?: string; name: string; url: string }[]
              }
            }
            output: { message?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                partialUpdateField?: 'logo' | 'colors' | 'socialMediaLinks' | 'fonts'
                logo?: string
                colors?: string[]
                fonts?: {
                  name: string
                  role: 'paragraph' | 'headings'
                  type: 'standard' | 'webfont' | 'custom'
                  fallback?: string
                  id?: string
                }[]
                socialMediaLinks?: { id?: string; name: string; url: string }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/branding/brand-fetch': {
      $post:
        | {
            input: { json: { website: string } }
            output: { domain?: string; branding?: { [key: string]: unknown } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { website: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/branding/social-icons': {
      $get: {
        input: {}
        output: { socialMediaIcons?: { id?: string; title?: string; thumbnailUrl?: string }[] }
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { json: { id?: string; title: string; thumbnailUrl: string } }
            output: { id?: string; title?: string; thumbnailUrl?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { id?: string; title: string; thumbnailUrl: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/group': {
      $post:
        | {
            input: { json: { groupName: string; subAccountIds?: bigint[] } }
            output: { id?: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { groupName: string; subAccountIds?: bigint[] } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/group/unlink/:groupId/subAccounts': {
      $put:
        | {
            input: { param: { groupId: string } } & { json: { subAccountIds: bigint[] } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: string } } & { json: { subAccountIds: bigint[] } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/group/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
      $get:
        | {
            input: { param: { id: string } }
            output: {
              group?: { createdAt?: string; groupName?: string; id?: string }
              'sub-accounts'?: { companyName?: string; createdAt?: string; id?: bigint }[]
              users?: { email?: string; firstName?: string; lastName?: string }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
      $put:
        | {
            input: { param: { id: string } } & {
              json: { groupName?: string; subAccountIds?: bigint[] }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & {
              json: { groupName?: string; subAccountIds?: bigint[] }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/groups': {
      $get:
        | {
            input: {}
            output: { groupName?: string; id?: string }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: ErrorModel; outputFormat: 'json'; status: 400 }
    }
  } & {
    '/corporate/invited/users': {
      $get:
        | {
            input: { query: { type?: string; offset?: unknown; limit?: unknown } }
            output: {
              users?: {
                email: string
                feature_access: {
                  analytics?: string[]
                  api_keys?: string[]
                  apps_management?: string[]
                  create_sub_organizations?: string[]
                  manage_sub_organizations?: string[]
                  my_plan?: string[]
                  sub_organization_groups?: string[]
                  user_management?: string[]
                }
                groups: { id?: string; name?: string }
                is_owner: string
                status: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { type?: string; offset?: unknown; limit?: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/ip': {
      $get:
        | {
            input: {}
            output: { domain?: string; ip?: string; transactional?: boolean }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: ErrorModel; outputFormat: 'json'; status: 400 }
    }
  } & {
    '/corporate/masterAccount': {
      $get:
        | {
            input: {}
            output: {
              billingInfo?: {
                address?: {
                  countryCode?: string
                  locality?: string
                  postalCode?: string
                  stateCode?: string
                  streetAddress?: string
                }
                companyName?: string
                email?: string
                name?: { familyName?: string; givenName?: string }
              }
              companyName?: string
              currencyCode?: string
              email?: string
              id?: bigint
              planInfo?: {
                currencyCode?: string
                features?: {
                  name?: string
                  quantity?: bigint
                  quantityWithOverages?: bigint
                  remaining?: bigint
                  unitValue?: string
                  used?: bigint
                  usedOverages?: bigint
                }[]
                nextBillingAt?: bigint
                planPeriod?: 'month' | 'year'
                price?: number
                subAccounts?: number
              }
              timezone?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/ssoToken': {
      $post:
        | {
            input: { json: { email: string } }
            output: GetSsoToken
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { email: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { email: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/corporate/subAccount': {
      $get:
        | {
            input: { query: { offset: unknown; limit: unknown } }
            output: {
              count?: number
              subAccounts?: {
                active: boolean
                companyName: string
                createdAt: bigint
                groups: { id?: string; name?: string }[]
                id: bigint
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset: unknown; limit: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                companyName: string
                email: string
                groupIds?: string[]
                language?: 'en' | 'fr' | 'it' | 'es' | 'pt' | 'de'
                timezone?: string
              }
            }
            output: { id: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                companyName: string
                email: string
                groupIds?: string[]
                language?: 'en' | 'fr' | 'it' | 'es' | 'pt' | 'de'
                timezone?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/subAccount/ip/associate': {
      $post:
        | {
            input: { json: { ids: bigint[]; ip: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { ids: bigint[]; ip: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/subAccount/ip/dissociate': {
      $put:
        | {
            input: { json: { ids: bigint[]; ip: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { json: { ids: bigint[]; ip: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/subAccount/key': {
      $post:
        | {
            input: { json: { id: bigint; name: string } }
            output: { key: string; status: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { id: bigint; name: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/subAccount/ssoToken': {
      $post:
        | {
            input: {
              json: {
                email?: string
                id: bigint
                target?:
                  | 'automation'
                  | 'email_campaign'
                  | 'contacts'
                  | 'landing_pages'
                  | 'email_transactional'
                  | 'senders'
                  | 'sms_campaign'
                  | 'sms_transactional'
                url?: string
              }
            }
            output: GetSsoToken
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                email?: string
                id: bigint
                target?:
                  | 'automation'
                  | 'email_campaign'
                  | 'contacts'
                  | 'landing_pages'
                  | 'email_transactional'
                  | 'senders'
                  | 'sms_campaign'
                  | 'sms_transactional'
                url?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                email?: string
                id: bigint
                target?:
                  | 'automation'
                  | 'email_campaign'
                  | 'contacts'
                  | 'landing_pages'
                  | 'email_transactional'
                  | 'senders'
                  | 'sms_campaign'
                  | 'sms_transactional'
                url?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/corporate/subAccount/:id': {
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { id: unknown } }
            output: {
              companyName?: string
              email?: string
              groups?: { id?: string; name?: string }[]
              name?: string
              planInfo?: {
                credits?: {
                  emails?: { quantity?: bigint; remaining?: bigint }
                  externalFeeds?: { quantity?: bigint; remaining?: bigint }
                  sms?: { quantity?: bigint; remaining?: bigint }
                  whatsapp?: { quantity?: bigint; remaining?: bigint }
                  wpSubscribers?: { quantity?: bigint; remaining?: bigint }
                }
                features?: {
                  inbox?: { quantity?: bigint; remaining?: bigint }
                  landingPage?: { quantity?: bigint; remaining?: bigint }
                  salesUsers?: { quantity?: bigint; remaining?: bigint }
                  users?: { quantity?: bigint; remaining?: bigint }
                }
                planType?: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/subAccount/:id/applications/toggle': {
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: {
                analytics?: boolean
                automation?: boolean
                conversations?: boolean
                crm?: boolean
                'email-campaigns'?: boolean
                'facebook-ads'?: boolean
                inbox?: boolean
                'landing-pages'?: boolean
                meetings?: boolean
                'sms-campaigns'?: boolean
                'transactional-emails'?: boolean
                'transactional-sms'?: boolean
                'web-push'?: boolean
                whatsapp?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                analytics?: boolean
                automation?: boolean
                conversations?: boolean
                crm?: boolean
                'email-campaigns'?: boolean
                'facebook-ads'?: boolean
                inbox?: boolean
                'landing-pages'?: boolean
                meetings?: boolean
                'sms-campaigns'?: boolean
                'transactional-emails'?: boolean
                'transactional-sms'?: boolean
                'web-push'?: boolean
                whatsapp?: boolean
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                analytics?: boolean
                automation?: boolean
                conversations?: boolean
                crm?: boolean
                'email-campaigns'?: boolean
                'facebook-ads'?: boolean
                inbox?: boolean
                'landing-pages'?: boolean
                meetings?: boolean
                'sms-campaigns'?: boolean
                'transactional-emails'?: boolean
                'transactional-sms'?: boolean
                'web-push'?: boolean
                whatsapp?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/corporate/subAccount/:id/plan': {
      $put:
        | {
            input: { param: { id: unknown } } & {
              json: {
                credits?: {
                  email?: bigint
                  externalFeeds?: number
                  sms?: number
                  whatsapp?: number
                  wpSubscribers?: bigint
                }
                features?: {
                  inbox?: bigint
                  landingPage?: bigint
                  salesUsers?: bigint
                  users?: bigint
                }
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                credits?: {
                  email?: bigint
                  externalFeeds?: number
                  sms?: number
                  whatsapp?: number
                  wpSubscribers?: bigint
                }
                features?: {
                  inbox?: bigint
                  landingPage?: bigint
                  salesUsers?: bigint
                  users?: bigint
                }
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & {
              json: {
                credits?: {
                  email?: bigint
                  externalFeeds?: number
                  sms?: number
                  whatsapp?: number
                  wpSubscribers?: bigint
                }
                features?: {
                  inbox?: bigint
                  landingPage?: bigint
                  salesUsers?: bigint
                  users?: bigint
                }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/corporate/subAccounts/plan': {
      $put:
        | {
            input: {
              json: {
                credits?: {
                  email?: bigint
                  externalFeeds?: number
                  sms?: number
                  whatsapp?: number
                  wpSubscribers?: bigint
                }
                features?: { landingPage?: bigint; salesUsers?: bigint; users?: bigint }
                subAccountIds?: bigint[]
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: {
              json: {
                credits?: {
                  email?: bigint
                  externalFeeds?: number
                  sms?: number
                  whatsapp?: number
                  wpSubscribers?: bigint
                }
                features?: { landingPage?: bigint; salesUsers?: bigint; users?: bigint }
                subAccountIds?: bigint[]
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                credits?: {
                  email?: bigint
                  externalFeeds?: number
                  sms?: number
                  whatsapp?: number
                  wpSubscribers?: bigint
                }
                features?: { landingPage?: bigint; salesUsers?: bigint; users?: bigint }
                subAccountIds?: bigint[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/corporate/user/invitation/send': {
      $post:
        | {
            input: {
              json: {
                all_features_access: true | false
                email: string
                groupIds?: string[]
                privileges: {
                  feature?:
                    | 'my_plan'
                    | 'api'
                    | 'user_management'
                    | 'app_management'
                    | 'sub_organization_groups'
                    | 'create_sub_organizations'
                    | 'manage_sub_organizations'
                    | 'analytics'
                    | 'security'
                  permissions?: (
                    | 'all'
                    | 'none'
                    | 'create'
                    | 'edit_delete'
                    | 'download_data'
                    | 'create_alerts'
                  )[]
                }[]
              }
            }
            output: { id?: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                all_features_access: true | false
                email: string
                groupIds?: string[]
                privileges: {
                  feature?:
                    | 'my_plan'
                    | 'api'
                    | 'user_management'
                    | 'app_management'
                    | 'sub_organization_groups'
                    | 'create_sub_organizations'
                    | 'manage_sub_organizations'
                    | 'analytics'
                    | 'security'
                  permissions?: (
                    | 'all'
                    | 'none'
                    | 'create'
                    | 'edit_delete'
                    | 'download_data'
                    | 'create_alerts'
                  )[]
                }[]
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/user/invitation/:action/:email': {
      $put:
        | {
            input: { param: { action: 'resend' | 'cancel'; email: string } }
            output: { message?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { action: 'resend' | 'cancel'; email: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/user/revoke/:email': {
      $delete:
        | { input: { param: { email: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { email: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/corporate/user/:email/permissions': {
      $get:
        | {
            input: { param: { email: string } }
            output: {
              email: string
              feature_access: {
                analytics?: string[]
                api_keys?: string[]
                apps_management?: string[]
                create_sub_organizations?: string[]
                manage_sub_organizations?: string[]
                my_plan?: string[]
                sub_organization_groups?: string[]
                user_management?: string[]
              }
              groups: { id?: string; name?: string }[]
              status: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { email: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $put:
        | {
            input: { param: { email: string } } & {
              json: {
                all_features_access: true | false
                privileges: {
                  feature?:
                    | 'user_management'
                    | 'api'
                    | 'my_plan'
                    | 'apps_management'
                    | 'analytics'
                    | 'sub_organization_groups'
                    | 'create_sub_organizations'
                    | 'manage_sub_organizations'
                    | 'security'
                  permissions?: (
                    | 'all'
                    | 'none'
                    | 'create'
                    | 'edit_delete'
                    | 'create_alerts'
                    | 'download_data'
                    | 'my_looks'
                    | 'explore_create'
                  )[]
                }[]
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { email: string } } & {
              json: {
                all_features_access: true | false
                privileges: {
                  feature?:
                    | 'user_management'
                    | 'api'
                    | 'my_plan'
                    | 'apps_management'
                    | 'analytics'
                    | 'sub_organization_groups'
                    | 'create_sub_organizations'
                    | 'manage_sub_organizations'
                    | 'security'
                  permissions?: (
                    | 'all'
                    | 'none'
                    | 'create'
                    | 'edit_delete'
                    | 'create_alerts'
                    | 'download_data'
                    | 'my_looks'
                    | 'explore_create'
                  )[]
                }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/organization/activities': {
      $get:
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                email?: string
                limit?: unknown
                offset?: unknown
              }
            }
            output: {
              logs?: {
                action: string
                date: string
                user_agent: string
                user_email: string
                user_ip: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                email?: string
                limit?: unknown
                offset?: unknown
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/organization/invited/users': {
      $get:
        | {
            input: {}
            output: {
              users?: {
                email: string
                feature_access: { conversations?: string; crm?: string; marketing?: string }
                is_owner: string
                status: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/organization/roles': {
      $get:
        | {
            input: { query: { page?: unknown; limit?: unknown; search?: string } }
            output: {
              count: number
              current_page: number
              total_pages: number
              roles: {
                id: string
                name: string
                users_count: number
                vertical_access?: { [key: string]: string }
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; limit?: unknown; search?: string } }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { page?: unknown; limit?: unknown; search?: string } }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { json: CustomRoleRequest }
            output: { id: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CustomRoleRequest }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CustomRoleRequest }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CustomRoleRequest }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/organization/roles/:roleId': {
      $get:
        | {
            input: { param: { roleId: string } }
            output: {
              id: string
              name: string
              users_count: number
              privileges: { feature: string; permissions: string[] }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { roleId: string } }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { roleId: string } }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { roleId: string } }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { roleId: string } } & { json: CustomRoleRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { roleId: string } } & { json: CustomRoleRequest }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { roleId: string } } & { json: CustomRoleRequest }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { roleId: string } } & { json: CustomRoleRequest }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { roleId: string } } & { json: CustomRoleRequest }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 409
          }
      $delete:
        | { input: { param: { roleId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { roleId: string } }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { roleId: string } }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { roleId: string } }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { roleId: string } }
            output: { code: string; message: string; role_id?: string }
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/organization/user/invitation/revoke/:email': {
      $put:
        | {
            input: { param: { email: string } }
            output: { credit_notes?: string[]; status: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { email: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/user/invitation/send': {
      $post:
        | {
            input: { json: Inviteuser }
            output: { invoice_id?: string; status: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: Inviteuser }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/organization/user/invitation/:action/:email': {
      $put:
        | {
            input: { param: { action: 'resend' | 'cancel'; email: string } }
            output: { credit_notes?: string[]; status: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { action: 'resend' | 'cancel'; email: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/organization/user/update/permissions': {
      $post:
        | {
            input: { json: Inviteuser }
            output: { credit_notes?: string[]; invoice_id?: string; status: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: Inviteuser }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/organization/user/:email/permissions': {
      $get:
        | {
            input: { param: { email: string } }
            output: {
              email: string
              privileges: { feature: string; permissions: string[] }[]
              status: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { email: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/processes': {
      $get:
        | {
            input: { query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' } }
            output: {
              count: bigint
              processes: {
                id: bigint
                name:
                  | 'IMPORTUSER'
                  | 'SEARCH_EXPORT_USERS'
                  | 'TRANS-CALC'
                  | 'TRANS-GLOBAL-CALC'
                  | 'CAMPAIGN_PROCESSING'
                  | 'LIST_EXPORT'
                  | 'CONTACT_EXPORT'
                status: 'queued' | 'processing' | 'completed' | 'failed' | 'cancelled'
                info?: {
                  import?: {
                    invalid_emails?: string | null
                    duplicate_contact_id?: string | null
                    duplicate_ext_id?: string | null
                    duplicate_email_id?: string | null
                    duplicate_phone_id?: string | null
                    duplicate_whatsapp_id?: string | null
                    duplicate_landline_number_id?: string | null
                  }
                }
                export_url?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/processes/:processId': {
      $get:
        | {
            input: { param: { processId: unknown } }
            output: {
              id: bigint
              name:
                | 'IMPORTUSER'
                | 'SEARCH_EXPORT_USERS'
                | 'TRANS-CALC'
                | 'TRANS-GLOBAL-CALC'
                | 'CAMPAIGN_PROCESSING'
                | 'LIST_EXPORT'
                | 'CONTACT_EXPORT'
              status: 'queued' | 'processing' | 'completed' | 'failed' | 'cancelled'
              info?: {
                import?: {
                  invalid_emails?: string | null
                  duplicate_contact_id?: string | null
                  duplicate_ext_id?: string | null
                  duplicate_email_id?: string | null
                  duplicate_phone_id?: string | null
                  duplicate_whatsapp_id?: string | null
                  duplicate_landline_number_id?: string | null
                }
              }
              export_url?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { processId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { processId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/senders': {
      $get:
        | {
            input: { query: { ip?: string; domain?: string } }
            output: {
              senders?: {
                active: boolean
                email: string
                id: bigint
                ips: { domain: string; ip: string; weight: bigint }[]
                name: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { ip?: string; domain?: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                email: string
                ips?: { domain: string; ip: string; weight?: bigint }[]
                name: string
              }
            }
            output: { dkimError?: boolean; id: bigint; spfError?: boolean }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                email: string
                ips?: { domain: string; ip: string; weight?: bigint }[]
                name: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/senders/domains': {
      $get:
        | {
            input: {}
            output: {
              domains: {
                id: string
                domain_name: string
                authenticated: boolean
                verified: boolean
                ip?: string | null
                provider: string
                creator: { id: string; email: string; creationDate: string }
              }[]
              count: number
              current_page: number
              total_pages: number
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { json: { name: string } }
            output: {
              id: bigint
              domain_name: string
              domain_provider?: string
              message: string
              dns_records?: {
                brevo_code: { host_name: string; type: string; value: string; status: boolean }
                dkim_record: { host_name: string; type: string; value: string; status: boolean }
                dmarc_record: { host_name: string; type: string; value: string; status: boolean }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { name: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/senders/domains/:domainName': {
      $delete:
        | {
            input: { param: { domainName: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { domainName: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { domainName: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { domainName: string } }
            output: {
              domain: string
              verified: boolean
              authenticated: boolean
              dns_records: {
                brevo_code: { host_name: string; type: string; value: string; status: boolean }
                dkim_record: { host_name: string; type: string; value: string; status: boolean }
                dmarc_record: { host_name: string; type: string; value: string; status: boolean }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { domainName: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { domainName: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/senders/domains/:domainName/authenticate': {
      $put:
        | {
            input: { param: { domainName: string } }
            output: { domain_name: string; message: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { domainName: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { domainName: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/senders/ips': {
      $get:
        | {
            input: {}
            output: { ips: { id: bigint; active: boolean; domain: string; ip: string }[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/senders/:senderId': {
      $delete:
        | { input: { param: { senderId: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { senderId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { senderId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { senderId: unknown } } & {
              json: {
                email?: string
                ips?: { domain: string; ip: string; weight?: bigint }[]
                name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { senderId: unknown } } & {
              json: {
                email?: string
                ips?: { domain: string; ip: string; weight?: bigint }[]
                name?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { senderId: unknown } } & {
              json: {
                email?: string
                ips?: { domain: string; ip: string; weight?: bigint }[]
                name?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/senders/:senderId/ips': {
      $get:
        | {
            input: { param: { senderId: unknown } }
            output: { ips: { domain: string; id: bigint; ip: string; weight: bigint }[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { senderId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { senderId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/senders/:senderId/validate': {
      $put:
        | {
            input: { param: { senderId: unknown } } & { json: { otp: number } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { senderId: unknown } } & { json: { otp: number } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { senderId: unknown } } & { json: { otp: number } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/webhooks': {
      $get:
        | {
            input: {
              query: { type?: 'marketing' | 'transactional' | 'inbound'; sort?: 'asc' | 'desc' }
            }
            output: { webhooks: GetWebhook[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { type?: 'marketing' | 'transactional' | 'inbound'; sort?: 'asc' | 'desc' }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                auth?: { token?: string; type?: string }
                batched?: boolean
                channel?: 'email' | 'sms'
                description?: string
                domain?: string
                events?: (
                  | 'sent'
                  | 'hardBounce'
                  | 'softBounce'
                  | 'blocked'
                  | 'spam'
                  | 'delivered'
                  | 'request'
                  | 'click'
                  | 'invalid'
                  | 'deferred'
                  | 'opened'
                  | 'uniqueOpened'
                  | 'unsubscribed'
                  | 'listAddition'
                  | 'contactUpdated'
                  | 'contactDeleted'
                  | 'inboundEmailProcessed'
                  | 'reply'
                )[]
                headers?: { key?: string; value?: string }[]
                type?: 'transactional' | 'marketing' | 'inbound'
                url: string
              }
            }
            output: { id: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                auth?: { token?: string; type?: string }
                batched?: boolean
                channel?: 'email' | 'sms'
                description?: string
                domain?: string
                events?: (
                  | 'sent'
                  | 'hardBounce'
                  | 'softBounce'
                  | 'blocked'
                  | 'spam'
                  | 'delivered'
                  | 'request'
                  | 'click'
                  | 'invalid'
                  | 'deferred'
                  | 'opened'
                  | 'uniqueOpened'
                  | 'unsubscribed'
                  | 'listAddition'
                  | 'contactUpdated'
                  | 'contactDeleted'
                  | 'inboundEmailProcessed'
                  | 'reply'
                )[]
                headers?: { key?: string; value?: string }[]
                type?: 'transactional' | 'marketing' | 'inbound'
                url: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/webhooks/export': {
      $post:
        | {
            input: {
              json: {
                days?: number
                email?: string
                endDate?: string
                event:
                  | 'invalid_parameter'
                  | 'missing_parameter'
                  | 'hardBounce'
                  | 'softBounce'
                  | 'delivered'
                  | 'spam'
                  | 'request'
                  | 'opened'
                  | 'click'
                  | 'invalid'
                  | 'deferred'
                  | 'blocked'
                  | 'unsubscribed'
                  | 'error'
                  | 'uniqueOpened'
                  | 'loadedByProxy'
                  | 'allEvents'
                messageId?: string
                notifyURL: string
                sort?: string
                startDate?: string
                type: 'transactional' | 'marketing'
                webhookId?: number
              }
            }
            output: { processId: bigint }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                days?: number
                email?: string
                endDate?: string
                event:
                  | 'invalid_parameter'
                  | 'missing_parameter'
                  | 'hardBounce'
                  | 'softBounce'
                  | 'delivered'
                  | 'spam'
                  | 'request'
                  | 'opened'
                  | 'click'
                  | 'invalid'
                  | 'deferred'
                  | 'blocked'
                  | 'unsubscribed'
                  | 'error'
                  | 'uniqueOpened'
                  | 'loadedByProxy'
                  | 'allEvents'
                messageId?: string
                notifyURL: string
                sort?: string
                startDate?: string
                type: 'transactional' | 'marketing'
                webhookId?: number
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/webhooks/:webhookId': {
      $delete:
        | {
            input: { param: { webhookId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { webhookId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { webhookId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { webhookId: unknown } }
            output: GetWebhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhookId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { webhookId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { webhookId: unknown } } & {
              json: {
                auth?: { token?: string; type?: string }
                batched?: boolean
                description?: string
                domain?: string
                events?: (
                  | 'sent'
                  | 'hardBounce'
                  | 'softBounce'
                  | 'blocked'
                  | 'spam'
                  | 'delivered'
                  | 'request'
                  | 'click'
                  | 'invalid'
                  | 'deferred'
                  | 'opened'
                  | 'uniqueOpened'
                  | 'unsubscribed'
                  | 'listAddition'
                  | 'contactUpdated'
                  | 'contactDeleted'
                  | 'inboundEmailProcessed'
                  | 'reply'
                )[]
                headers?: { key?: string; value?: string }[]
                url?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { webhookId: unknown } } & {
              json: {
                auth?: { token?: string; type?: string }
                batched?: boolean
                description?: string
                domain?: string
                events?: (
                  | 'sent'
                  | 'hardBounce'
                  | 'softBounce'
                  | 'blocked'
                  | 'spam'
                  | 'delivered'
                  | 'request'
                  | 'click'
                  | 'invalid'
                  | 'deferred'
                  | 'opened'
                  | 'uniqueOpened'
                  | 'unsubscribed'
                  | 'listAddition'
                  | 'contactUpdated'
                  | 'contactDeleted'
                  | 'inboundEmailProcessed'
                  | 'reply'
                )[]
                headers?: { key?: string; value?: string }[]
                url?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { webhookId: unknown } } & {
              json: {
                auth?: { token?: string; type?: string }
                batched?: boolean
                description?: string
                domain?: string
                events?: (
                  | 'sent'
                  | 'hardBounce'
                  | 'softBounce'
                  | 'blocked'
                  | 'spam'
                  | 'delivered'
                  | 'request'
                  | 'click'
                  | 'invalid'
                  | 'deferred'
                  | 'opened'
                  | 'uniqueOpened'
                  | 'unsubscribed'
                  | 'listAddition'
                  | 'contactUpdated'
                  | 'contactDeleted'
                  | 'inboundEmailProcessed'
                  | 'reply'
                )[]
                headers?: { key?: string; value?: string }[]
                url?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/feeds': {
      $get:
        | {
            input: {
              query: {
                search?: string
                startDate?: string
                endDate?: string
                sort?: 'asc' | 'desc'
                authType?: 'basic' | 'token' | 'noAuth'
                limit?: unknown
                offset?: unknown
              }
            }
            output: {
              count: number
              feeds: {
                id: string
                name: string
                url: string
                authType: 'basic' | 'token' | 'noAuth'
                username?: string
                password?: string
                token?: string
                maxRetries: number
                cache: boolean
                headers?: { name: string; value: string }[] | null
                createdAt: string
                modifiedAt: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                search?: string
                startDate?: string
                endDate?: string
                sort?: 'asc' | 'desc'
                authType?: 'basic' | 'token' | 'noAuth'
                limit?: unknown
                offset?: unknown
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                search?: string
                startDate?: string
                endDate?: string
                sort?: 'asc' | 'desc'
                authType?: 'basic' | 'token' | 'noAuth'
                limit?: unknown
                offset?: unknown
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: {
              json: {
                name: string
                url: string
                authType?: 'basic' | 'token' | 'noAuth'
                username?: string
                password?: string
                token?: string
                maxRetries?: number
                cache?: boolean
                headers?: { name: string; value: string }[]
              }
            }
            output: { id: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                url: string
                authType?: 'basic' | 'token' | 'noAuth'
                username?: string
                password?: string
                token?: string
                maxRetries?: number
                cache?: boolean
                headers?: { name: string; value: string }[]
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/feeds/:uuid': {
      $delete:
        | { input: { param: { uuid: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { uuid: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uuid: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { uuid: string } }
            output: {
              id: string
              name: string
              url: string
              authType: 'basic' | 'token' | 'noAuth'
              username?: string | null
              password?: string | null
              token?: string | null
              headers?: { name: string; value: string }[] | null
              maxRetries: number
              cache: boolean
              createdAt: string
              modifiedAt: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uuid: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uuid: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { uuid: string } } & {
              json: {
                name?: string
                url?: string
                authType?: 'basic' | 'token' | 'noAuth'
                username?: string
                password?: string
                token?: string
                headers?: { name: string; value: string }[]
                maxRetries?: number
                cache?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                name?: string
                url?: string
                authType?: 'basic' | 'token' | 'noAuth'
                username?: string
                password?: string
                token?: string
                headers?: { name: string; value: string }[]
                maxRetries?: number
                cache?: boolean
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uuid: string } } & {
              json: {
                name?: string
                url?: string
                authType?: 'basic' | 'token' | 'noAuth'
                username?: string
                password?: string
                token?: string
                headers?: { name: string; value: string }[]
                maxRetries?: number
                cache?: boolean
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/objects/:object_type/batch/upsert': {
      $post:
        | {
            input: { param: { object_type: string } } & {
              json: {
                records: {
                  associations?: {
                    object_type: string
                    action?: 'link' | 'unlink'
                    records: { identifiers?: { ext_id?: string; id?: number } }[]
                  }[]
                  attributes?: { [key: string]: unknown }
                  identifiers?: { ext_id?: string; id?: number }
                }[]
              }
            }
            output: { message?: string; processId?: bigint }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { object_type: string } } & {
              json: {
                records: {
                  associations?: {
                    object_type: string
                    action?: 'link' | 'unlink'
                    records: { identifiers?: { ext_id?: string; id?: number } }[]
                  }[]
                  attributes?: { [key: string]: unknown }
                  identifiers?: { ext_id?: string; id?: number }
                }[]
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { object_type: string } } & {
              json: {
                records: {
                  associations?: {
                    object_type: string
                    action?: 'link' | 'unlink'
                    records: { identifiers?: { ext_id?: string; id?: number } }[]
                  }[]
                  attributes?: { [key: string]: unknown }
                  identifiers?: { ext_id?: string; id?: number }
                }[]
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { object_type: string } } & {
              json: {
                records: {
                  associations?: {
                    object_type: string
                    action?: 'link' | 'unlink'
                    records: { identifiers?: { ext_id?: string; id?: number } }[]
                  }[]
                  attributes?: { [key: string]: unknown }
                  identifiers?: { ext_id?: string; id?: number }
                }[]
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { object_type: string } } & {
              json: {
                records: {
                  associations?: {
                    object_type: string
                    action?: 'link' | 'unlink'
                    records: { identifiers?: { ext_id?: string; id?: number } }[]
                  }[]
                  attributes?: { [key: string]: unknown }
                  identifiers?: { ext_id?: string; id?: number }
                }[]
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/objects/:object_type/records': {
      $get:
        | {
            input: { param: { object_type: string } } & {
              query: {
                limit: unknown
                page_num: unknown
                sort?: 'asc' | 'desc'
                association?: 'true' | 'false'
              }
            }
            output: {
              count?: bigint
              records?: {
                associations?: (
                  | {
                      object_type?: string
                      records?: (
                        | { identifiers?: { id?: number } }
                        | { identifiers?: { id?: number } }
                      )[]
                    }
                  | {
                      object_type?: string
                      records?: (
                        | { identifiers?: { id?: number } }
                        | { identifiers?: { id?: number } }
                      )[]
                    }
                )[]
                attributes?: { [key: string]: unknown }
                createdAt?: string
                identifiers?: { ext_id?: string; id?: number }
                updatedAt?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { object_type: string } } & {
              query: {
                limit: unknown
                page_num: unknown
                sort?: 'asc' | 'desc'
                association?: 'true' | 'false'
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { object_type: string } } & {
              query: {
                limit: unknown
                page_num: unknown
                sort?: 'asc' | 'desc'
                association?: 'true' | 'false'
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { object_type: string } } & {
              query: {
                limit: unknown
                page_num: unknown
                sort?: 'asc' | 'desc'
                association?: 'true' | 'false'
              }
            }
            output: {}
            outputFormat: string
            status: 424
          }
        | {
            input: { param: { object_type: string } } & {
              query: {
                limit: unknown
                page_num: unknown
                sort?: 'asc' | 'desc'
                association?: 'true' | 'false'
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/objects/:object_type/batch/delete': {
      $post:
        | {
            input: { param: { object_type: string } } & {
              json: { identifiers?: { ids: number[] } | { ext_ids: string[] } }
            }
            output: { processId?: bigint; message?: string }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { object_type: string } } & {
              json: { identifiers?: { ids: number[] } | { ext_ids: string[] } }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { object_type: string } } & {
              json: { identifiers?: { ids: number[] } | { ext_ids: string[] } }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { object_type: string } } & {
              json: { identifiers?: { ids: number[] } | { ext_ids: string[] } }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/objects/:object_type/associated-records': {
      $get:
        | {
            input: { param: { object_type: string } } & {
              query: {
                id?: unknown
                ext_id?: string
                email?: string
                sms?: string
                type?: unknown
                offset?: unknown
              }
            }
            output: {
              has_more?: boolean
              items?: {
                object?: {
                  attributes?: { [key: string]: unknown }
                  created_at?: string
                  ext_id?: string
                  id?: bigint
                  updated_at?: string
                }
                type?: string
              }[]
              offset?: bigint
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { object_type: string } } & {
              query: {
                id?: unknown
                ext_id?: string
                email?: string
                sms?: string
                type?: unknown
                offset?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { object_type: string } } & {
              query: {
                id?: unknown
                ext_id?: string
                email?: string
                sms?: string
                type?: unknown
                offset?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { object_type: string } } & {
              query: {
                id?: unknown
                ext_id?: string
                email?: string
                sms?: string
                type?: unknown
                offset?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/contacts': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                modifiedSince?: string
                createdSince?: string
                sort?: 'asc' | 'desc'
                ids?: unknown
                segmentId?: unknown
                listIds?: unknown
                filter?: string
              }
            }
            output: GetContacts
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                modifiedSince?: string
                createdSince?: string
                sort?: 'asc' | 'desc'
                ids?: unknown
                segmentId?: unknown
                listIds?: unknown
                filter?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                modifiedSince?: string
                createdSince?: string
                sort?: 'asc' | 'desc'
                ids?: unknown
                segmentId?: unknown
                listIds?: unknown
                filter?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 429
          }
      $post:
        | {
            input: {
              json: {
                attributes?: { [key: string]: number | string | boolean | string[] }
                email?: string
                emailBlacklisted?: boolean
                ext_id?: string
                listIds?: bigint[]
                smsBlacklisted?: boolean
                smtpBlacklistSender?: string[]
                updateEnabled?: boolean
                forceMerge?: boolean
                getId?: boolean
              }
            }
            output: { id?: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                attributes?: { [key: string]: number | string | boolean | string[] }
                email?: string
                emailBlacklisted?: boolean
                ext_id?: string
                listIds?: bigint[]
                smsBlacklisted?: boolean
                smtpBlacklistSender?: string[]
                updateEnabled?: boolean
                forceMerge?: boolean
                getId?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              json: {
                attributes?: { [key: string]: number | string | boolean | string[] }
                email?: string
                emailBlacklisted?: boolean
                ext_id?: string
                listIds?: bigint[]
                smsBlacklisted?: boolean
                smtpBlacklistSender?: string[]
                updateEnabled?: boolean
                forceMerge?: boolean
                getId?: boolean
              }
            }
            output: ContactErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                attributes?: { [key: string]: number | string | boolean | string[] }
                email?: string
                emailBlacklisted?: boolean
                ext_id?: string
                listIds?: bigint[]
                smsBlacklisted?: boolean
                smtpBlacklistSender?: string[]
                updateEnabled?: boolean
                forceMerge?: boolean
                getId?: boolean
              }
            }
            output: ContactErrorModel
            outputFormat: 'json'
            status: 425
          }
    }
  } & {
    '/contacts/attributes': {
      $get:
        | {
            input: {}
            output: {
              attributes: {
                calculatedValue?: string
                category: 'normal' | 'transactional' | 'category' | 'calculated' | 'global'
                enumeration?: { label: string; value: bigint; valueStr: string }[]
                multiCategoryOptions?: string[]
                name: string
                type?: 'text' | 'date' | 'float' | 'id' | 'boolean' | 'multiple-choice' | 'user'
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/contacts/attributes/:attributeCategory/:attributeName': {
      $delete:
        | {
            input: {
              param: {
                attributeCategory: 'normal' | 'transactional' | 'category' | 'calculated' | 'global'
                attributeName: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                attributeCategory: 'normal' | 'transactional' | 'category' | 'calculated' | 'global'
                attributeName: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                attributeCategory: 'normal' | 'transactional' | 'category' | 'calculated' | 'global'
                attributeName: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: {
              param: {
                attributeCategory: 'normal' | 'transactional' | 'category' | 'calculated' | 'global'
                attributeName: string
              }
            } & {
              json: {
                enumeration?: { label: string; value: number }[]
                isRecurring?: boolean
                multiCategoryOptions?: string[]
                type?:
                  | 'text'
                  | 'date'
                  | 'float'
                  | 'boolean'
                  | 'id'
                  | 'category'
                  | 'multiple-choice'
                  | 'user'
                value?: string
              }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: {
              param: {
                attributeCategory: 'normal' | 'transactional' | 'category' | 'calculated' | 'global'
                attributeName: string
              }
            } & {
              json: {
                enumeration?: { label: string; value: number }[]
                isRecurring?: boolean
                multiCategoryOptions?: string[]
                type?:
                  | 'text'
                  | 'date'
                  | 'float'
                  | 'boolean'
                  | 'id'
                  | 'category'
                  | 'multiple-choice'
                  | 'user'
                value?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $put:
        | {
            input: {
              param: {
                attributeCategory: 'category' | 'calculated' | 'global' | 'normal'
                attributeName: string
              }
            } & {
              json: {
                enumeration?: { label: string; value: number }[]
                multiCategoryOptions?: string[]
                value?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                attributeCategory: 'category' | 'calculated' | 'global' | 'normal'
                attributeName: string
              }
            } & {
              json: {
                enumeration?: { label: string; value: number }[]
                multiCategoryOptions?: string[]
                value?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                attributeCategory: 'category' | 'calculated' | 'global' | 'normal'
                attributeName: string
              }
            } & {
              json: {
                enumeration?: { label: string; value: number }[]
                multiCategoryOptions?: string[]
                value?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/contacts/attributes/:attributeType/:multipleChoiceAttribute/:multipleChoiceAttributeOption': {
      $delete:
        | {
            input: {
              param: {
                attributeType: 'multiple-choice'
                multipleChoiceAttribute: string
                multipleChoiceAttributeOption: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                attributeType: 'multiple-choice'
                multipleChoiceAttribute: string
                multipleChoiceAttributeOption: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                attributeType: 'multiple-choice'
                multipleChoiceAttribute: string
                multipleChoiceAttributeOption: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/contacts/batch': {
      $post:
        | {
            input: {
              json: {
                contacts?: {
                  attributes?: { [key: string]: any }
                  email?: string
                  emailBlacklisted?: boolean
                  ext_id?: string
                  id?: bigint
                  listIds?: bigint[]
                  sms?: string
                  smsBlacklisted?: boolean
                  smtpBlacklistSender?: string[]
                  unlinkListIds?: bigint[]
                }[]
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              json: {
                contacts?: {
                  attributes?: { [key: string]: any }
                  email?: string
                  emailBlacklisted?: boolean
                  ext_id?: string
                  id?: bigint
                  listIds?: bigint[]
                  sms?: string
                  smsBlacklisted?: boolean
                  smtpBlacklistSender?: string[]
                  unlinkListIds?: bigint[]
                }[]
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/contacts/doubleOptinConfirmation': {
      $post:
        | {
            input: {
              json: {
                attributes?: { [key: string]: number | string | boolean | string[] }
                contactPixelTrackingConsent?: boolean
                email: string
                excludeListIds?: bigint[]
                includeListIds: bigint[]
                redirectionUrl: string
                templateId: bigint
              }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: {
              json: {
                attributes?: { [key: string]: number | string | boolean | string[] }
                contactPixelTrackingConsent?: boolean
                email: string
                excludeListIds?: bigint[]
                includeListIds: bigint[]
                redirectionUrl: string
                templateId: bigint
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              json: {
                attributes?: { [key: string]: number | string | boolean | string[] }
                contactPixelTrackingConsent?: boolean
                email: string
                excludeListIds?: bigint[]
                includeListIds: bigint[]
                redirectionUrl: string
                templateId: bigint
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/contacts/export': {
      $post:
        | {
            input: {
              json: {
                customContactFilter: {
                  actionForContacts?:
                    | 'allContacts'
                    | 'subscribed'
                    | 'unsubscribed'
                    | 'unsubscribedPerList'
                  actionForEmailCampaigns?:
                    | 'openers'
                    | 'nonOpeners'
                    | 'clickers'
                    | 'nonClickers'
                    | 'unsubscribed'
                    | 'hardBounces'
                    | 'softBounces'
                  actionForSmsCampaigns?: 'hardBounces' | 'softBounces' | 'unsubscribed'
                  createdSince?: string
                  emailCampaignId?: bigint
                  listId?: bigint
                  modifiedSince?: string
                  segmentId?: bigint
                  smsCampaignId?: bigint
                }
                disableNotification?: boolean
                exportAttributes?: string[]
                exportMandatoryAttributes?: boolean
                exportMetadata?: string[]
                exportDateInUTC?: boolean
                exportSubscriptionStatus?: string[]
                notifyUrl?: string
              }
            }
            output: { processId: bigint }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                customContactFilter: {
                  actionForContacts?:
                    | 'allContacts'
                    | 'subscribed'
                    | 'unsubscribed'
                    | 'unsubscribedPerList'
                  actionForEmailCampaigns?:
                    | 'openers'
                    | 'nonOpeners'
                    | 'clickers'
                    | 'nonClickers'
                    | 'unsubscribed'
                    | 'hardBounces'
                    | 'softBounces'
                  actionForSmsCampaigns?: 'hardBounces' | 'softBounces' | 'unsubscribed'
                  createdSince?: string
                  emailCampaignId?: bigint
                  listId?: bigint
                  modifiedSince?: string
                  segmentId?: bigint
                  smsCampaignId?: bigint
                }
                disableNotification?: boolean
                exportAttributes?: string[]
                exportMandatoryAttributes?: boolean
                exportMetadata?: string[]
                exportDateInUTC?: boolean
                exportSubscriptionStatus?: string[]
                notifyUrl?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                customContactFilter: {
                  actionForContacts?:
                    | 'allContacts'
                    | 'subscribed'
                    | 'unsubscribed'
                    | 'unsubscribedPerList'
                  actionForEmailCampaigns?:
                    | 'openers'
                    | 'nonOpeners'
                    | 'clickers'
                    | 'nonClickers'
                    | 'unsubscribed'
                    | 'hardBounces'
                    | 'softBounces'
                  actionForSmsCampaigns?: 'hardBounces' | 'softBounces' | 'unsubscribed'
                  createdSince?: string
                  emailCampaignId?: bigint
                  listId?: bigint
                  modifiedSince?: string
                  segmentId?: bigint
                  smsCampaignId?: bigint
                }
                disableNotification?: boolean
                exportAttributes?: string[]
                exportMandatoryAttributes?: boolean
                exportMetadata?: string[]
                exportDateInUTC?: boolean
                exportSubscriptionStatus?: string[]
                notifyUrl?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/contacts/folders': {
      $get:
        | {
            input: { query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' } }
            output: { count?: bigint; folders?: GetFolder[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { json: CreateUpdateFolder }
            output: { id: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateUpdateFolder }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/contacts/folders/:folderId': {
      $delete:
        | { input: { param: { folderId: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { folderId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folderId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { folderId: unknown } }
            output: GetFolder
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folderId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folderId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { folderId: unknown } } & { json: CreateUpdateFolder }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { folderId: unknown } } & { json: CreateUpdateFolder }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folderId: unknown } } & { json: CreateUpdateFolder }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/contacts/folders/:folderId/lists': {
      $get:
        | {
            input: { param: { folderId: unknown } } & {
              query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' }
            }
            output: { count?: bigint; lists?: GetList[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folderId: unknown } } & {
              query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folderId: unknown } } & {
              query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/contacts/import': {
      $post:
        | {
            input: {
              json: {
                disableNotification?: boolean
                emailBlacklist?: boolean
                emptyContactsAttributes?: boolean
                fileBody?: string
                fileUrl?: string
                jsonBody?: { attributes?: { [key: string]: unknown }; email?: string }[]
                listIds?: bigint[]
                consentGroupIds?: bigint[]
                newList?: { folderId?: bigint; listName?: string }
                notifyUrl?: string
                smsBlacklist?: boolean
                updateExistingContacts?: boolean
              }
            }
            output: { processId: bigint }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                disableNotification?: boolean
                emailBlacklist?: boolean
                emptyContactsAttributes?: boolean
                fileBody?: string
                fileUrl?: string
                jsonBody?: { attributes?: { [key: string]: unknown }; email?: string }[]
                listIds?: bigint[]
                consentGroupIds?: bigint[]
                newList?: { folderId?: bigint; listName?: string }
                notifyUrl?: string
                smsBlacklist?: boolean
                updateExistingContacts?: boolean
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/contacts/lists': {
      $get:
        | {
            input: { query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' } }
            output: { count?: bigint; lists?: (GetList & { folderId: bigint })[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { json: { folderId: bigint; name: string } }
            output: { id: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { folderId: bigint; name: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/contacts/lists/:listId': {
      $delete:
        | { input: { param: { listId: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { listId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { listId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { listId: unknown } } & {
              query: { startDate?: string; endDate?: string }
            }
            output: GetList & {
              campaignStats?: { campaignId: bigint; stats: GetCampaignStats }[]
              createdAt: string
              dynamicList?: boolean
              folderId: bigint
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { listId: unknown } } & {
              query: { startDate?: string; endDate?: string }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { listId: unknown } } & {
              query: { startDate?: string; endDate?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { listId: unknown } } & { json: { folderId?: bigint; name?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { listId: unknown } } & { json: { folderId?: bigint; name?: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { listId: unknown } } & { json: { folderId?: bigint; name?: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/contacts/lists/:listId/contacts': {
      $get:
        | {
            input: { param: { listId: unknown } } & {
              query: {
                modifiedSince?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: GetContacts
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { listId: unknown } } & {
              query: {
                modifiedSince?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { listId: unknown } } & {
              query: {
                modifiedSince?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { listId: unknown } } & {
              query: {
                modifiedSince?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/contacts/lists/:listId/contacts/add': {
      $post:
        | {
            input: { param: { listId: unknown } } & {
              json: { emails?: string[] } | { ids?: bigint[] } | { extIds?: string[] }
            }
            output: PostContactInfo
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { listId: unknown } } & {
              json: { emails?: string[] } | { ids?: bigint[] } | { extIds?: string[] }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { listId: unknown } } & {
              json: { emails?: string[] } | { ids?: bigint[] } | { extIds?: string[] }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/contacts/lists/:listId/contacts/remove': {
      $post:
        | {
            input: { param: { listId: unknown } } & {
              json:
                | { emails?: string[] }
                | { ids?: bigint[] }
                | { all?: boolean }
                | { extIds?: string[] }
            }
            output: PostContactInfo
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { listId: unknown } } & {
              json:
                | { emails?: string[] }
                | { ids?: bigint[] }
                | { all?: boolean }
                | { extIds?: string[] }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { listId: unknown } } & {
              json:
                | { emails?: string[] }
                | { ids?: bigint[] }
                | { all?: boolean }
                | { extIds?: string[] }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/contacts/segments': {
      $get:
        | {
            input: { query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' } }
            output: {
              count?: bigint
              segments?: {
                categoryName: string
                id: bigint
                segmentName: string
                updatedAt?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/contacts/consent-groups': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                id?: unknown
                name?: string
                signupMode?: 'manual' | 'automatic'
              }
            }
            output: ConsentGroupsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                id?: unknown
                name?: string
                signupMode?: 'manual' | 'automatic'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                id?: unknown
                name?: string
                signupMode?: 'manual' | 'automatic'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                id?: unknown
                name?: string
                signupMode?: 'manual' | 'automatic'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 429
          }
      $post:
        | {
            input: { json: CreateConsentGroupRequest }
            output: ConsentGroup
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateConsentGroupRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateConsentGroupRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateConsentGroupRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/contacts/consent-groups/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: ConsentGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { id: unknown } } & { json: UpdateConsentGroupRequest }
            output: ConsentGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateConsentGroupRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateConsentGroupRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateConsentGroupRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateConsentGroupRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 409
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/contacts/:identifier': {
      $delete:
        | {
            input: { param: { identifier: unknown } } & {
              query: {
                identifierType?:
                  | 'email_id'
                  | 'contact_id'
                  | 'ext_id'
                  | 'phone_id'
                  | 'whatsapp_id'
                  | 'landline_number_id'
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { identifier: unknown } } & {
              query: {
                identifierType?:
                  | 'email_id'
                  | 'contact_id'
                  | 'ext_id'
                  | 'phone_id'
                  | 'whatsapp_id'
                  | 'landline_number_id'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { identifier: unknown } } & {
              query: {
                identifierType?:
                  | 'email_id'
                  | 'contact_id'
                  | 'ext_id'
                  | 'phone_id'
                  | 'whatsapp_id'
                  | 'landline_number_id'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { identifier: unknown } } & {
              query: {
                identifierType?:
                  | 'email_id'
                  | 'contact_id'
                  | 'ext_id'
                  | 'phone_id'
                  | 'whatsapp_id'
                  | 'landline_number_id'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 405
          }
      $get:
        | {
            input: { param: { identifier: unknown } } & {
              query: {
                identifierType?:
                  | 'email_id'
                  | 'phone_id'
                  | 'contact_id'
                  | 'ext_id'
                  | 'whatsapp_id'
                  | 'landline_number_id'
                startDate?: string
                endDate?: string
              }
            }
            output: GetContactDetails & {
              statistics: {
                clicked?: {
                  campaignId: bigint
                  links: { count: bigint; eventTime: string; ip: string; url: string }[]
                }[]
                complaints?: { campaignId: bigint; eventTime: string }[]
                delivered?: { campaignId: bigint; eventTime: string }[]
                hardBounces?: { campaignId: bigint; eventTime: string }[]
                messagesSent?: { campaignId: bigint; eventTime: string }[]
                opened?: { campaignId: bigint; count: bigint; eventTime: string; ip: string }[]
                softBounces?: { campaignId: bigint; eventTime: string }[]
                transacAttributes?: { [key: string]: unknown }[]
                unsubscriptions?: {
                  adminUnsubscription: { eventTime: string; ip?: string }[]
                  userUnsubscription: { campaignId: bigint; eventTime: string; ip?: string }[]
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { identifier: unknown } } & {
              query: {
                identifierType?:
                  | 'email_id'
                  | 'phone_id'
                  | 'contact_id'
                  | 'ext_id'
                  | 'whatsapp_id'
                  | 'landline_number_id'
                startDate?: string
                endDate?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { identifier: unknown } } & {
              query: {
                identifierType?:
                  | 'email_id'
                  | 'phone_id'
                  | 'contact_id'
                  | 'ext_id'
                  | 'whatsapp_id'
                  | 'landline_number_id'
                startDate?: string
                endDate?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { identifier: unknown } } & {
              query: {
                identifierType?:
                  | 'email_id'
                  | 'contact_id'
                  | 'ext_id'
                  | 'phone_id'
                  | 'whatsapp_id'
                  | 'landline_number_id'
              }
            } & {
              json: {
                attributes?: { [key: string]: number | string | boolean | string[] }
                emailBlacklisted?: boolean
                ext_id?: string
                listIds?: bigint[]
                smsBlacklisted?: boolean
                smtpBlacklistSender?: string[]
                unlinkListIds?: bigint[]
                forceMerge?: boolean
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { identifier: unknown } } & {
              query: {
                identifierType?:
                  | 'email_id'
                  | 'contact_id'
                  | 'ext_id'
                  | 'phone_id'
                  | 'whatsapp_id'
                  | 'landline_number_id'
              }
            } & {
              json: {
                attributes?: { [key: string]: number | string | boolean | string[] }
                emailBlacklisted?: boolean
                ext_id?: string
                listIds?: bigint[]
                smsBlacklisted?: boolean
                smtpBlacklistSender?: string[]
                unlinkListIds?: bigint[]
                forceMerge?: boolean
              }
            }
            output: ContactErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { identifier: unknown } } & {
              query: {
                identifierType?:
                  | 'email_id'
                  | 'contact_id'
                  | 'ext_id'
                  | 'phone_id'
                  | 'whatsapp_id'
                  | 'landline_number_id'
              }
            } & {
              json: {
                attributes?: { [key: string]: number | string | boolean | string[] }
                emailBlacklisted?: boolean
                ext_id?: string
                listIds?: bigint[]
                smsBlacklisted?: boolean
                smtpBlacklistSender?: string[]
                unlinkListIds?: bigint[]
                forceMerge?: boolean
              }
            }
            output: ContactErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { identifier: unknown } } & {
              query: {
                identifierType?:
                  | 'email_id'
                  | 'contact_id'
                  | 'ext_id'
                  | 'phone_id'
                  | 'whatsapp_id'
                  | 'landline_number_id'
              }
            } & {
              json: {
                attributes?: { [key: string]: number | string | boolean | string[] }
                emailBlacklisted?: boolean
                ext_id?: string
                listIds?: bigint[]
                smsBlacklisted?: boolean
                smtpBlacklistSender?: string[]
                unlinkListIds?: bigint[]
                forceMerge?: boolean
              }
            }
            output: ContactErrorModel
            outputFormat: 'json'
            status: 425
          }
    }
  } & {
    '/contacts/:identifier/campaignStats': {
      $get:
        | {
            input: { param: { identifier: unknown } } & {
              query: { startDate?: string; endDate?: string }
            }
            output: {
              clicked?: {
                campaignId: bigint
                links: { count: bigint; eventTime: string; ip: string; url: string }[]
              }[]
              complaints?: { campaignId: bigint; eventTime: string }[]
              delivered?: { campaignId: bigint; eventTime: string }[]
              hardBounces?: { campaignId: bigint; eventTime: string }[]
              messagesSent?: { campaignId: bigint; eventTime: string }[]
              opened?: { campaignId: bigint; count: bigint; eventTime: string; ip: string }[]
              softBounces?: { campaignId: bigint; eventTime: string }[]
              transacAttributes?: { orderDate: string; orderId: bigint; orderPrice: number }[]
              unsubscriptions?: {
                adminUnsubscription: { eventTime: string; ip?: string }[]
                userUnsubscription: { campaignId: bigint; eventTime: string; ip?: string }[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { identifier: unknown } } & {
              query: { startDate?: string; endDate?: string }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { identifier: unknown } } & {
              query: { startDate?: string; endDate?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/conversations/agentOnlinePing': {
      $post:
        | {
            input: {
              json: {
                agentEmail?: string
                agentId?: string
                agentName?: string
                receivedFrom?: string
              }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: {
              json: {
                agentEmail?: string
                agentId?: string
                agentName?: string
                receivedFrom?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/conversations/messages': {
      $post:
        | {
            input: {
              json: {
                agentEmail?: string
                agentId?: string
                agentName?: string
                receivedFrom?: string
                text: string
                visitorId: string
              }
            }
            output: ConversationsMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                agentEmail?: string
                agentId?: string
                agentName?: string
                receivedFrom?: string
                text: string
                visitorId: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/conversations/messages/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { id: string } }
            output: ConversationsMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { id: string } } & { json: { text: string } }
            output: ConversationsMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: { text: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: { text: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/conversations/pushedMessages': {
      $post:
        | {
            input: { json: { agentId?: string; groupId?: string; text: string; visitorId: string } }
            output: ConversationsMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { agentId?: string; groupId?: string; text: string; visitorId: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/conversations/pushedMessages/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { id: string } }
            output: ConversationsMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { id: string } } & { json: { text: string } }
            output: ConversationsMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: { text: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: { text: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/conversations/visitorGroup': {
      $put:
        | {
            input: { json: { groupId: any } }
            output: { groupId?: any; visitorId?: any }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { groupId: any } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { groupId: any } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/categories': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                ids?: unknown
                name?: string
                modifiedSince?: string
                createdSince?: string
                isDeleted?: string
              }
            }
            output: { categories: GetCategoryDetails[]; count: bigint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                ids?: unknown
                name?: string
                modifiedSince?: string
                createdSince?: string
                isDeleted?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                deletedAt?: string
                id: string
                isDeleted?: boolean
                name?: string
                updateEnabled?: boolean
                url?: string
              }
            }
            output: { id?: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                deletedAt?: string
                id: string
                isDeleted?: boolean
                name?: string
                updateEnabled?: boolean
                url?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              json: {
                deletedAt?: string
                id: string
                isDeleted?: boolean
                name?: string
                updateEnabled?: boolean
                url?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/categories/batch': {
      $post:
        | {
            input: {
              json: {
                categories: {
                  deletedAt?: string
                  id: string
                  isDeleted?: boolean
                  name?: string
                  url?: string
                }[]
                updateEnabled?: boolean
              }
            }
            output: { createdCount?: bigint; updatedCount?: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                categories: {
                  deletedAt?: string
                  id: string
                  isDeleted?: boolean
                  name?: string
                  url?: string
                }[]
                updateEnabled?: boolean
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/categories/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: GetCategoryDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/couponCollections': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortBy?: 'createdAt' | 'remainingCoupons' | 'expirationDate'
              }
            }
            output: GetCouponCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortBy?: 'createdAt' | 'remainingCoupons' | 'expirationDate'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortBy?: 'createdAt' | 'remainingCoupons' | 'expirationDate'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
      $post:
        | {
            input: {
              json: {
                defaultCoupon: string
                expirationDate?: string
                name: string
                remainingCouponsAlert?: number
                remainingDaysAlert?: number
              }
            }
            output: { id: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                defaultCoupon: string
                expirationDate?: string
                name: string
                remainingCouponsAlert?: number
                remainingDaysAlert?: number
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                defaultCoupon: string
                expirationDate?: string
                name: string
                remainingCouponsAlert?: number
                remainingDaysAlert?: number
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/couponCollections/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: GetCouponCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: string } } & {
              json: {
                defaultCoupon?: string
                expirationDate?: string
                remainingCouponsAlert?: number
                remainingDaysAlert?: number
              }
            }
            output: { defaultCoupon: string; id: string; name: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              json: {
                defaultCoupon?: string
                expirationDate?: string
                remainingCouponsAlert?: number
                remainingDaysAlert?: number
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              json: {
                defaultCoupon?: string
                expirationDate?: string
                remainingCouponsAlert?: number
                remainingDaysAlert?: number
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/coupons': {
      $post:
        | {
            input: { json: { collectionId: string; coupons: string[] } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { json: { collectionId: string; coupons: string[] } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { collectionId: string; coupons: string[] } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { collectionId: string; coupons: string[] } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/ecommerce/activate': {
      $post:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/ecommerce/attribution/metrics': {
      $get:
        | {
            input: {
              query: {
                periodFrom?: string
                periodTo?: string
                'emailCampaignId[]'?: unknown
                'smsCampaignId[]'?: unknown
                'automationWorkflowEmailId[]'?: unknown
                'automationWorkflowSmsId[]'?: unknown
              }
            }
            output: {
              results: ConversionSourceMetrics[]
              totals: { averageBasket: number; ordersCount: number; revenue: number }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                periodFrom?: string
                periodTo?: string
                'emailCampaignId[]'?: unknown
                'smsCampaignId[]'?: unknown
                'automationWorkflowEmailId[]'?: unknown
                'automationWorkflowSmsId[]'?: unknown
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId': {
      $get:
        | {
            input: {
              param: {
                conversionSource:
                  | 'email_campaign'
                  | 'sms_campaign'
                  | 'automation_workflow_email'
                  | 'automation_workflow_sms'
                conversionSourceId: string
              }
            }
            output: ConversionSourceMetrics & { newCustomersCount: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                conversionSource:
                  | 'email_campaign'
                  | 'sms_campaign'
                  | 'automation_workflow_email'
                  | 'automation_workflow_sms'
                conversionSourceId: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/ecommerce/attribution/products/:conversionSource/:conversionSourceId': {
      $get:
        | {
            input: {
              param: {
                conversionSource:
                  | 'email_campaign'
                  | 'sms_campaign'
                  | 'automation_workflow_email'
                  | 'automation_workflow_sms'
                conversionSourceId: string
              }
            }
            output: {
              products: {
                id: string
                imageUrl?: string
                name?: string
                ordersCount?: number
                price?: number
                revenue?: number
                sku?: string
                url?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                conversionSource:
                  | 'email_campaign'
                  | 'sms_campaign'
                  | 'automation_workflow_email'
                  | 'automation_workflow_sms'
                conversionSourceId: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/ecommerce/config/displayCurrency': {
      $get:
        | { input: {}; output: { code: string }; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
        | { input: {}; output: ErrorModel; outputFormat: 'json'; status: 403 }
      $post:
        | {
            input: { json: { code: string } }
            output: { code: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { code: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { code: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { code: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { code: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/orders': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                secondarySortByModifiedAt?: string
                modifiedSince?: string
                createdSince?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                secondarySortByModifiedAt?: string
                modifiedSince?: string
                createdSince?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/orders/status': {
      $post:
        | { input: { json: Order }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { json: Order }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/orders/status/batch': {
      $post:
        | {
            input: { json: { historical?: boolean; notifyUrl?: string; orders: Order[] } }
            output: { batchId: number; count?: bigint }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: { historical?: boolean; notifyUrl?: string; orders: Order[] } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/payments/requests': {
      $post:
        | {
            input: {
              json: {
                cart: Cart
                configuration?: Configuration
                contactId: bigint
                description?: string
                notification?: Notification
                reference: string
              }
            }
            output: { id: bigint; url?: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                cart: Cart
                configuration?: Configuration
                contactId: bigint
                description?: string
                notification?: Notification
                reference: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                cart: Cart
                configuration?: Configuration
                contactId: bigint
                description?: string
                notification?: Notification
                reference: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                cart: Cart
                configuration?: Configuration
                contactId: bigint
                description?: string
                notification?: Notification
                reference: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/payments/requests/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { id: string } }
            output: {
              cart: Cart
              configuration?: Configuration
              contactId?: bigint
              notification: Notification
              numberOfRemindersSent?: bigint
              reference: string
              status: 'created' | 'sent' | 'reminderSent' | 'paid'
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/products': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                ids?: unknown
                search?: string
                name?: string
                'price[lte]'?: unknown
                'price[gte]'?: unknown
                'price[lt]'?: unknown
                'price[gt]'?: unknown
                'price[eq]'?: unknown
                'price[ne]'?: unknown
                'alternativePrice[lte]'?: unknown
                'alternativePrice[gte]'?: unknown
                'alternativePrice[lt]'?: unknown
                'alternativePrice[gt]'?: unknown
                'alternativePrice[eq]'?: unknown
                'alternativePrice[ne]'?: unknown
                categories?: unknown
                modifiedSince?: string
                createdSince?: string
                sortByField?: 'created_at' | 'name' | 'price' | 'id'
                isDeleted?: string
              }
            }
            output: { count: bigint; products: GetProductDetails[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                ids?: unknown
                search?: string
                name?: string
                'price[lte]'?: unknown
                'price[gte]'?: unknown
                'price[lt]'?: unknown
                'price[gt]'?: unknown
                'price[eq]'?: unknown
                'price[ne]'?: unknown
                'alternativePrice[lte]'?: unknown
                'alternativePrice[gte]'?: unknown
                'alternativePrice[lt]'?: unknown
                'alternativePrice[gt]'?: unknown
                'alternativePrice[eq]'?: unknown
                'alternativePrice[ne]'?: unknown
                categories?: unknown
                modifiedSince?: string
                createdSince?: string
                sortByField?: 'created_at' | 'name' | 'price' | 'id'
                isDeleted?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                brand?: string
                categories?: string[]
                deletedAt?: string
                description?: string
                id: string
                imageUrl?: string
                isDeleted?: boolean
                metaInfo?: { [key: string]: string | number }
                name: string
                parentId?: string
                price?: number
                alternativePrice?: number
                sku?: string
                stock?: number
                updateEnabled?: boolean
                url?: string
              }
            }
            output: { id?: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                brand?: string
                categories?: string[]
                deletedAt?: string
                description?: string
                id: string
                imageUrl?: string
                isDeleted?: boolean
                metaInfo?: { [key: string]: string | number }
                name: string
                parentId?: string
                price?: number
                alternativePrice?: number
                sku?: string
                stock?: number
                updateEnabled?: boolean
                url?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              json: {
                brand?: string
                categories?: string[]
                deletedAt?: string
                description?: string
                id: string
                imageUrl?: string
                isDeleted?: boolean
                metaInfo?: { [key: string]: string | number }
                name: string
                parentId?: string
                price?: number
                alternativePrice?: number
                sku?: string
                stock?: number
                updateEnabled?: boolean
                url?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/products/batch': {
      $post:
        | {
            input: {
              json: {
                products: {
                  brand?: string
                  categories?: string[]
                  deletedAt?: string
                  description?: string
                  id: string
                  imageUrl?: string
                  isDeleted?: boolean
                  metaInfo?: { [key: string]: string | number }
                  name: string
                  parentId?: string
                  price?: number
                  alternativePrice?: number
                  sku?: string
                  stock?: number
                  url?: string
                }[]
                updateEnabled?: boolean
              }
            }
            output: { createdCount?: bigint; updatedCount?: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                products: {
                  brand?: string
                  categories?: string[]
                  deletedAt?: string
                  description?: string
                  id: string
                  imageUrl?: string
                  isDeleted?: boolean
                  metaInfo?: { [key: string]: string | number }
                  name: string
                  parentId?: string
                  price?: number
                  alternativePrice?: number
                  sku?: string
                  stock?: number
                  url?: string
                }[]
                updateEnabled?: boolean
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/products/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: GetProductDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/products/:id/alerts/:type': {
      $post:
        | {
            input: { param: { id: string; type: 'back_in_stock' } } & {
              json: { contactIdentifiers?: { email?: string; ext_id?: string; sms?: string } }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string; type: 'back_in_stock' } } & {
              json: { contactIdentifiers?: { email?: string; ext_id?: string; sms?: string } }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; type: 'back_in_stock' } } & {
              json: { contactIdentifiers?: { email?: string; ext_id?: string; sms?: string } }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; type: 'back_in_stock' } } & {
              json: { contactIdentifiers?: { email?: string; ext_id?: string; sms?: string } }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string; type: 'back_in_stock' } } & {
              json: { contactIdentifiers?: { email?: string; ext_id?: string; sms?: string } }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/events': {
      $get:
        | {
            input: {
              query: {
                contact_id?: unknown
                event_name?: unknown
                object_type?: unknown
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
              }
            }
            output: GetEventsList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                contact_id?: unknown
                event_name?: unknown
                object_type?: unknown
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                contact_id?: unknown
                event_name?: unknown
                object_type?: unknown
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                contact_id?: unknown
                event_name?: unknown
                object_type?: unknown
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                contact_properties?: { [key: string]: string | number | boolean }
                event_date?: string
                event_name: string
                event_properties?: {
                  [key: string]: string | number | boolean | { [key: string]: unknown } | any[]
                }
                identifiers: {
                  contact_id?: bigint
                  email_id?: string
                  ext_id?: string
                  landline_number_id?: string
                  phone_id?: string
                  whatsapp_id?: string
                }
                object?: { identifiers?: { ext_id?: string; id?: string }; type?: string }
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              json: {
                contact_properties?: { [key: string]: string | number | boolean }
                event_date?: string
                event_name: string
                event_properties?: {
                  [key: string]: string | number | boolean | { [key: string]: unknown } | any[]
                }
                identifiers: {
                  contact_id?: bigint
                  email_id?: string
                  ext_id?: string
                  landline_number_id?: string
                  phone_id?: string
                  whatsapp_id?: string
                }
                object?: { identifiers?: { ext_id?: string; id?: string }; type?: string }
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                contact_properties?: { [key: string]: string | number | boolean }
                event_date?: string
                event_name: string
                event_properties?: {
                  [key: string]: string | number | boolean | { [key: string]: unknown } | any[]
                }
                identifiers: {
                  contact_id?: bigint
                  email_id?: string
                  ext_id?: string
                  landline_number_id?: string
                  phone_id?: string
                  whatsapp_id?: string
                }
                object?: { identifiers?: { ext_id?: string; id?: string }; type?: string }
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/events/batch': {
      $post:
        | {
            input: {
              json: {
                events: {
                  contact_properties?: { [key: string]: string | number }
                  event_date?: string
                  event_name: string
                  event_properties?: {
                    [key: string]: string | number | { [key: string]: unknown } | any[]
                  }
                  identifiers: {
                    contact_id?: bigint
                    email_id?: string
                    ext_id?: string
                    landline_number_id?: string
                    phone_id?: string
                    whatsapp_id?: string
                  }
                  object?: { identifiers?: { ext_id?: string; id?: string }; type?: string }
                }[]
              }
            }
            output: BatchAcceptedResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                events: {
                  contact_properties?: { [key: string]: string | number }
                  event_date?: string
                  event_name: string
                  event_properties?: {
                    [key: string]: string | number | { [key: string]: unknown } | any[]
                  }
                  identifiers: {
                    contact_id?: bigint
                    email_id?: string
                    ext_id?: string
                    landline_number_id?: string
                    phone_id?: string
                    whatsapp_id?: string
                  }
                  object?: { identifiers?: { ext_id?: string; id?: string }; type?: string }
                }[]
              }
            }
            output: BatchEventsResponse
            outputFormat: 'json'
            status: 207
          }
        | {
            input: {
              json: {
                events: {
                  contact_properties?: { [key: string]: string | number }
                  event_date?: string
                  event_name: string
                  event_properties?: {
                    [key: string]: string | number | { [key: string]: unknown } | any[]
                  }
                  identifiers: {
                    contact_id?: bigint
                    email_id?: string
                    ext_id?: string
                    landline_number_id?: string
                    phone_id?: string
                    whatsapp_id?: string
                  }
                  object?: { identifiers?: { ext_id?: string; id?: string }; type?: string }
                }[]
              }
            }
            output: BatchEventsResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                events: {
                  contact_properties?: { [key: string]: string | number }
                  event_date?: string
                  event_name: string
                  event_properties?: {
                    [key: string]: string | number | { [key: string]: unknown } | any[]
                  }
                  identifiers: {
                    contact_id?: bigint
                    email_id?: string
                    ext_id?: string
                    landline_number_id?: string
                    phone_id?: string
                    whatsapp_id?: string
                  }
                  object?: { identifiers?: { ext_id?: string; id?: string }; type?: string }
                }[]
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/inbound/events': {
      $get:
        | {
            input: {
              query: {
                sender?: string
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: { events?: { date: string; recipient: string; sender: string; uuid: string }[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                sender?: string
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/inbound/events/:uuid': {
      $get:
        | {
            input: { param: { uuid: string } }
            output: {
              attachments?: {
                contentId?: string
                contentLength?: number
                contentType?: string
                name?: string
              }[]
              deliveredAt?: string | null
              logs?: {
                date?: string
                type?: 'received' | 'processed' | 'webhookFailed' | 'webhookDelivered'
              }[]
              messageId?: string
              receivedAt?: string
              recipient?: string
              sender?: string
              subject?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uuid: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uuid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/inbound/attachments/:downloadToken': {
      $get:
        | {
            input: { param: { downloadToken: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { downloadToken: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { downloadToken: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/active-balance': {
      $get:
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                includeInternal?: string
              }
            }
            output: {
              count?: bigint
              loyaltyProgramId?: string
              contactId?: bigint
              balanceDefinitionId?: string
              activeBalances?: {
                id?: string
                amount?: number
                createdAt?: string
                expiresAt?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                includeInternal?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                includeInternal?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                includeInternal?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                includeInternal?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                includeInternal?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/balance-definitions': {
      $get:
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
                version?: 'active' | 'draft'
              }
            }
            output: { items?: BalanceDefinition[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
                version?: 'active' | 'draft'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
                version?: 'active' | 'draft'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
                version?: 'active' | 'draft'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
                version?: 'active' | 'draft'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
                version?: 'active' | 'draft'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { pid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: BalanceDefinition
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid': {
      $delete:
        | {
            input: { param: { pid: string; bdid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { pid: string; bdid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; bdid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; bdid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; bdid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; bdid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { pid: string; bdid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: BalanceDefinition
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: BalanceDefinition
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                balanceAvailabilityDurationModifier?:
                  | 'noModification'
                  | 'startOfPeriod'
                  | 'endOfPeriod'
                balanceAvailabilityDurationUnit?: 'day' | 'week' | 'month' | 'year'
                balanceAvailabilityDurationValue?: number
                balanceExpirationDate?: string
                balanceOptionAmountOvertakingStrategy?: 'strict' | 'partial'
                balanceOptionCreditRounding?: 'lower' | 'upper' | 'natural'
                balanceOptionDebitRounding?: 'lower' | 'upper' | 'natural'
                description?: string
                imageRef?: string
                maxAmount?: number
                maxCreditAmountLimit?: number
                maxDebitAmountLimit?: number
                meta?: { isInternal?: boolean }
                minAmount?: number
                name: string
                unit:
                  | 'POINTS'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits': {
      $post:
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: BalanceLimit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { pid: string; bdid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid': {
      $delete:
        | {
            input: { param: { pid: string; bdid: string; blid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: BalanceLimit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: BalanceLimit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; bdid: string; blid: string } } & {
              json: {
                constraintType: 'transaction' | 'amount'
                durationUnit: 'day' | 'week' | 'month' | 'year'
                durationValue: number
                slidingSchedule?: boolean
                transactionType: 'credit' | 'debit'
                value: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/contact-balances': {
      $get:
        | {
            input: { param: { pid: string } } & {
              query: {
                includeInternal?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'value'
                balanceDefinitionId: string
              }
            }
            output: {
              balanceDefinitionId?: string
              balances?: {
                contactId?: number
                loyaltySubscriptionId?: string
                updatedAt?: string
                value?: number
              }[]
              count?: number
              loyaltyProgramId?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                includeInternal?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'value'
                balanceDefinitionId: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                includeInternal?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'value'
                balanceDefinitionId: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                includeInternal?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'value'
                balanceDefinitionId: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                includeInternal?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'value'
                balanceDefinitionId: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                includeInternal?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'value'
                balanceDefinitionId: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/create-order': {
      $post:
        | {
            input: { param: { pid: string } } & {
              json: {
                amount: number
                balanceDefinitionId: string
                contactId: number
                dueAt: string
                expiresAt?: string
                meta?: { [key: string]: unknown }
                source: 'engine' | 'user'
              }
            }
            output: {
              amount: number
              balanceDefinitionId?: string
              contactId: number
              createdAt: string
              dueAt: string
              expiresAt?: string
              id?: string
              loyaltyProgramId: string
              meta?: { [key: string]: unknown }
              processedAt?: string
              transactionid?: string
              updatedAt: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                amount: number
                balanceDefinitionId: string
                contactId: number
                dueAt: string
                expiresAt?: string
                meta?: { [key: string]: unknown }
                source: 'engine' | 'user'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                amount: number
                balanceDefinitionId: string
                contactId: number
                dueAt: string
                expiresAt?: string
                meta?: { [key: string]: unknown }
                source: 'engine' | 'user'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                amount: number
                balanceDefinitionId: string
                contactId: number
                dueAt: string
                expiresAt?: string
                meta?: { [key: string]: unknown }
                source: 'engine' | 'user'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                amount: number
                balanceDefinitionId: string
                contactId: number
                dueAt: string
                expiresAt?: string
                meta?: { [key: string]: unknown }
                source: 'engine' | 'user'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances': {
      $get:
        | {
            input: { param: { cid: string; pid: string } } & { query: { includeInternal?: string } }
            output: {
              loyaltyProgramId?: string
              contactId?: bigint
              balance?: { balanceDefinitionId?: string; value?: number }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { cid: string; pid: string } } & { query: { includeInternal?: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { cid: string; pid: string } } & { query: { includeInternal?: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { cid: string; pid: string } } & { query: { includeInternal?: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { cid: string; pid: string } } & { query: { includeInternal?: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { cid: string; pid: string } } & { query: { includeInternal?: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { pid: string; cid: string } } & {
              json: { balanceDefinitionId: string }
            }
            output: {
              id?: string
              amount?: number
              loyaltyProgramId?: string
              organizationId?: bigint
              contactId?: bigint
              balanceDefinitionId?: string
              createdAt?: string
              expiresAt?: string
              consumedAt?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; cid: string } } & {
              json: { balanceDefinitionId: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; cid: string } } & {
              json: { balanceDefinitionId: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; cid: string } } & {
              json: { balanceDefinitionId: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; cid: string } } & {
              json: { balanceDefinitionId: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; cid: string } } & {
              json: { balanceDefinitionId: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/transaction-history': {
      $get:
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                status?: 'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'
                transactionType?: 'credit' | 'debit'
                loyaltySubscriptionId?: string
              }
            }
            output: {
              balanceDefinitionId?: string
              contactId?: number
              count?: number
              loyaltyProgramId?: string
              transactionHistory?: {
                amount?: number
                transactionType?: 'credit' | 'debit'
                balanceExpirationDate?: string
                cancelledAt?: string
                completedAt?: string
                createdAt?: string
                id?: string
                meta?: { [key: string]: unknown }
                rejectReason?: string
                rejectedAt?: string
                status?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                status?: 'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'
                transactionType?: 'credit' | 'debit'
                loyaltySubscriptionId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                status?: 'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'
                transactionType?: 'credit' | 'debit'
                loyaltySubscriptionId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                status?: 'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'
                transactionType?: 'credit' | 'debit'
                loyaltySubscriptionId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                status?: 'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'
                transactionType?: 'credit' | 'debit'
                loyaltySubscriptionId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortField?: 'createdAt'
                sort?: 'asc' | 'desc'
                contactId: unknown
                balanceDefinitionId: string
                status?: 'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'
                transactionType?: 'credit' | 'debit'
                loyaltySubscriptionId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/transactions': {
      $post:
        | {
            input: { param: { pid: string } } & {
              json: {
                amount: number
                transactionType?: 'credit' | 'debit'
                balanceDefinitionId: string
                contactId?: bigint
                LoyaltySubscriptionId?: string
                meta?: { [key: string]: unknown }
                ttl?: number
                eventTime?: string
                autoComplete?: boolean
                balanceExpiryInMinutes?: number
              }
            }
            output: Transaction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                amount: number
                transactionType?: 'credit' | 'debit'
                balanceDefinitionId: string
                contactId?: bigint
                LoyaltySubscriptionId?: string
                meta?: { [key: string]: unknown }
                ttl?: number
                eventTime?: string
                autoComplete?: boolean
                balanceExpiryInMinutes?: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                amount: number
                transactionType?: 'credit' | 'debit'
                balanceDefinitionId: string
                contactId?: bigint
                LoyaltySubscriptionId?: string
                meta?: { [key: string]: unknown }
                ttl?: number
                eventTime?: string
                autoComplete?: boolean
                balanceExpiryInMinutes?: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                amount: number
                transactionType?: 'credit' | 'debit'
                balanceDefinitionId: string
                contactId?: bigint
                LoyaltySubscriptionId?: string
                meta?: { [key: string]: unknown }
                ttl?: number
                eventTime?: string
                autoComplete?: boolean
                balanceExpiryInMinutes?: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                amount: number
                transactionType?: 'credit' | 'debit'
                balanceDefinitionId: string
                contactId?: bigint
                LoyaltySubscriptionId?: string
                meta?: { [key: string]: unknown }
                ttl?: number
                eventTime?: string
                autoComplete?: boolean
                balanceExpiryInMinutes?: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                amount: number
                transactionType?: 'credit' | 'debit'
                balanceDefinitionId: string
                contactId?: bigint
                LoyaltySubscriptionId?: string
                meta?: { [key: string]: unknown }
                ttl?: number
                eventTime?: string
                autoComplete?: boolean
                balanceExpiryInMinutes?: number
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/transactions/:tid/cancel': {
      $post:
        | {
            input: { param: { pid: string; tid: string } }
            output: Transaction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/balance/programs/:pid/transactions/:tid/complete': {
      $post:
        | {
            input: { param: { pid: string; tid: string } }
            output: Transaction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/config/programs': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort_field?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
              }
            }
            output: { items?: LoyaltyProgram[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort_field?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort_field?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort_field?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort_field?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort_field?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                sort_field?: 'name' | 'created_at' | 'updated_at'
                sort?: 'asc' | 'desc'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                description?: string
                documentId?: string
                meta?: { [key: string]: any }
                name: string
              }
            }
            output: LoyaltyProgram
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                description?: string
                documentId?: string
                meta?: { [key: string]: any }
                name: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                description?: string
                documentId?: string
                meta?: { [key: string]: any }
                name: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                description?: string
                documentId?: string
                meta?: { [key: string]: any }
                name: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: {
                description?: string
                documentId?: string
                meta?: { [key: string]: any }
                name: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              json: {
                description?: string
                documentId?: string
                meta?: { [key: string]: any }
                name: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/config/programs/:pid': {
      $delete:
        | { input: { param: { pid: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { pid: string } }
            output: LoyaltyProgram
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name?: string }
            }
            output: LoyaltyProgram
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name: string }
            }
            output: LoyaltyProgram
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              json: { description?: string; meta?: { [key: string]: unknown }; name: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/config/programs/:pid/account-info': {
      $get:
        | {
            input: { param: { pid: string } } & {
              query: {
                contactId?: string
                params?: string
                loyaltySubscriptionId?: string
                includeInternal?: string
              }
            }
            output: {
              balance?: {
                balances?: {
                  balanceDefinitionId?: string
                  balanceDefinitionName?: string
                  value?: number
                }[]
                contactId?: number
                loyaltyProgramId?: string
              }
              loyaltyProgramName?: string
              members?: { createdAt?: string; memberContactId?: number; updatedAt?: string }[]
              membership?: {
                createdAt?: string
                loyaltySubscriptionId?: string
                updatedAt?: string
              }
              reward?: {
                code?: string
                contactId?: number
                createdAt?: string
                expirationDate?: string
                id?: string
                loyaltyProgramId?: string
                meta?: { [key: string]: any }
                publicDescription?: string
                rewardId?: string
                rewardName?: string
                unit?:
                  | 'PERCENT'
                  | 'EUR'
                  | 'USD'
                  | 'MXN'
                  | 'GBP'
                  | 'INR'
                  | 'CAD'
                  | 'SGD'
                  | 'RON'
                  | 'JPY'
                  | 'MYR'
                  | 'CLP'
                  | 'PEN'
                  | 'MAD'
                  | 'AUD'
                  | 'CHF'
                  | 'BRL'
                updatedAt?: string
                validFrom?: string
                value?: number
              }[]
              tier?: {
                contactId?: number
                createdAt?: string
                groupId?: string
                groupName?: string
                loyaltyProgramId?: string
                meta?: { [key: string]: any }
                tierId?: string
                tierName?: string
                updatedAt?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                contactId?: string
                params?: string
                loyaltySubscriptionId?: string
                includeInternal?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                contactId?: string
                params?: string
                loyaltySubscriptionId?: string
                includeInternal?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                contactId?: string
                params?: string
                loyaltySubscriptionId?: string
                includeInternal?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                contactId?: string
                params?: string
                loyaltySubscriptionId?: string
                includeInternal?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                contactId?: string
                params?: string
                loyaltySubscriptionId?: string
                includeInternal?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/config/programs/:pid/contact/:cid': {
      $delete:
        | {
            input: { param: { pid: string; cid: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { pid: string; cid: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pid: string; cid: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; cid: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; cid: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; cid: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; cid: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/config/programs/:pid/publish': {
      $post:
        | { input: { param: { pid: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/config/programs/:pid/subscription-members': {
      $delete:
        | {
            input: { param: { pid: string } } & { query: { memberContactIds: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { pid: string } } & { query: { memberContactIds: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pid: string } } & { query: { memberContactIds: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & { query: { memberContactIds: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & { query: { memberContactIds: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & { query: { memberContactIds: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & { query: { memberContactIds: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId?: number
                loyaltySubscriptionId?: string
                memberContactIds: number[]
              }
            }
            output: {
              organizationId?: bigint
              ownerContactId?: bigint
              memberContactIds?: bigint[]
              createdAt?: string
              updatedAt?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId?: number
                loyaltySubscriptionId?: string
                memberContactIds: number[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId?: number
                loyaltySubscriptionId?: string
                memberContactIds: number[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId?: number
                loyaltySubscriptionId?: string
                memberContactIds: number[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId?: number
                loyaltySubscriptionId?: string
                memberContactIds: number[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId?: number
                loyaltySubscriptionId?: string
                memberContactIds: number[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId?: number
                loyaltySubscriptionId?: string
                memberContactIds: number[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/config/programs/:pid/subscriptions': {
      $post:
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId: bigint
                loyaltySubscriptionId?: string
                creationDate?: string
                meta?: { [key: string]: any }
              }
            }
            output: {
              organizationId?: bigint
              loyaltyProgramId?: string
              versionId?: number
              contactId?: bigint
              loyaltySubscriptionId?: string
              meta?: { [key: string]: any }
              createdAt?: string
              updatedAt?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId: bigint
                loyaltySubscriptionId?: string
                creationDate?: string
                meta?: { [key: string]: any }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId: bigint
                loyaltySubscriptionId?: string
                creationDate?: string
                meta?: { [key: string]: any }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId: bigint
                loyaltySubscriptionId?: string
                creationDate?: string
                meta?: { [key: string]: any }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId: bigint
                loyaltySubscriptionId?: string
                creationDate?: string
                meta?: { [key: string]: any }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId: bigint
                loyaltySubscriptionId?: string
                creationDate?: string
                meta?: { [key: string]: any }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                contactId: bigint
                loyaltySubscriptionId?: string
                creationDate?: string
                meta?: { [key: string]: any }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count': {
      $get:
        | {
            input: { param: { pid: string; cpid: string } }
            output: { count?: bigint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; cpid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pid: string; cpid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; cpid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; cpid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; cpid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/offer/programs/:pid/offers': {
      $get:
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                state?: string
                version?: 'active' | 'draft'
              }
            }
            output: {
              items?: {
                createdAt?: string
                endDate?: string
                id?: string
                loyaltyProgramId?: string
                name?: string
                publicImage?: string
                startDate?: string
                state?: string
                updatedAt?: string
              }[]
              totalCount?: number
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                state?: string
                version?: 'active' | 'draft'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                state?: string
                version?: 'active' | 'draft'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                state?: string
                version?: 'active' | 'draft'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                state?: string
                version?: 'active' | 'draft'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                state?: string
                version?: 'active' | 'draft'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                state?: string
                version?: 'active' | 'draft'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { pid: string } } & {
              json: {
                name: string
                publicDescription?: string
                publicImage?: string
                publicName?: string
              }
            }
            output: {
              id?: string
              loyaltyProgramId?: string
              name?: string
              publicDescription?: string
              publicImage?: string
              publicName?: string
              createdAt?: string
              updatedAt?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                name: string
                publicDescription?: string
                publicImage?: string
                publicName?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                name: string
                publicDescription?: string
                publicImage?: string
                publicName?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                name: string
                publicDescription?: string
                publicImage?: string
                publicName?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                name: string
                publicDescription?: string
                publicImage?: string
                publicName?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/offer/programs/:pid/rewards/attribute': {
      $post:
        | {
            input: { param: { pid: string } } & {
              json: {
                code?: string
                contactId?: bigint
                expirationDate?: string
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                rewardId: string
                value?: number
                validFrom?: string
              }
            }
            output: {
              code?: string
              consumedAt?: string
              contactId?: bigint
              createdAt?: string
              expirationDate?: string
              id?: string
              loyaltyProgramId?: string
              meta?: { [key: string]: any }
              rewardId?: string
              updatedAt?: string
              value?: number
              validFrom?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                code?: string
                contactId?: bigint
                expirationDate?: string
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                rewardId: string
                value?: number
                validFrom?: string
              }
            }
            output: string
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                code?: string
                contactId?: bigint
                expirationDate?: string
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                rewardId: string
                value?: number
                validFrom?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                code?: string
                contactId?: bigint
                expirationDate?: string
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                rewardId: string
                value?: number
                validFrom?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                code?: string
                contactId?: bigint
                expirationDate?: string
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                rewardId: string
                value?: number
                validFrom?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                code?: string
                contactId?: bigint
                expirationDate?: string
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                rewardId: string
                value?: number
                validFrom?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                code?: string
                contactId?: bigint
                expirationDate?: string
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                rewardId: string
                value?: number
                validFrom?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/offer/programs/:pid/rewards/redeem': {
      $post:
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                order?: {
                  amount?: number
                  billing?: {
                    address?: string
                    city?: string
                    countryCode?: string
                    paymentMethod?: string
                    phone?: bigint
                    postCode?: bigint
                    region?: string
                  }
                  contact_id?: bigint
                  coupons?: string[]
                  createdAt?: string
                  email?: string
                  id?: string
                  identifiers?: { ext_id?: string; loyalty_subscription_id?: string }
                  products?: {
                    category?: string[]
                    price?: number
                    productId?: string
                    quantity?: number
                    variantId?: string
                  }[]
                  status?: string
                  storeId?: string
                  updatedAt?: string
                }
                rewardId?: string
                ttl?: number
                autoComplete?: boolean
              }
            }
            output: Redeem
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                order?: {
                  amount?: number
                  billing?: {
                    address?: string
                    city?: string
                    countryCode?: string
                    paymentMethod?: string
                    phone?: bigint
                    postCode?: bigint
                    region?: string
                  }
                  contact_id?: bigint
                  coupons?: string[]
                  createdAt?: string
                  email?: string
                  id?: string
                  identifiers?: { ext_id?: string; loyalty_subscription_id?: string }
                  products?: {
                    category?: string[]
                    price?: number
                    productId?: string
                    quantity?: number
                    variantId?: string
                  }[]
                  status?: string
                  storeId?: string
                  updatedAt?: string
                }
                rewardId?: string
                ttl?: number
                autoComplete?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                order?: {
                  amount?: number
                  billing?: {
                    address?: string
                    city?: string
                    countryCode?: string
                    paymentMethod?: string
                    phone?: bigint
                    postCode?: bigint
                    region?: string
                  }
                  contact_id?: bigint
                  coupons?: string[]
                  createdAt?: string
                  email?: string
                  id?: string
                  identifiers?: { ext_id?: string; loyalty_subscription_id?: string }
                  products?: {
                    category?: string[]
                    price?: number
                    productId?: string
                    quantity?: number
                    variantId?: string
                  }[]
                  status?: string
                  storeId?: string
                  updatedAt?: string
                }
                rewardId?: string
                ttl?: number
                autoComplete?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                order?: {
                  amount?: number
                  billing?: {
                    address?: string
                    city?: string
                    countryCode?: string
                    paymentMethod?: string
                    phone?: bigint
                    postCode?: bigint
                    region?: string
                  }
                  contact_id?: bigint
                  coupons?: string[]
                  createdAt?: string
                  email?: string
                  id?: string
                  identifiers?: { ext_id?: string; loyalty_subscription_id?: string }
                  products?: {
                    category?: string[]
                    price?: number
                    productId?: string
                    quantity?: number
                    variantId?: string
                  }[]
                  status?: string
                  storeId?: string
                  updatedAt?: string
                }
                rewardId?: string
                ttl?: number
                autoComplete?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                order?: {
                  amount?: number
                  billing?: {
                    address?: string
                    city?: string
                    countryCode?: string
                    paymentMethod?: string
                    phone?: bigint
                    postCode?: bigint
                    region?: string
                  }
                  contact_id?: bigint
                  coupons?: string[]
                  createdAt?: string
                  email?: string
                  id?: string
                  identifiers?: { ext_id?: string; loyalty_subscription_id?: string }
                  products?: {
                    category?: string[]
                    price?: number
                    productId?: string
                    quantity?: number
                    variantId?: string
                  }[]
                  status?: string
                  storeId?: string
                  updatedAt?: string
                }
                rewardId?: string
                ttl?: number
                autoComplete?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                order?: {
                  amount?: number
                  billing?: {
                    address?: string
                    city?: string
                    countryCode?: string
                    paymentMethod?: string
                    phone?: bigint
                    postCode?: bigint
                    region?: string
                  }
                  contact_id?: bigint
                  coupons?: string[]
                  createdAt?: string
                  email?: string
                  id?: string
                  identifiers?: { ext_id?: string; loyalty_subscription_id?: string }
                  products?: {
                    category?: string[]
                    price?: number
                    productId?: string
                    quantity?: number
                    variantId?: string
                  }[]
                  status?: string
                  storeId?: string
                  updatedAt?: string
                }
                rewardId?: string
                ttl?: number
                autoComplete?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                order?: {
                  amount?: number
                  billing?: {
                    address?: string
                    city?: string
                    countryCode?: string
                    paymentMethod?: string
                    phone?: bigint
                    postCode?: bigint
                    region?: string
                  }
                  contact_id?: bigint
                  coupons?: string[]
                  createdAt?: string
                  email?: string
                  id?: string
                  identifiers?: { ext_id?: string; loyalty_subscription_id?: string }
                  products?: {
                    category?: string[]
                    price?: number
                    productId?: string
                    quantity?: number
                    variantId?: string
                  }[]
                  status?: string
                  storeId?: string
                  updatedAt?: string
                }
                rewardId?: string
                ttl?: number
                autoComplete?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 417
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                order?: {
                  amount?: number
                  billing?: {
                    address?: string
                    city?: string
                    countryCode?: string
                    paymentMethod?: string
                    phone?: bigint
                    postCode?: bigint
                    region?: string
                  }
                  contact_id?: bigint
                  coupons?: string[]
                  createdAt?: string
                  email?: string
                  id?: string
                  identifiers?: { ext_id?: string; loyalty_subscription_id?: string }
                  products?: {
                    category?: string[]
                    price?: number
                    productId?: string
                    quantity?: number
                    variantId?: string
                  }[]
                  status?: string
                  storeId?: string
                  updatedAt?: string
                }
                rewardId?: string
                ttl?: number
                autoComplete?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                meta?: { [key: string]: any }
                order?: {
                  amount?: number
                  billing?: {
                    address?: string
                    city?: string
                    countryCode?: string
                    paymentMethod?: string
                    phone?: bigint
                    postCode?: bigint
                    region?: string
                  }
                  contact_id?: bigint
                  coupons?: string[]
                  createdAt?: string
                  email?: string
                  id?: string
                  identifiers?: { ext_id?: string; loyalty_subscription_id?: string }
                  products?: {
                    category?: string[]
                    price?: number
                    productId?: string
                    quantity?: number
                    variantId?: string
                  }[]
                  status?: string
                  storeId?: string
                  updatedAt?: string
                }
                rewardId?: string
                ttl?: number
                autoComplete?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete': {
      $post:
        | {
            input: { param: { pid: string; tid: string } }
            output: Redeem
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 417
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/offer/programs/:pid/rewards/revoke': {
      $delete:
        | {
            input: { param: { pid: string } } & { query: { attributedRewardIds?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { pid: string } } & { query: { attributedRewardIds?: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & { query: { attributedRewardIds?: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/offer/programs/:pid/rewards/validate': {
      $post:
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                pointOfSellId?: string
                rewardId?: string
              }
            }
            output: { authorize?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                pointOfSellId?: string
                rewardId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                pointOfSellId?: string
                rewardId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                pointOfSellId?: string
                rewardId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                pointOfSellId?: string
                rewardId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                pointOfSellId?: string
                rewardId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                attributedRewardId?: string
                code?: string
                contactId?: bigint
                loyaltySubscriptionId?: string
                pointOfSellId?: string
                rewardId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/offer/programs/:pid/rewards/:rid': {
      $get:
        | {
            input: { param: { pid: string; rid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: {
              attributionPerConsumer?: number
              balanceDefinitionId?: string
              code?: string
              codeCount?: bigint
              codeGeneratorId?: string
              codePoolId?: string
              config?: string
              createdAt?: string
              disabledAt?: string
              endDate?: string
              expirationDate?: string
              expirationModifier?: 'startOfPeriod' | 'endOfPeriod' | 'noModification'
              expirationUnit?: string
              expirationValue?: number
              generator?: {
                createdAt?: string
                description?: string
                id?: string
                name?: string
                pattern?: string
                updatedAt?: string
              }
              id?: string
              limits?: {
                createdAt?: string
                durationUnit?: string
                durationValue?: number
                limitValue?: number
                rewardLimitId?: string
                slidingSchedule?: boolean
                type?: string
                updatedAt?: string
              }[]
              loyaltyProgramId?: string
              meta?: { [key: string]: any }
              name?: string
              products?: {
                createdAt?: string
                imageRef?: string
                productId?: string
                value?: string
              }[]
              publicDescription?: string
              publicImage?: string
              publicName?: string
              redeemPerConsumer?: number
              redeemRules?: string[]
              rewardConfigs?: { attribution?: string; code?: string; value?: string }
              rule?: {
                condition?: RuleConditionResponse
                createdAt?: string
                description?: string
                event?: { name?: string; source?: string }
                isInternal?: boolean
                loyaltyProgramId?: string
                loyaltyVersionId?: number
                meta?: { [key: string]: unknown }
                name?: string
                results?: {
                  action?: string
                  parameters?: { name?: string; value?: ValueResponse }[]
                  service?: string
                }[]
                ruleId?: string
                ruleType?: string
                updatedAt?: string
              }
              startDate?: string
              subtractBalanceDefinitionId?: string
              subtractBalanceStrategy?: string
              subtractBalanceValue?: number
              subtractTotalBalance?: boolean
              totalAttribution?: number
              totalRedeem?: number
              triggerId?: string
              unit?: string
              updatedAt?: string
              value?: number
              valueType?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; rid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; rid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; rid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; rid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; rid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { pid: string; rid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/offer/programs/:pid/vouchers': {
      $get:
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'createdAt'
                contactId: unknown
                metadata_key_value?: string
                rewardId?: string
              }
            }
            output: {
              contactId?: bigint
              contactRewards?: {
                code?: string
                consumedAt?: string
                createdAt?: string
                expirationDate?: string
                id?: string
                meta?: { [key: string]: any }
                rewardId?: string
                unit?: string
                updatedAt?: string
                value?: number
                validFrom?: string
              }[]
              count?: number
              loyaltyProgramId?: string
              loyaltySubscriptionId?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'createdAt'
                contactId: unknown
                metadata_key_value?: string
                rewardId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'createdAt'
                contactId: unknown
                metadata_key_value?: string
                rewardId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'createdAt'
                contactId: unknown
                metadata_key_value?: string
                rewardId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'createdAt'
                contactId: unknown
                metadata_key_value?: string
                rewardId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                sortField?: 'updatedAt' | 'createdAt'
                contactId: unknown
                metadata_key_value?: string
                rewardId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid': {
      $post:
        | {
            input: { param: { pid: string; cid: string; tid: string } }
            output: {
              contactId?: number
              createdAt?: string
              groupId?: string
              id?: string
              loyaltyProgramId?: string
              meta?: { [key: string]: any }
              updatedAt?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; cid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; cid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; cid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; cid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { pid: string; cid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; cid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { pid: string; cid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/tier/programs/:pid/tier-groups': {
      $get:
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: { items?: TierGroup[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { pid: string } } & {
              json: {
                downgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder?: string[]
                upgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                upgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
                downgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
              }
            }
            output: TierGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                downgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder?: string[]
                upgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                upgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
                downgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                downgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder?: string[]
                upgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                upgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
                downgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                downgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder?: string[]
                upgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                upgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
                downgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                downgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder?: string[]
                upgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                upgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
                downgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                downgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder?: string[]
                upgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                upgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
                downgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { pid: string } } & {
              json: {
                downgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder?: string[]
                upgradeStrategy?: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                upgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
                downgradeSchedule?: {
                  durationValue?: number
                  durationUnit?: 'day' | 'week' | 'month' | 'year'
                  durationModifier?: 'start_of_period' | 'end_of_period'
                  scheduledDate?: string
                }
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/loyalty/tier/programs/:pid/tier-groups/:gid': {
      $delete:
        | {
            input: { param: { pid: string; gid: string } }
            output: string
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { pid: string; gid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; gid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; gid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; gid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { pid: string; gid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; gid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { pid: string; gid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: TierGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              query: { version?: 'active' | 'draft' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                downgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder: string[]
                upgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
              }
            }
            output: TierGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                downgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder: string[]
                upgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                downgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder: string[]
                upgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                downgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder: string[]
                upgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                downgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder: string[]
                upgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                downgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
                name: string
                meta?: { isInternal?: boolean }
                tierOrder: string[]
                upgradeStrategy: 'real_time' | 'membership_anniversary' | 'tier_anniversary'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/tier/programs/:pid/tier-groups/:gid/tiers': {
      $post:
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards?: { rewardId?: string }[]
              }
            }
            output: Tier
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards?: { rewardId?: string }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards?: { rewardId?: string }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards?: { rewardId?: string }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards?: { rewardId?: string }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; gid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards?: { rewardId?: string }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/tier/programs/:pid/tiers': {
      $get:
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: { items?: Tier[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string } } & { query: { version?: 'active' | 'draft' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/loyalty/tier/programs/:pid/tiers/:tid': {
      $delete:
        | {
            input: { param: { pid: string; tid: string } }
            output: string
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; tid: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { pid: string; tid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards: { rewardId?: string }[]
              }
            }
            output: Tier
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pid: string; tid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards: { rewardId?: string }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pid: string; tid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards: { rewardId?: string }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pid: string; tid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards: { rewardId?: string }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pid: string; tid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards: { rewardId?: string }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { pid: string; tid: string } } & {
              json: {
                accessConditions: { balanceDefinitionId?: string; minimumValue?: number }[]
                imageRef?: string
                name: string
                tierRewards: { rewardId?: string }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/wallet/passes/:passId/installUrl/:contactId': {
      $get:
        | {
            input: { param: { passId: string; contactId: string } } & {
              query: { byExtId?: string }
            }
            output: WalletPassInstallUrl
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { passId: string; contactId: string } } & {
              query: { byExtId?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { passId: string; contactId: string } } & {
              query: { byExtId?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { passId: string; contactId: string } } & {
              query: { byExtId?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { passId: string; contactId: string } } & {
              query: { byExtId?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { passId: string; contactId: string } } & {
              query: { byExtId?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { passId: string; contactId: string } } & {
              query: { byExtId?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { passId: string; contactId: string } } & {
              query: { byExtId?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/wallet/passes/:installationId/redeem': {
      $post:
        | {
            input: { param: { installationId: string } } & { json: WalletPassRedeemRequest }
            output: WalletPassRedeemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { installationId: string } } & { json: WalletPassRedeemRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { installationId: string } } & { json: WalletPassRedeemRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { installationId: string } } & { json: WalletPassRedeemRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { installationId: string } } & { json: WalletPassRedeemRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { installationId: string } } & { json: WalletPassRedeemRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { installationId: string } } & { json: WalletPassRedeemRequest }
            output: ErrorModel
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/automation/catalog': {
      $get:
        | {
            input: {
              query: {
                category?:
                  | 'contacts'
                  | 'messaging'
                  | 'forms'
                  | 'ecommerce'
                  | 'email'
                  | 'whatsapp'
                  | 'webhooks'
                  | 'automations'
                  | 'conversations'
                  | 'wallet'
                  | 'deals'
                  | 'meetings'
                  | 'quote'
                  | 'loyalty'
                  | 'phone'
                  | 'website'
                  | 'payment'
                  | 'push'
                  | 'product'
                  | 'custom'
                  | 'conditions'
                  | 'crm'
              }
            }
            output: {
              triggers?: {
                type?: string
                category?: string
                description?: string
                event_names?: string[]
                readiness?: string
              }[]
              unavailable_triggers?: {
                type?: string
                category?: string
                requires?: string
                message?: string
              }[]
              steps?: {
                type?: string
                category?: string
                description?: string
                unavailable_fields?: string[]
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                category?:
                  | 'contacts'
                  | 'messaging'
                  | 'forms'
                  | 'ecommerce'
                  | 'email'
                  | 'whatsapp'
                  | 'webhooks'
                  | 'automations'
                  | 'conversations'
                  | 'wallet'
                  | 'deals'
                  | 'meetings'
                  | 'quote'
                  | 'loyalty'
                  | 'phone'
                  | 'website'
                  | 'payment'
                  | 'push'
                  | 'product'
                  | 'custom'
                  | 'conditions'
                  | 'crm'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                category?:
                  | 'contacts'
                  | 'messaging'
                  | 'forms'
                  | 'ecommerce'
                  | 'email'
                  | 'whatsapp'
                  | 'webhooks'
                  | 'automations'
                  | 'conversations'
                  | 'wallet'
                  | 'deals'
                  | 'meetings'
                  | 'quote'
                  | 'loyalty'
                  | 'phone'
                  | 'website'
                  | 'payment'
                  | 'push'
                  | 'product'
                  | 'custom'
                  | 'conditions'
                  | 'crm'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                category?:
                  | 'contacts'
                  | 'messaging'
                  | 'forms'
                  | 'ecommerce'
                  | 'email'
                  | 'whatsapp'
                  | 'webhooks'
                  | 'automations'
                  | 'conversations'
                  | 'wallet'
                  | 'deals'
                  | 'meetings'
                  | 'quote'
                  | 'loyalty'
                  | 'phone'
                  | 'website'
                  | 'payment'
                  | 'push'
                  | 'product'
                  | 'custom'
                  | 'conditions'
                  | 'crm'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                category?:
                  | 'contacts'
                  | 'messaging'
                  | 'forms'
                  | 'ecommerce'
                  | 'email'
                  | 'whatsapp'
                  | 'webhooks'
                  | 'automations'
                  | 'conversations'
                  | 'wallet'
                  | 'deals'
                  | 'meetings'
                  | 'quote'
                  | 'loyalty'
                  | 'phone'
                  | 'website'
                  | 'payment'
                  | 'push'
                  | 'product'
                  | 'custom'
                  | 'conditions'
                  | 'crm'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/automation/catalog/:type/schema': {
      $get:
        | {
            input: { param: { type: string } }
            output: {
              title?: string
              description?: string
              'x-kind'?: 'trigger' | 'step'
              type?: string
              properties?: { [key: string]: unknown }
              required?: string[]
              additionalProperties?: boolean
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { type: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { type: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/automation/workflows': {
      $get:
        | {
            input: {
              query: {
                name?: string
                status?: 'active' | 'pause' | 'inactive'
                limit?: unknown
                offset?: unknown
                triggerTypes?: string
              }
            }
            output: {
              total_workflows_count?: bigint
              workflows?: { id?: bigint; name?: string; status?: string }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                status?: 'active' | 'pause' | 'inactive'
                limit?: unknown
                offset?: unknown
                triggerTypes?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                name?: string
                status?: 'active' | 'pause' | 'inactive'
                limit?: unknown
                offset?: unknown
                triggerTypes?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                name?: string
                status?: 'active' | 'pause' | 'inactive'
                limit?: unknown
                offset?: unknown
                triggerTypes?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: string | null
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
              }
            }
            output: {
              id?: bigint
              status?: string
              warnings?: { path?: string; code?: string; message?: string; template_id?: number }[]
              definition?: AutomationWorkflowDefinition
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: string | null
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
              }
            }
            output: ErrorModel & { errors?: { path?: string; code?: string; message?: string }[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: string | null
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: string | null
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: string | null
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 424
          }
        | {
            input: {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: string | null
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/automation/workflows/validate': {
      $post:
        | {
            input: { query: { workflow_id?: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version?: string
                confirm_contact_exit?: boolean
              }
            }
            output: {
              valid?: boolean
              errors?: { path?: string; code?: string; message?: string }[]
              warnings?: { path?: string; code?: string; message?: string; template_id?: number }[]
              definition?: AutomationWorkflowDefinition
              changes?: { [key: string]: unknown }
              impact?: { [key: string]: unknown }
              current_version?: string
              unsupported?: { [key: string]: unknown }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { workflow_id?: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version?: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { workflow_id?: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version?: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { workflow_id?: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version?: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { workflow_id?: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version?: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { workflow_id?: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version?: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/automation/workflows/:workflowId': {
      $get:
        | {
            input: { param: { workflowId: unknown } } & { query: { format?: 'request' } }
            output: AutomationWorkflowDefinition | AutomationWorkflowEditable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflowId: unknown } } & { query: { format?: 'request' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workflowId: unknown } } & { query: { format?: 'request' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workflowId: unknown } } & { query: { format?: 'request' } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { workflowId: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version: string
                confirm_contact_exit?: boolean
              }
            }
            output: {
              id?: bigint
              status?: string
              version?: string
              warnings?: { path?: string; code?: string; message?: string; template_id?: number }[]
              changes?: { [key: string]: unknown }
              impact?: { [key: string]: unknown }
              definition?: AutomationWorkflowDefinition
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel & { errors?: { path?: string; code?: string; message?: string }[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel & {
              current_version?: string
              unsupported?: { [key: string]: unknown }[]
              impact?: { [key: string]: unknown }
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: {
                name: string
                description?: string
                reentry?: { allowed?: boolean; delay?: string }
                triggers: {
                  id?: number | string
                  type:
                    | 'added_to_lists'
                    | 'order_created'
                    | 'cart_updated'
                    | 'custom_event'
                    | 'contact_match_one_segment'
                    | 'anniversary'
                    | 'page_visited'
                    | 'removed_from_lists'
                    | 'manual_trigger'
                  lists?: { id: number; name: string }[]
                  event_name?: string
                  segment?: { id: number; name: string }
                  schedule?: { [key: string]: unknown }
                  attribute?: string
                  when?: 'same_day' | 'before_the_date' | 'after_the_date'
                  offset?: { duration: number; unit: 'day' | 'week' | 'month' }
                }[]
                steps: {
                  id: number | string
                  type:
                    | 'send_email'
                    | 'time_delay'
                    | 'add_to_list'
                    | 'remove_from_list'
                    | 'update_contact_attribute'
                    | 'call_webhook'
                    | 'send_sms'
                    | 'delete_contact'
                    | 'blocklist_contact'
                    | 'start_another_workflow'
                    | 'go_to_step'
                    | 'percentage_split'
                  next: (number | null) | (string | null)
                  send_email?: { [key: string]: unknown }
                  time_delay?: { [key: string]: unknown }
                  add_to_list?: { [key: string]: unknown }
                  remove_from_list?: { [key: string]: unknown }
                  update_contact_attribute?: { [key: string]: unknown }
                  call_webhook?: { [key: string]: unknown }
                  send_sms?: { [key: string]: unknown }
                  delete_contact?: { [key: string]: unknown }
                  blocklist_contact?: { [key: string]: unknown }
                  start_another_workflow?: { [key: string]: unknown }
                  go_to_step?: { [key: string]: unknown }
                  percentage_split?: { [key: string]: unknown }
                }[]
                version: string
                confirm_contact_exit?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/automation/workflows/:workflowId/metrics': {
      $get:
        | {
            input: { param: { workflowId: unknown } } & {
              query: {
                date_range?: 'last_7_days' | 'last_30_days' | 'last_90_days'
                from_date?: string
                to_date?: string
                include?: 'steps'
              }
            }
            output: AutomationWorkflowMetrics
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflowId: unknown } } & {
              query: {
                date_range?: 'last_7_days' | 'last_30_days' | 'last_90_days'
                from_date?: string
                to_date?: string
                include?: 'steps'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workflowId: unknown } } & {
              query: {
                date_range?: 'last_7_days' | 'last_30_days' | 'last_90_days'
                from_date?: string
                to_date?: string
                include?: 'steps'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workflowId: unknown } } & {
              query: {
                date_range?: 'last_7_days' | 'last_30_days' | 'last_90_days'
                from_date?: string
                to_date?: string
                include?: 'steps'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workflowId: unknown } } & {
              query: {
                date_range?: 'last_7_days' | 'last_30_days' | 'last_90_days'
                from_date?: string
                to_date?: string
                include?: 'steps'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workflowId: unknown } } & {
              query: {
                date_range?: 'last_7_days' | 'last_30_days' | 'last_90_days'
                from_date?: string
                to_date?: string
                include?: 'steps'
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/automation/workflows/:workflowId/status': {
      $put:
        | {
            input: { param: { workflowId: unknown } } & {
              json: { status: 'active' | 'pause' | 'inactive' }
            }
            output: { status?: boolean; reason?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: { status: 'active' | 'pause' | 'inactive' }
            }
            output: ErrorModel | { error: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: { status: 'active' | 'pause' | 'inactive' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: { status: 'active' | 'pause' | 'inactive' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: { status: 'active' | 'pause' | 'inactive' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: { status: 'active' | 'pause' | 'inactive' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: { status: 'active' | 'pause' | 'inactive' }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { workflowId: unknown } } & {
              json: { status: 'active' | 'pause' | 'inactive' }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/emailCampaigns': {
      $get:
        | {
            input: {
              query: {
                type?: 'classic' | 'trigger'
                status?:
                  | 'suspended'
                  | 'archive'
                  | 'sent'
                  | 'queued'
                  | 'draft'
                  | 'inProcess'
                  | 'inReview'
                  | 'cancelling'
                  | 'cancelled'
                statistics?: 'globalStats' | 'linksStats' | 'statsByDomain'
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                excludeHtmlContent?: string
                excludePdfAttachment?: string
              }
            }
            output: {
              campaigns?: (GetExtendedCampaignOverview & {
                recipients: GetCampaignRecipients
                shareLink?: string
                statistics: GetExtendedCampaignStats
              })[]
              count?: bigint
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                type?: 'classic' | 'trigger'
                status?:
                  | 'suspended'
                  | 'archive'
                  | 'sent'
                  | 'queued'
                  | 'draft'
                  | 'inProcess'
                  | 'inReview'
                  | 'cancelling'
                  | 'cancelled'
                statistics?: 'globalStats' | 'linksStats' | 'statsByDomain'
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                excludeHtmlContent?: string
                excludePdfAttachment?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                abTesting?: boolean
                attachmentUrl?: string
                emailExpirationDate?: { duration?: bigint; unit?: 'days' | 'weeks' | 'months' }
                footer?: string
                header?: string
                htmlContent?: string
                htmlUrl?: string
                increaseRate?: bigint
                initialQuota?: bigint
                inlineImageActivation?: boolean
                ipWarmupEnable?: boolean
                mirrorActive?: boolean
                name: string
                params?: { [key: string]: any }
                previewText?: string
                recipients?: {
                  exclusionListIds?: bigint[]
                  exclusionSegmentIds?: bigint[]
                  listIds?: bigint[]
                  segmentIds?: bigint[]
                }
                replyTo?: string
                scheduledAt?: string
                sendAtBestTime?: boolean
                sender: { email?: string; id?: bigint; name?: string }
                splitRule?: bigint
                subject?: string
                subjectA?: string
                subjectB?: string
                tag?: string
                templateId?: bigint
                toField?: string
                unsubscriptionPageId?: string
                updateFormId?: string
                utmCampaign?: string
                utmContent?: string
                utmId?: string
                utmMedium?: string
                utmSource?: string
                utmTerm?: string
                winnerCriteria?: 'open' | 'click'
                winnerDelay?: bigint
              }
            }
            output: { id: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                abTesting?: boolean
                attachmentUrl?: string
                emailExpirationDate?: { duration?: bigint; unit?: 'days' | 'weeks' | 'months' }
                footer?: string
                header?: string
                htmlContent?: string
                htmlUrl?: string
                increaseRate?: bigint
                initialQuota?: bigint
                inlineImageActivation?: boolean
                ipWarmupEnable?: boolean
                mirrorActive?: boolean
                name: string
                params?: { [key: string]: any }
                previewText?: string
                recipients?: {
                  exclusionListIds?: bigint[]
                  exclusionSegmentIds?: bigint[]
                  listIds?: bigint[]
                  segmentIds?: bigint[]
                }
                replyTo?: string
                scheduledAt?: string
                sendAtBestTime?: boolean
                sender: { email?: string; id?: bigint; name?: string }
                splitRule?: bigint
                subject?: string
                subjectA?: string
                subjectB?: string
                tag?: string
                templateId?: bigint
                toField?: string
                unsubscriptionPageId?: string
                updateFormId?: string
                utmCampaign?: string
                utmContent?: string
                utmId?: string
                utmMedium?: string
                utmSource?: string
                utmTerm?: string
                winnerCriteria?: 'open' | 'click'
                winnerDelay?: bigint
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                abTesting?: boolean
                attachmentUrl?: string
                emailExpirationDate?: { duration?: bigint; unit?: 'days' | 'weeks' | 'months' }
                footer?: string
                header?: string
                htmlContent?: string
                htmlUrl?: string
                increaseRate?: bigint
                initialQuota?: bigint
                inlineImageActivation?: boolean
                ipWarmupEnable?: boolean
                mirrorActive?: boolean
                name: string
                params?: { [key: string]: any }
                previewText?: string
                recipients?: {
                  exclusionListIds?: bigint[]
                  exclusionSegmentIds?: bigint[]
                  listIds?: bigint[]
                  segmentIds?: bigint[]
                }
                replyTo?: string
                scheduledAt?: string
                sendAtBestTime?: boolean
                sender: { email?: string; id?: bigint; name?: string }
                splitRule?: bigint
                subject?: string
                subjectA?: string
                subjectB?: string
                tag?: string
                templateId?: bigint
                toField?: string
                unsubscriptionPageId?: string
                updateFormId?: string
                utmCampaign?: string
                utmContent?: string
                utmId?: string
                utmMedium?: string
                utmSource?: string
                utmTerm?: string
                winnerCriteria?: 'open' | 'click'
                winnerDelay?: bigint
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 405
          }
    }
  } & {
    '/emailCampaigns/images': {
      $post:
        | {
            input: { json: { imageUrl: string; name?: string } }
            output: { url?: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { imageUrl: string; name?: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/emailCampaigns/:campaignId': {
      $delete:
        | {
            input: { param: { campaignId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { campaignId: unknown } } & {
              query: {
                statistics?:
                  | 'globalStats'
                  | 'linksStats'
                  | 'statsByDomain'
                  | 'statsByDevice'
                  | 'statsByBrowser'
                excludeHtmlContent?: string
              }
            }
            output: GetExtendedCampaignOverview & {
              recipients: GetCampaignRecipients
              statistics: GetExtendedCampaignStats
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaignId: unknown } } & {
              query: {
                statistics?:
                  | 'globalStats'
                  | 'linksStats'
                  | 'statsByDomain'
                  | 'statsByDevice'
                  | 'statsByBrowser'
                excludeHtmlContent?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } } & {
              query: {
                statistics?:
                  | 'globalStats'
                  | 'linksStats'
                  | 'statsByDomain'
                  | 'statsByDevice'
                  | 'statsByBrowser'
                excludeHtmlContent?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                abTesting?: boolean
                attachmentUrl?: string
                emailExpirationDate?: { duration?: bigint; unit?: 'days' | 'weeks' | 'months' }
                footer?: string
                header?: string
                htmlContent?: string
                htmlUrl?: string
                increaseRate?: bigint
                initialQuota?: bigint
                inlineImageActivation?: boolean
                ipWarmupEnable?: boolean
                mirrorActive?: boolean
                name?: string
                params?: { [key: string]: any }
                previewText?: string
                recipients?: {
                  exclusionListIds?: bigint[]
                  exclusionSegmentIds?: bigint[]
                  listIds?: bigint[]
                  segmentIds?: bigint[]
                }
                recurring?: boolean
                replyTo?: string
                scheduledAt?: string
                sendAtBestTime?: boolean
                sender?: { email?: string; id?: bigint; name?: string }
                splitRule?: bigint
                subject?: string
                subjectA?: string
                subjectB?: string
                tag?: string
                toField?: string
                unsubscriptionPageId?: string
                updateFormId?: string
                utmCampaign?: string
                utmContent?: string
                utmId?: string
                utmMedium?: string
                utmSource?: string
                utmTerm?: string
                winnerCriteria?: 'open' | 'click'
                winnerDelay?: bigint
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                abTesting?: boolean
                attachmentUrl?: string
                emailExpirationDate?: { duration?: bigint; unit?: 'days' | 'weeks' | 'months' }
                footer?: string
                header?: string
                htmlContent?: string
                htmlUrl?: string
                increaseRate?: bigint
                initialQuota?: bigint
                inlineImageActivation?: boolean
                ipWarmupEnable?: boolean
                mirrorActive?: boolean
                name?: string
                params?: { [key: string]: any }
                previewText?: string
                recipients?: {
                  exclusionListIds?: bigint[]
                  exclusionSegmentIds?: bigint[]
                  listIds?: bigint[]
                  segmentIds?: bigint[]
                }
                recurring?: boolean
                replyTo?: string
                scheduledAt?: string
                sendAtBestTime?: boolean
                sender?: { email?: string; id?: bigint; name?: string }
                splitRule?: bigint
                subject?: string
                subjectA?: string
                subjectB?: string
                tag?: string
                toField?: string
                unsubscriptionPageId?: string
                updateFormId?: string
                utmCampaign?: string
                utmContent?: string
                utmId?: string
                utmMedium?: string
                utmSource?: string
                utmTerm?: string
                winnerCriteria?: 'open' | 'click'
                winnerDelay?: bigint
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                abTesting?: boolean
                attachmentUrl?: string
                emailExpirationDate?: { duration?: bigint; unit?: 'days' | 'weeks' | 'months' }
                footer?: string
                header?: string
                htmlContent?: string
                htmlUrl?: string
                increaseRate?: bigint
                initialQuota?: bigint
                inlineImageActivation?: boolean
                ipWarmupEnable?: boolean
                mirrorActive?: boolean
                name?: string
                params?: { [key: string]: any }
                previewText?: string
                recipients?: {
                  exclusionListIds?: bigint[]
                  exclusionSegmentIds?: bigint[]
                  listIds?: bigint[]
                  segmentIds?: bigint[]
                }
                recurring?: boolean
                replyTo?: string
                scheduledAt?: string
                sendAtBestTime?: boolean
                sender?: { email?: string; id?: bigint; name?: string }
                splitRule?: bigint
                subject?: string
                subjectA?: string
                subjectB?: string
                tag?: string
                toField?: string
                unsubscriptionPageId?: string
                updateFormId?: string
                utmCampaign?: string
                utmContent?: string
                utmId?: string
                utmMedium?: string
                utmSource?: string
                utmTerm?: string
                winnerCriteria?: 'open' | 'click'
                winnerDelay?: bigint
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                abTesting?: boolean
                attachmentUrl?: string
                emailExpirationDate?: { duration?: bigint; unit?: 'days' | 'weeks' | 'months' }
                footer?: string
                header?: string
                htmlContent?: string
                htmlUrl?: string
                increaseRate?: bigint
                initialQuota?: bigint
                inlineImageActivation?: boolean
                ipWarmupEnable?: boolean
                mirrorActive?: boolean
                name?: string
                params?: { [key: string]: any }
                previewText?: string
                recipients?: {
                  exclusionListIds?: bigint[]
                  exclusionSegmentIds?: bigint[]
                  listIds?: bigint[]
                  segmentIds?: bigint[]
                }
                recurring?: boolean
                replyTo?: string
                scheduledAt?: string
                sendAtBestTime?: boolean
                sender?: { email?: string; id?: bigint; name?: string }
                splitRule?: bigint
                subject?: string
                subjectA?: string
                subjectB?: string
                tag?: string
                toField?: string
                unsubscriptionPageId?: string
                updateFormId?: string
                utmCampaign?: string
                utmContent?: string
                utmId?: string
                utmMedium?: string
                utmSource?: string
                utmTerm?: string
                winnerCriteria?: 'open' | 'click'
                winnerDelay?: bigint
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 405
          }
    }
  } & {
    '/emailCampaigns/:campaignId/abTestCampaignResult': {
      $get:
        | {
            input: { param: { campaignId: unknown } }
            output: {
              clickRate?: string
              clickedLinks?: { 'Version A': AbTestVersionClicks; 'Version B': AbTestVersionClicks }
              openRate?: string
              statistics?: {
                clicks: AbTestVersionStats
                complaints: AbTestVersionStats
                hardBounces: AbTestVersionStats
                openers: AbTestVersionStats
                softBounces: AbTestVersionStats
                unsubscribed: AbTestVersionStats
              }
              winningCriteria?: 'Open' | 'Click'
              winningSubjectLine?: string
              winningVersion?: 'notAvailable' | 'pending' | 'tie' | 'A' | 'B'
              winningVersionRate?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/emailCampaigns/:campaignId/exportRecipients': {
      $post:
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                notifyURL?: string
                recipientsType:
                  | 'all'
                  | 'nonClickers'
                  | 'nonOpeners'
                  | 'clickers'
                  | 'openers'
                  | 'softBounces'
                  | 'hardBounces'
                  | 'unsubscribed'
              }
            }
            output: { processId: bigint }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                notifyURL?: string
                recipientsType:
                  | 'all'
                  | 'nonClickers'
                  | 'nonOpeners'
                  | 'clickers'
                  | 'openers'
                  | 'softBounces'
                  | 'hardBounces'
                  | 'unsubscribed'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                notifyURL?: string
                recipientsType:
                  | 'all'
                  | 'nonClickers'
                  | 'nonOpeners'
                  | 'clickers'
                  | 'openers'
                  | 'softBounces'
                  | 'hardBounces'
                  | 'unsubscribed'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/emailCampaigns/:campaignId/sendNow': {
      $post:
        | {
            input: { param: { campaignId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/emailCampaigns/:campaignId/sendReport': {
      $post:
        | {
            input: { param: { campaignId: unknown } } & { json: SendReport }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } } & { json: SendReport }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } } & { json: SendReport }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/emailCampaigns/:campaignId/sendTest': {
      $post:
        | {
            input: { param: { campaignId: unknown } } & { json: SendTestEmail }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } } & { json: SendTestEmail }
            output: PostSendFailed
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } } & { json: SendTestEmail }
            output: PostSendFailed
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/emailCampaigns/:campaignId/sharedUrl': {
      $get:
        | {
            input: { param: { campaignId: unknown } }
            output: { sharedUrl: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { campaignId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 405
          }
    }
  } & {
    '/emailCampaigns/:campaignId/status': {
      $put:
        | {
            input: { param: { campaignId: unknown } } & { json: UpdateCampaignStatus }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } } & { json: UpdateCampaignStatus }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } } & { json: UpdateCampaignStatus }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smsCampaigns': {
      $get:
        | {
            input: {
              query: {
                status?: 'suspended' | 'archive' | 'sent' | 'queued' | 'draft' | 'inProcess'
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              campaigns?: (GetSmsCampaignOverview & {
                recipients: GetCampaignRecipients
                statistics: GetSmsCampaignStats
              })[]
              count?: bigint
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                status?: 'suspended' | 'archive' | 'sent' | 'queued' | 'draft' | 'inProcess'
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                content: string
                name: string
                organisationPrefix?: string
                recipients?: { exclusionListIds?: bigint[]; listIds: bigint[] }
                scheduledAt?: string
                sender: string
                unicodeEnabled?: boolean
                unsubscribeInstruction?: string
              }
            }
            output: { id: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                content: string
                name: string
                organisationPrefix?: string
                recipients?: { exclusionListIds?: bigint[]; listIds: bigint[] }
                scheduledAt?: string
                sender: string
                unicodeEnabled?: boolean
                unsubscribeInstruction?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smsCampaigns/:campaignId': {
      $delete:
        | {
            input: { param: { campaignId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { campaignId: unknown } }
            output: GetSmsCampaignOverview & {
              recipients: {
                exclusionLists?: { id?: bigint; name?: string }[]
                lists?: { id?: bigint; name?: string }[]
              }
              statistics: GetSmsCampaignStats
              tags?: string[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                content?: string
                name?: string
                organisationPrefix?: string
                recipients?: { exclusionListIds?: bigint[]; listIds: bigint[] }
                scheduledAt?: string
                sender?: string
                unicodeEnabled?: boolean
                unsubscribeInstruction?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                content?: string
                name?: string
                organisationPrefix?: string
                recipients?: { exclusionListIds?: bigint[]; listIds: bigint[] }
                scheduledAt?: string
                sender?: string
                unicodeEnabled?: boolean
                unsubscribeInstruction?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                content?: string
                name?: string
                organisationPrefix?: string
                recipients?: { exclusionListIds?: bigint[]; listIds: bigint[] }
                scheduledAt?: string
                sender?: string
                unicodeEnabled?: boolean
                unsubscribeInstruction?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smsCampaigns/:campaignId/exportRecipients': {
      $post:
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                notifyURL?: string
                recipientsType:
                  | 'all'
                  | 'delivered'
                  | 'answered'
                  | 'softBounces'
                  | 'hardBounces'
                  | 'unsubscribed'
              }
            }
            output: { processId: bigint }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                notifyURL?: string
                recipientsType:
                  | 'all'
                  | 'delivered'
                  | 'answered'
                  | 'softBounces'
                  | 'hardBounces'
                  | 'unsubscribed'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                notifyURL?: string
                recipientsType:
                  | 'all'
                  | 'delivered'
                  | 'answered'
                  | 'softBounces'
                  | 'hardBounces'
                  | 'unsubscribed'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smsCampaigns/:campaignId/sendNow': {
      $post:
        | {
            input: { param: { campaignId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smsCampaigns/:campaignId/sendReport': {
      $post:
        | {
            input: { param: { campaignId: unknown } } & { json: SendReport }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } } & { json: SendReport }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } } & { json: SendReport }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smsCampaigns/:campaignId/sendTest': {
      $post:
        | {
            input: { param: { campaignId: unknown } } & { json: { phoneNumber?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } } & { json: { phoneNumber?: string } }
            output: {
              code: string
              message: string
              unexistingSms?: string[]
              withoutListSms?: string[]
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } } & { json: { phoneNumber?: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smsCampaigns/:campaignId/status': {
      $put:
        | {
            input: { param: { campaignId: unknown } } & { json: UpdateCampaignStatus }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } } & { json: UpdateCampaignStatus }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } } & { json: UpdateCampaignStatus }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/whatsappCampaigns': {
      $get:
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              campaigns?: {
                campaignName: string
                campaignStatus:
                  | 'draft'
                  | 'scheduled'
                  | 'pending'
                  | 'approved'
                  | 'running'
                  | 'suspended'
                  | 'rejected'
                  | 'sent'
                createdAt: string
                errorReason?: string
                id: bigint
                invalidatedContacts?: bigint
                modifiedAt: string
                readPercentage?: number
                scheduledAt: string
                stats?: WhatsappCampStats
                templateId: string
              }[]
              count?: bigint
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                name: string
                recipients: { excludedListIds?: bigint[]; listIds?: bigint[]; segments?: bigint[] }
                scheduledAt: string
                templateId: number
              }
            }
            output: { id: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                name: string
                recipients: { excludedListIds?: bigint[]; listIds?: bigint[]; segments?: bigint[] }
                scheduledAt: string
                templateId: number
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/whatsappCampaigns/config': {
      $get:
        | {
            input: {}
            output: {
              businessStatus?: string
              phoneNumberNameStatus?: 'APPROVED' | 'PENDING' | 'REJECTED'
              phoneNumberQuality?: 'GREEN' | 'YELLOW' | 'RED'
              sendingLimit?: string
              whatsappBusinessAccountId?: string
              whatsappBusinessAccountStatus?: 'APPROVED' | 'PENDING' | 'REJECTED'
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/whatsappCampaigns/template': {
      $post:
        | {
            input: {
              json: {
                bodyText: string
                category: 'MARKETING' | 'UTILITY'
                headerText?: string
                language: string
                mediaUrl?: string
                name: string
                source?: 'Automation' | 'Conversations'
              }
            }
            output: { id: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                bodyText: string
                category: 'MARKETING' | 'UTILITY'
                headerText?: string
                language: string
                mediaUrl?: string
                name: string
                source?: 'Automation' | 'Conversations'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/whatsappCampaigns/template-list': {
      $get:
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                source?: 'Automation' | 'Conversations'
              }
            }
            output: {
              count?: bigint
              templates?: {
                category: string
                createdAt: string
                errorReason?: string
                id: bigint
                language: string
                modifiedAt: string
                name: string
                status: string
                type: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                source?: 'Automation' | 'Conversations'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/whatsappCampaigns/template/approval/:templateId': {
      $post:
        | {
            input: { param: { templateId: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { templateId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/whatsappCampaigns/:campaignId': {
      $delete:
        | {
            input: { param: { campaignId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { campaignId: unknown } }
            output: {
              campaignName: string
              campaignStatus:
                | 'draft'
                | 'scheduled'
                | 'pending'
                | 'approved'
                | 'running'
                | 'suspended'
                | 'rejected'
                | 'sent'
              createdAt: string
              id: bigint
              modifiedAt: string
              scheduledAt?: string
              recipients: {
                excludedLists?: bigint[]
                includedLists?: bigint[]
                segments?: bigint[]
                type?: string
              }
              senderNumber: string
              stats?: WhatsappCampStats
              template: {
                body_variables?: VariablesItems[]
                button_type?: string
                category?: string
                components?: { text?: string; type?: string }[]
                contains_button?: boolean
                display_header?: boolean
                header_type?: string
                header_variables?: VariablesItems[]
                hide_footer?: boolean
                language?: string
                name?: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { campaignId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                campaignName?: string
                campaignStatus?: 'scheduled' | 'suspended'
                recipients?: { excludedListIds?: bigint[]; listIds?: bigint[]; segments?: bigint[] }
                rescheduleFor?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { campaignId: unknown } } & {
              json: {
                campaignName?: string
                campaignStatus?: 'scheduled' | 'suspended'
                recipients?: { excludedListIds?: bigint[]; listIds?: bigint[]; segments?: bigint[] }
                rescheduleFor?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/companies': {
      $get:
        | {
            input: {
              query: {
                'filters[attributes.name]'?: string
                linkedContactsIds?: unknown
                linkedDealsIds?: string
                modifiedSince?: string
                createdSince?: string
                page?: unknown
                limit?: unknown
                sort?: 'asc' | 'desc'
                sortBy?: string
              }
            }
            output: { items?: Company[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'filters[attributes.name]'?: string
                linkedContactsIds?: unknown
                linkedDealsIds?: string
                modifiedSince?: string
                createdSince?: string
                page?: unknown
                limit?: unknown
                sort?: 'asc' | 'desc'
                sortBy?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                attributes?: { [key: string]: unknown }
                countryCode?: bigint
                linkedContactsIds?: bigint[]
                linkedDealsIds?: string[]
                name: string
              }
            }
            output: { id: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                attributes?: { [key: string]: unknown }
                countryCode?: bigint
                linkedContactsIds?: bigint[]
                linkedDealsIds?: string[]
                name: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/companies/import': {
      $post:
        | {
            input: { form: { file?: File; mapping?: { [key: string]: unknown } } }
            output: { processId?: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { form: { file?: File; mapping?: { [key: string]: unknown } } }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/companies/link-unlink/:id': {
      $patch:
        | {
            input: { param: { id: string } } & {
              json: {
                linkContactIds?: bigint[]
                linkDealsIds?: string[]
                unlinkContactIds?: bigint[]
                unlinkDealsIds?: string[]
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & {
              json: {
                linkContactIds?: bigint[]
                linkDealsIds?: string[]
                unlinkContactIds?: bigint[]
                unlinkDealsIds?: string[]
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/companies/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | { input: { param: { id: string } }; output: Company; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: string } } & {
              json: {
                attributes?: { [key: string]: unknown }
                countryCode?: bigint
                linkedContactsIds?: bigint[]
                linkedDealsIds?: string[]
                name?: string
              }
            }
            output: Company
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              json: {
                attributes?: { [key: string]: unknown }
                countryCode?: bigint
                linkedContactsIds?: bigint[]
                linkedDealsIds?: string[]
                name?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              json: {
                attributes?: { [key: string]: unknown }
                countryCode?: bigint
                linkedContactsIds?: bigint[]
                linkedDealsIds?: string[]
                name?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/crm/attributes': {
      $post:
        | {
            input: {
              json: {
                attributeType:
                  | 'text'
                  | 'user'
                  | 'number'
                  | 'single-select'
                  | 'date'
                  | 'boolean'
                  | 'multi-choice'
                description?: string
                label: string
                objectType: 'companies' | 'deals'
                optionsLabels?: string[]
              }
            }
            output: { id: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                attributeType:
                  | 'text'
                  | 'user'
                  | 'number'
                  | 'single-select'
                  | 'date'
                  | 'boolean'
                  | 'multi-choice'
                description?: string
                label: string
                objectType: 'companies' | 'deals'
                optionsLabels?: string[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/crm/attributes/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: string } } & {
              json: {
                label?: string
                optionsLabels?: { key: string; value: string }[]
                objectType?: 'companies' | 'deals'
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & {
              json: {
                label?: string
                optionsLabels?: { key: string; value: string }[]
                objectType?: 'companies' | 'deals'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              json: {
                label?: string
                optionsLabels?: { key: string; value: string }[]
                objectType?: 'companies' | 'deals'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/crm/attributes/companies': {
      $get:
        | {
            input: {}
            output: {
              internalName?: string
              attributeTypeName?: string
              label?: string
              attributeOptions?: { key?: string; value?: string }[]
              isRequired?: boolean
              isValueReadonly?: boolean
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/crm/attributes/deals': {
      $get:
        | {
            input: {}
            output: {
              internalName?: string
              attributeTypeName?: string
              label?: string
              attributeOptions?: { key?: string; value?: string }[]
              isRequired?: boolean
              isValueReadonly?: boolean
            }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/crm/deals': {
      $get:
        | {
            input: {
              query: {
                'filters[attributes.deal_name]'?: string
                'filters[attributes.deal_owner]'?: string
                'filters[attributes.deal_stage]'?: string
                'filters[attributes.pipeline]'?: string
                'filters[linkedCompaniesIds]'?: string
                'filters[linkedContactsIds]'?: string
                modifiedSince?: string
                createdSince?: string
                offset?: unknown
                limit?: unknown
                sort?: 'asc' | 'desc'
                sortBy?: string
              }
            }
            output: { items?: Deal[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'filters[attributes.deal_name]'?: string
                'filters[attributes.deal_owner]'?: string
                'filters[attributes.deal_stage]'?: string
                'filters[attributes.pipeline]'?: string
                'filters[linkedCompaniesIds]'?: string
                'filters[linkedContactsIds]'?: string
                modifiedSince?: string
                createdSince?: string
                offset?: unknown
                limit?: unknown
                sort?: 'asc' | 'desc'
                sortBy?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                attributes?: { [key: string]: unknown }
                linkedCompaniesIds?: string[]
                linkedContactsIds?: bigint[]
                name: string
              }
            }
            output: { id: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                attributes?: { [key: string]: unknown }
                linkedCompaniesIds?: string[]
                linkedContactsIds?: bigint[]
                name: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/crm/deals/import': {
      $post:
        | {
            input: { form: { file?: File; mapping?: { [key: string]: unknown } } }
            output: { processId?: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { form: { file?: File; mapping?: { [key: string]: unknown } } }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/crm/deals/link-unlink/:id': {
      $patch:
        | {
            input: { param: { id: string } } & {
              json: {
                linkCompanyIds?: string[]
                linkContactIds?: bigint[]
                unlinkCompanyIds?: string[]
                unlinkContactIds?: bigint[]
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & {
              json: {
                linkCompanyIds?: string[]
                linkContactIds?: bigint[]
                unlinkCompanyIds?: string[]
                unlinkContactIds?: bigint[]
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/crm/deals/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | { input: { param: { id: string } }; output: Deal; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: string } } & {
              json: {
                attributes?: { [key: string]: unknown }
                linkedCompaniesIds?: string[]
                linkedContactsIds?: bigint[]
                name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & {
              json: {
                attributes?: { [key: string]: unknown }
                linkedCompaniesIds?: string[]
                linkedContactsIds?: bigint[]
                name?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              json: {
                attributes?: { [key: string]: unknown }
                linkedCompaniesIds?: string[]
                linkedContactsIds?: bigint[]
                name?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/crm/files': {
      $get:
        | {
            input: {
              query: {
                entity?: 'companies' | 'deals' | 'contacts'
                entityIds?: string
                dateFrom?: unknown
                dateTo?: unknown
                offset?: unknown
                limit?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: FileData[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                entity?: 'companies' | 'deals' | 'contacts'
                entityIds?: string
                dateFrom?: unknown
                dateTo?: unknown
                offset?: unknown
                limit?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { form: { companyId?: string; contactId?: bigint; dealId?: string; file: File } }
            output: FileData
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { form: { companyId?: string; contactId?: bigint; dealId?: string; file: File } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/crm/files/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { id: string } }
            output: { fileUrl?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/crm/files/:id/data': {
      $get:
        | { input: { param: { id: string } }; output: FileData; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/crm/notes': {
      $get:
        | {
            input: {
              query: {
                entity?: 'companies' | 'deals' | 'contacts'
                entityIds?: string
                dateFrom?: unknown
                dateTo?: unknown
                offset?: unknown
                limit?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: Note[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                entity?: 'companies' | 'deals' | 'contacts'
                entityIds?: string
                dateFrom?: unknown
                dateTo?: unknown
                offset?: unknown
                limit?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | { input: { json: NoteData }; output: { id?: string }; outputFormat: 'json'; status: 200 }
        | {
            input: { json: NoteData }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | { input: { json: NoteData }; output: ErrorModel; outputFormat: 'json'; status: 415 }
    }
  } & {
    '/crm/notes/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | { input: { param: { id: string } }; output: Note; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: string } } & { json: NoteData }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { json: NoteData }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: NoteData }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { json: NoteData }
            output: ErrorModel
            outputFormat: 'json'
            status: 415
          }
    }
  } & {
    '/crm/pipeline/details': {
      $get:
        | { input: {}; output: Pipeline; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/crm/pipeline/details/all': {
      $get:
        | { input: {}; output: Pipelines; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorModel; outputFormat: 'json'; status: 400 }
    }
  } & {
    '/crm/pipeline/details/:pipelineID': {
      $get:
        | {
            input: { param: { pipelineID: string } }
            output: Pipelines
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pipelineID: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/crm/tasks': {
      $get:
        | {
            input: {
              query: {
                'filter[type]'?: string
                'filter[status]'?: 'done' | 'undone'
                'filter[date]'?: 'overdue' | 'today' | 'tomorrow' | 'week' | 'range'
                'filter[assignTo]'?: string
                'filter[contacts]'?: string
                'filter[deals]'?: string
                'filter[companies]'?: string
                dateFrom?: unknown
                dateTo?: unknown
                offset?: unknown
                limit?: unknown
                sort?: 'asc' | 'desc'
                sortBy?: string
              }
            }
            output: { items?: Task[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'filter[type]'?: string
                'filter[status]'?: 'done' | 'undone'
                'filter[date]'?: 'overdue' | 'today' | 'tomorrow' | 'week' | 'range'
                'filter[assignTo]'?: string
                'filter[contacts]'?: string
                'filter[deals]'?: string
                'filter[companies]'?: string
                dateFrom?: unknown
                dateTo?: unknown
                offset?: unknown
                limit?: unknown
                sort?: 'asc' | 'desc'
                sortBy?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                assignToId?: string
                companiesIds?: string[]
                contactsIds?: number[]
                date: string
                dealsIds?: string[]
                done?: boolean
                duration?: bigint
                name: string
                notes?: string
                reminder?: TaskReminder
                taskTypeId: string
              }
            }
            output: { id: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                assignToId?: string
                companiesIds?: string[]
                contactsIds?: number[]
                date: string
                dealsIds?: string[]
                done?: boolean
                duration?: bigint
                name: string
                notes?: string
                reminder?: TaskReminder
                taskTypeId: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/crm/tasks/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | { input: { param: { id: string } }; output: Task; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: string } } & {
              json: {
                assignToId?: string
                companiesIds?: string[]
                contactsIds?: number[]
                date?: string
                dealsIds?: string[]
                done?: boolean
                duration?: bigint
                name?: string
                notes?: string
                reminder?: TaskReminder
                taskTypeId?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & {
              json: {
                assignToId?: string
                companiesIds?: string[]
                contactsIds?: number[]
                date?: string
                dealsIds?: string[]
                done?: boolean
                duration?: bigint
                name?: string
                notes?: string
                reminder?: TaskReminder
                taskTypeId?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              json: {
                assignToId?: string
                companiesIds?: string[]
                contactsIds?: number[]
                date?: string
                dealsIds?: string[]
                done?: boolean
                duration?: bigint
                name?: string
                notes?: string
                reminder?: TaskReminder
                taskTypeId?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/crm/tasktypes': {
      $get:
        | {
            input: {}
            output: { id?: string; title?: string }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/whatsapp/sendMessage': {
      $post:
        | {
            input: {
              json:
                | {
                    contactNumbers: string[]
                    params?: { [key: string]: unknown }
                    senderNumber: string
                    templateId: number
                  }
                | { contactNumbers: string[]; senderNumber: string; text: string }
            }
            output: { messageId: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json:
                | {
                    contactNumbers: string[]
                    params?: { [key: string]: unknown }
                    senderNumber: string
                    templateId: number
                  }
                | { contactNumbers: string[]; senderNumber: string; text: string }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/whatsapp/statistics/events': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                startDate?: string
                endDate?: string
                days?: unknown
                contactNumber?: string
                event?:
                  | 'sent'
                  | 'delivered'
                  | 'read'
                  | 'error'
                  | 'unsubscribe'
                  | 'reply'
                  | 'soft-bounce'
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              events?: {
                body?: string
                contactNumber: string
                date: string
                event:
                  | 'sent'
                  | 'delivered'
                  | 'read'
                  | 'error'
                  | 'unsubscribe'
                  | 'reply'
                  | 'soft-bounce'
                mediaUrl?: string
                messageId: string
                reason?: string
                senderNumber: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                startDate?: string
                endDate?: string
                days?: unknown
                contactNumber?: string
                event?:
                  | 'sent'
                  | 'delivered'
                  | 'read'
                  | 'error'
                  | 'unsubscribe'
                  | 'reply'
                  | 'soft-bounce'
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smtp/blockedContacts': {
      $get:
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                senders?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              contacts?: {
                blockedAt: string
                email: string
                reason: {
                  code?:
                    | 'unsubscribedViaMA'
                    | 'unsubscribedViaEmail'
                    | 'adminBlocked'
                    | 'unsubscribedViaApi'
                    | 'hardBounce'
                    | 'contactFlaggedAsSpam'
                  message?: string
                }
                senderEmail: string
              }[]
              count?: bigint
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                limit?: unknown
                offset?: unknown
                senders?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smtp/blockedContacts/:email': {
      $delete:
        | { input: { param: { email: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { email: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { email: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smtp/blockedDomains': {
      $get:
        | { input: {}; output: { domains: string[] }; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | { input: { json: { domain: string } }; output: {}; outputFormat: string; status: 201 }
        | {
            input: { json: { domain: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smtp/blockedDomains/:domain': {
      $delete:
        | { input: { param: { domain: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { domain: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { domain: string } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smtp/deleteHardbounces': {
      $post:
        | {
            input: { json: { contactEmail?: string; endDate?: string; startDate?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { json: { contactEmail?: string; endDate?: string; startDate?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { json: { contactEmail?: string; endDate?: string; startDate?: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smtp/email': {
      $post:
        | {
            input: {
              json: {
                attachment?: { content?: string; name?: string; url?: string }[]
                batchId?: string
                bcc?: {
                  contactPixelTrackingConsent?: boolean
                  email: string
                  name?: string
                  removeTrackingPixel?: boolean
                }[]
                cc?: {
                  contactPixelTrackingConsent?: boolean
                  email: string
                  name?: string
                  removeTrackingPixel?: boolean
                }[]
                headers?: { [key: string]: any }
                htmlContent?: string
                messageVersions?: {
                  bcc?: {
                    contactPixelTrackingConsent?: boolean
                    email: string
                    name?: string
                    removeTrackingPixel?: boolean
                  }[]
                  cc?: {
                    contactPixelTrackingConsent?: boolean
                    email: string
                    name?: string
                    removeTrackingPixel?: boolean
                  }[]
                  htmlContent?: string
                  params?: { [key: string]: any }
                  replyTo?: { email: string; name?: string }
                  subject?: string
                  textContent?: string
                  to: {
                    contactPixelTrackingConsent?: boolean
                    email: string
                    name?: string
                    removeTrackingPixel?: boolean
                  }[]
                }[]
                params?: { [key: string]: any }
                replyTo?: { email: string; name?: string }
                scheduledAt?: string
                sender?: { email?: string; id?: bigint; name?: string }
                subject?: string
                tags?: string[]
                templateId?: bigint
                textContent?: string
                to?: {
                  contactPixelTrackingConsent?: boolean
                  email: string
                  name?: string
                  removeTrackingPixel?: boolean
                }[]
              }
            }
            output: { messageId?: string; messageIds?: string[] }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                attachment?: { content?: string; name?: string; url?: string }[]
                batchId?: string
                bcc?: {
                  contactPixelTrackingConsent?: boolean
                  email: string
                  name?: string
                  removeTrackingPixel?: boolean
                }[]
                cc?: {
                  contactPixelTrackingConsent?: boolean
                  email: string
                  name?: string
                  removeTrackingPixel?: boolean
                }[]
                headers?: { [key: string]: any }
                htmlContent?: string
                messageVersions?: {
                  bcc?: {
                    contactPixelTrackingConsent?: boolean
                    email: string
                    name?: string
                    removeTrackingPixel?: boolean
                  }[]
                  cc?: {
                    contactPixelTrackingConsent?: boolean
                    email: string
                    name?: string
                    removeTrackingPixel?: boolean
                  }[]
                  htmlContent?: string
                  params?: { [key: string]: any }
                  replyTo?: { email: string; name?: string }
                  subject?: string
                  textContent?: string
                  to: {
                    contactPixelTrackingConsent?: boolean
                    email: string
                    name?: string
                    removeTrackingPixel?: boolean
                  }[]
                }[]
                params?: { [key: string]: any }
                replyTo?: { email: string; name?: string }
                scheduledAt?: string
                sender?: { email?: string; id?: bigint; name?: string }
                subject?: string
                tags?: string[]
                templateId?: bigint
                textContent?: string
                to?: {
                  contactPixelTrackingConsent?: boolean
                  email: string
                  name?: string
                  removeTrackingPixel?: boolean
                }[]
              }
            }
            output: { batchId?: string; messageId?: string; messageIds?: string[] }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              json: {
                attachment?: { content?: string; name?: string; url?: string }[]
                batchId?: string
                bcc?: {
                  contactPixelTrackingConsent?: boolean
                  email: string
                  name?: string
                  removeTrackingPixel?: boolean
                }[]
                cc?: {
                  contactPixelTrackingConsent?: boolean
                  email: string
                  name?: string
                  removeTrackingPixel?: boolean
                }[]
                headers?: { [key: string]: any }
                htmlContent?: string
                messageVersions?: {
                  bcc?: {
                    contactPixelTrackingConsent?: boolean
                    email: string
                    name?: string
                    removeTrackingPixel?: boolean
                  }[]
                  cc?: {
                    contactPixelTrackingConsent?: boolean
                    email: string
                    name?: string
                    removeTrackingPixel?: boolean
                  }[]
                  htmlContent?: string
                  params?: { [key: string]: any }
                  replyTo?: { email: string; name?: string }
                  subject?: string
                  textContent?: string
                  to: {
                    contactPixelTrackingConsent?: boolean
                    email: string
                    name?: string
                    removeTrackingPixel?: boolean
                  }[]
                }[]
                params?: { [key: string]: any }
                replyTo?: { email: string; name?: string }
                scheduledAt?: string
                sender?: { email?: string; id?: bigint; name?: string }
                subject?: string
                tags?: string[]
                templateId?: bigint
                textContent?: string
                to?: {
                  contactPixelTrackingConsent?: boolean
                  email: string
                  name?: string
                  removeTrackingPixel?: boolean
                }[]
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smtp/email/:identifier': {
      $delete:
        | {
            input: { param: { identifier: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { identifier: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { identifier: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smtp/emailStatus/:identifier': {
      $get:
        | {
            input: { param: { identifier: string } } & {
              query: {
                startDate?: string
                endDate?: string
                sort?: 'asc' | 'desc'
                status?: 'processed' | 'inProgress' | 'queued'
                limit?: unknown
                offset?: unknown
              }
            }
            output:
              | {
                  batches?: {
                    createdAt: string
                    scheduledAt: string
                    status: 'inProgress' | 'queued' | 'processed' | 'error'
                  }[]
                  count?: number
                }
              | {
                  createdAt: string
                  scheduledAt: string
                  status: 'inProgress' | 'queued' | 'processed' | 'error'
                }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { identifier: string } } & {
              query: {
                startDate?: string
                endDate?: string
                sort?: 'asc' | 'desc'
                status?: 'processed' | 'inProgress' | 'queued'
                limit?: unknown
                offset?: unknown
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { identifier: string } } & {
              query: {
                startDate?: string
                endDate?: string
                sort?: 'asc' | 'desc'
                status?: 'processed' | 'inProgress' | 'queued'
                limit?: unknown
                offset?: unknown
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smtp/emails': {
      $get:
        | {
            input: {
              query: {
                email?: string
                templateId?: unknown
                messageId?: string
                startDate?: string
                endDate?: string
                sort?: 'asc' | 'desc'
                limit?: unknown
                offset?: unknown
              }
            }
            output: {
              count?: bigint
              transactionalEmails?: {
                date: string
                email: string
                from?: string
                messageId: string
                subject: string
                tags?: string[]
                templateId?: bigint
                uuid: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                email?: string
                templateId?: unknown
                messageId?: string
                startDate?: string
                endDate?: string
                sort?: 'asc' | 'desc'
                limit?: unknown
                offset?: unknown
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smtp/emails/:uuid': {
      $get:
        | {
            input: { param: { uuid: string } }
            output: {
              attachmentCount?: bigint
              body?: string
              date: string
              email: string
              events: { name: string; time: string }[]
              subject: string
              templateId?: bigint
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uuid: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uuid: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smtp/log/:identifier': {
      $delete:
        | {
            input: { param: { identifier: string } } & {
              query: { from_date?: string; to_date?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { identifier: string } } & {
              query: { from_date?: string; to_date?: string }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { identifier: string } } & {
              query: { from_date?: string; to_date?: string }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smtp/statistics/aggregatedReport': {
      $get:
        | {
            input: { query: { startDate?: string; endDate?: string; days?: unknown; tag?: string } }
            output: {
              blocked?: bigint
              clicks?: bigint
              delivered?: bigint
              hardBounces?: bigint
              invalid?: bigint
              opens?: bigint
              range?: string
              requests?: bigint
              softBounces?: bigint
              spamReports?: bigint
              uniqueClicks?: bigint
              uniqueOpens?: bigint
              unsubscribed?: bigint
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startDate?: string; endDate?: string; days?: unknown; tag?: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smtp/statistics/events': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                startDate?: string
                endDate?: string
                days?: unknown
                email?: string
                event?:
                  | 'bounces'
                  | 'hardBounces'
                  | 'softBounces'
                  | 'delivered'
                  | 'spam'
                  | 'requests'
                  | 'opened'
                  | 'clicks'
                  | 'invalid'
                  | 'deferred'
                  | 'blocked'
                  | 'unsubscribed'
                  | 'error'
                  | 'loadedByProxy'
                tags?: string
                messageId?: string
                templateId?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              events?: {
                date: string
                email: string
                event:
                  | 'bounces'
                  | 'hardBounces'
                  | 'softBounces'
                  | 'delivered'
                  | 'spam'
                  | 'requests'
                  | 'opened'
                  | 'clicks'
                  | 'invalid'
                  | 'deferred'
                  | 'blocked'
                  | 'unsubscribed'
                  | 'error'
                  | 'loadedByProxy'
                from?: string
                ip?: string
                link?: string
                messageId: string
                reason?: string
                subject?: string
                tag?: string
                templateId?: bigint
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                startDate?: string
                endDate?: string
                days?: unknown
                email?: string
                event?:
                  | 'bounces'
                  | 'hardBounces'
                  | 'softBounces'
                  | 'delivered'
                  | 'spam'
                  | 'requests'
                  | 'opened'
                  | 'clicks'
                  | 'invalid'
                  | 'deferred'
                  | 'blocked'
                  | 'unsubscribed'
                  | 'error'
                  | 'loadedByProxy'
                tags?: string
                messageId?: string
                templateId?: unknown
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smtp/statistics/reports': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                startDate?: string
                endDate?: string
                days?: unknown
                tag?: string
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              reports?: {
                blocked: bigint
                clicks: bigint
                date: string
                delivered: bigint
                hardBounces: bigint
                invalid: bigint
                opens: bigint
                requests: bigint
                softBounces: bigint
                spamReports: bigint
                uniqueClicks: bigint
                uniqueOpens: bigint
                unsubscribed: bigint
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                startDate?: string
                endDate?: string
                days?: unknown
                tag?: string
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smtp/template/convert-html': {
      $post:
        | {
            input: {
              json: {
                html: string
                normalize?: boolean
                format?: 'json' | 'yaml'
                subject?: string
                name?: string
              }
            }
            output: {
              format?: 'json' | 'yaml'
              design?: any
              normalizer?: {
                applied?: boolean
                changes?: { rule?: string; where?: string; what?: string; dropped?: boolean }[]
                dropped?: { rule?: string; where?: string; what?: string }[]
                remaining?: { rule?: string; where?: string; problem?: string }[]
                warning?: string
              }
              notKept?: {
                styleRules: {
                  notCopied: {
                    reason: 'mobile' | 'dark-mode' | 'pseudo-class' | 'font' | 'other-at-rule'
                    count: number
                    examples: string[]
                  }[]
                  warning?: string
                }
                hidden: string[]
                outlookOnly: string[]
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                html: string
                normalize?: boolean
                format?: 'json' | 'yaml'
                subject?: string
                name?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                html: string
                normalize?: boolean
                format?: 'json' | 'yaml'
                subject?: string
                name?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 413
          }
        | {
            input: {
              json: {
                html: string
                normalize?: boolean
                format?: 'json' | 'yaml'
                subject?: string
                name?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/smtp/template/preview': {
      $post:
        | {
            input: { json: unknown | unknown }
            output: {
              fromEmail?: string
              fromName?: string
              html?: string
              previewText?: string
              subject?: string
              usedFeedNames?: string[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: unknown | unknown }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smtp/template/user-templates': {
      $post:
        | {
            input: {
              json: {
                name: string
                type?: 'template' | 'automation_template'
                subject?: string
                previewText?: string
                senderId?: bigint
                senderName?: string
                locale?: 'en' | 'fr' | 'de' | 'it' | 'pt'
                newsletterContent?: { [key: string]: unknown }
                html?: string
                normalize?: boolean
              }
            }
            output: {
              id: number
              thumbnailUrl?: string
              sender?: { id?: number; name?: string; email?: string }
              conversion?: {
                normalizer?: {
                  applied?: boolean
                  changes?: { rule?: string; where?: string; what?: string; dropped?: boolean }[]
                  dropped?: { rule?: string; where?: string; what?: string }[]
                  remaining?: { rule?: string; where?: string; problem?: string }[]
                  warning?: string
                } | null
                lost?: { texts?: string[]; links?: string[]; images?: string[]; tags?: string[] }
                notKept?: {
                  styleRules: {
                    notCopied: {
                      reason: 'mobile' | 'dark-mode' | 'pseudo-class' | 'font' | 'other-at-rule'
                      count: number
                      examples: string[]
                    }[]
                    warning?: string
                  }
                  hidden: string[]
                  outlookOnly: string[]
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                name: string
                type?: 'template' | 'automation_template'
                subject?: string
                previewText?: string
                senderId?: bigint
                senderName?: string
                locale?: 'en' | 'fr' | 'de' | 'it' | 'pt'
                newsletterContent?: { [key: string]: unknown }
                html?: string
                normalize?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                type?: 'template' | 'automation_template'
                subject?: string
                previewText?: string
                senderId?: bigint
                senderName?: string
                locale?: 'en' | 'fr' | 'de' | 'it' | 'pt'
                newsletterContent?: { [key: string]: unknown }
                html?: string
                normalize?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 413
          }
        | {
            input: {
              json: {
                name: string
                type?: 'template' | 'automation_template'
                subject?: string
                previewText?: string
                senderId?: bigint
                senderName?: string
                locale?: 'en' | 'fr' | 'de' | 'it' | 'pt'
                newsletterContent?: { [key: string]: unknown }
                html?: string
                normalize?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/smtp/template/user-templates/:templateId': {
      $put:
        | {
            input: { param: { templateId: unknown } } & {
              json: {
                name?: string
                subject?: string
                previewText?: string
                senderId?: bigint
                senderName?: string
                locale?: 'en' | 'fr' | 'de' | 'it' | 'pt'
                newsletterContent?: { [key: string]: unknown }
                html?: string
                normalize?: boolean
              }
            }
            output: {
              id: number
              thumbnailUrl?: string
              sender?: { id?: number; name?: string; email?: string }
              conversion?: {
                normalizer?: {
                  applied?: boolean
                  changes?: { rule?: string; where?: string; what?: string; dropped?: boolean }[]
                  dropped?: { rule?: string; where?: string; what?: string }[]
                  remaining?: { rule?: string; where?: string; problem?: string }[]
                  warning?: string
                } | null
                lost?: { texts?: string[]; links?: string[]; images?: string[]; tags?: string[] }
                notKept?: {
                  styleRules: {
                    notCopied: {
                      reason: 'mobile' | 'dark-mode' | 'pseudo-class' | 'font' | 'other-at-rule'
                      count: number
                      examples: string[]
                    }[]
                    warning?: string
                  }
                  hidden: string[]
                  outlookOnly: string[]
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateId: unknown } } & {
              json: {
                name?: string
                subject?: string
                previewText?: string
                senderId?: bigint
                senderName?: string
                locale?: 'en' | 'fr' | 'de' | 'it' | 'pt'
                newsletterContent?: { [key: string]: unknown }
                html?: string
                normalize?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateId: unknown } } & {
              json: {
                name?: string
                subject?: string
                previewText?: string
                senderId?: bigint
                senderName?: string
                locale?: 'en' | 'fr' | 'de' | 'it' | 'pt'
                newsletterContent?: { [key: string]: unknown }
                html?: string
                normalize?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { templateId: unknown } } & {
              json: {
                name?: string
                subject?: string
                previewText?: string
                senderId?: bigint
                senderName?: string
                locale?: 'en' | 'fr' | 'de' | 'it' | 'pt'
                newsletterContent?: { [key: string]: unknown }
                html?: string
                normalize?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateId: unknown } } & {
              json: {
                name?: string
                subject?: string
                previewText?: string
                senderId?: bigint
                senderName?: string
                locale?: 'en' | 'fr' | 'de' | 'it' | 'pt'
                newsletterContent?: { [key: string]: unknown }
                html?: string
                normalize?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { param: { templateId: unknown } } & {
              json: {
                name?: string
                subject?: string
                previewText?: string
                senderId?: bigint
                senderName?: string
                locale?: 'en' | 'fr' | 'de' | 'it' | 'pt'
                newsletterContent?: { [key: string]: unknown }
                html?: string
                normalize?: boolean
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/smtp/templates': {
      $get:
        | {
            input: {
              query: {
                templateStatus?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                editorType?: 'richTextEditor'
              }
            }
            output: { count?: bigint; templates?: GetSmtpTemplateOverview[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                templateStatus?: string
                limit?: unknown
                offset?: unknown
                sort?: 'asc' | 'desc'
                editorType?: 'richTextEditor'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                attachmentUrl?: string
                htmlContent?: string
                htmlUrl?: string
                isActive?: boolean
                replyTo?: string
                sender: { email?: string; id?: bigint; name?: string }
                subject: string
                tag?: string
                templateName: string
                toField?: string
              }
            }
            output: { id: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                attachmentUrl?: string
                htmlContent?: string
                htmlUrl?: string
                isActive?: boolean
                replyTo?: string
                sender: { email?: string; id?: bigint; name?: string }
                subject: string
                tag?: string
                templateName: string
                toField?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/smtp/templates/:templateId': {
      $delete:
        | {
            input: { param: { templateId: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { templateId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { templateId: unknown } }
            output: GetSmtpTemplateOverview
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateId: unknown } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateId: unknown } }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { templateId: unknown } } & {
              json: {
                attachmentUrl?: string
                htmlContent?: string
                htmlUrl?: string
                isActive?: boolean
                replyTo?: string
                sender?: { email?: string; id?: bigint; name?: string }
                subject?: string
                tag?: string
                templateName?: string
                toField?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { templateId: unknown } } & {
              json: {
                attachmentUrl?: string
                htmlContent?: string
                htmlUrl?: string
                isActive?: boolean
                replyTo?: string
                sender?: { email?: string; id?: bigint; name?: string }
                subject?: string
                tag?: string
                templateName?: string
                toField?: string
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateId: unknown } } & {
              json: {
                attachmentUrl?: string
                htmlContent?: string
                htmlUrl?: string
                isActive?: boolean
                replyTo?: string
                sender?: { email?: string; id?: bigint; name?: string }
                subject?: string
                tag?: string
                templateName?: string
                toField?: string
              }
            }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/smtp/templates/:templateId/sendTest': {
      $post:
        | {
            input: { param: { templateId: unknown } } & { json: SendTestEmail }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { templateId: unknown } } & { json: SendTestEmail }
            output: PostSendFailed
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateId: unknown } } & { json: SendTestEmail }
            output: ErrorModel
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/transactionalSMS/send': {
      $post:
        | {
            input: { json: SendTransacSms }
            output: { messageId: bigint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: SendTransacSms }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/transactionalSMS/sms': {
      $post:
        | {
            input: { json: SendTransacSms }
            output: {
              messageId: bigint
              reference: string
              remainingCredits?: number
              smsCount?: bigint
              usedCredits?: number
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: SendTransacSms }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
        | { input: { json: SendTransacSms }; output: ErrorModel; outputFormat: 'json'; status: 402 }
        | { input: { json: SendTransacSms }; output: ErrorModel; outputFormat: 'json'; status: 429 }
    }
  } & {
    '/transactionalSMS/statistics/aggregatedReport': {
      $get:
        | {
            input: { query: { startDate?: string; endDate?: string; days?: unknown; tag?: string } }
            output: {
              accepted?: bigint
              blocked?: bigint
              delivered?: bigint
              hardBounces?: bigint
              range?: string
              rejected?: bigint
              replied?: bigint
              requests?: bigint
              skipped?: bigint
              softBounces?: bigint
              unsubscribed?: bigint
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { startDate?: string; endDate?: string; days?: unknown; tag?: string } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/transactionalSMS/statistics/events': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                startDate?: string
                endDate?: string
                offset?: unknown
                days?: unknown
                phoneNumber?: string
                event?:
                  | 'bounces'
                  | 'hardBounces'
                  | 'softBounces'
                  | 'delivered'
                  | 'sent'
                  | 'accepted'
                  | 'unsubscription'
                  | 'replies'
                  | 'blocked'
                  | 'rejected'
                  | 'skipped'
                tags?: string
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              events?: {
                date?: string
                event?:
                  | 'bounces'
                  | 'hardBounces'
                  | 'softBounces'
                  | 'delivered'
                  | 'sent'
                  | 'accepted'
                  | 'unsubscription'
                  | 'replies'
                  | 'blocked'
                  | 'rejected'
                  | 'skipped'
                messageId?: string
                phoneNumber?: string
                reason?: string
                reply?: string
                tag?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                startDate?: string
                endDate?: string
                offset?: unknown
                days?: unknown
                phoneNumber?: string
                event?:
                  | 'bounces'
                  | 'hardBounces'
                  | 'softBounces'
                  | 'delivered'
                  | 'sent'
                  | 'accepted'
                  | 'unsubscription'
                  | 'replies'
                  | 'blocked'
                  | 'rejected'
                  | 'skipped'
                tags?: string
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/transactionalSMS/statistics/reports': {
      $get:
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                days?: unknown
                tag?: string
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              reports?: {
                accepted?: bigint
                blocked?: bigint
                date?: string
                delivered?: bigint
                hardBounces?: bigint
                rejected?: bigint
                replied?: bigint
                requests?: bigint
                skipped?: bigint
                softBounces?: bigint
                unsubscribed?: bigint
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                startDate?: string
                endDate?: string
                days?: unknown
                tag?: string
                sort?: 'asc' | 'desc'
              }
            }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/transactionalSMS/templates': {
      $get:
        | {
            input: { query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' } }
            output: {
              count?: bigint
              templates?: {
                id?: bigint
                name?: string
                short_url_enabled?: boolean
                message?: string
                compliance?: {
                  compliance_toggle?: boolean
                  organisation_prefix?: string
                  stop_keyword?: string
                }
                encryption?: boolean
                unicode_sms?: boolean
                media_file?: string
                media_file_size?: string
                media_url?: string
                createdAt?: string
                updatedAt?: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown; sort?: 'asc' | 'desc' } }
            output: {
              code:
                | 'invalid_parameter'
                | 'missing_parameter'
                | 'out_of_range'
                | 'campaign_processing'
                | 'campaign_sent'
                | 'document_not_found'
                | 'not_enough_credits'
                | 'permission_denied'
                | 'duplicate_parameter'
                | 'duplicate_request'
                | 'method_not_allowed'
                | 'unauthorized'
                | 'account_under_validation'
                | 'not_acceptable'
                | 'bad_request'
                | 'unprocessable_entity'
                | 'Domain does not exist'
                | 'Contact email not found'
                | 'Attribute not found'
                | 'Category id not found'
                | 'Invalid parameters passed'
                | 'Record(s) for identifier not found'
                | 'Returned when query params are invalid'
                | 'Returned when invalid data posted'
                | 'Feed not found'
                | 'Campaign ID not found'
                | 'api-key not found'
                | 'DMARC policy requires domain authentication'
                | 'DNS records not properly configured'
                | 'Invalid OTP code provided'
                | 'OTP code has expired'
                | 'Domain already exists in your account'
                | 'The sum of all IP weights must equal 100'
                | 'Authentication failed'
                | 'Insufficient credits'
                | 'Request already processed'
              message: string
            }
            outputFormat: 'json'
            status: 400
          }
    }
  },
  '/'
>
export default routes
