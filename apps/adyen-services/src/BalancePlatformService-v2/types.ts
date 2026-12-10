type Amount = { currency: string; value: bigint }
type CapabilitySettings = {
  amountPerIndustry?: { [key: string]: Amount }
  authorizedCardUsers?: boolean
  fundingSource?: ('credit' | 'debit' | 'prepaid')[]
  interval?: 'daily' | 'monthly' | 'weekly'
  maxAmount?: Amount
}
type CapabilityProblemEntityRecursive = {
  documents?: string[]
  id?: string
  type?: 'BankAccount' | 'Document' | 'LegalEntity'
}
type CapabilityProblemEntity = {
  documents?: string[]
  id?: string
  owner?: CapabilityProblemEntityRecursive
  type?: 'BankAccount' | 'Document' | 'LegalEntity'
}
type RemediatingAction = { code?: string; message?: string }
type VerificationErrorRecursive = {
  capabilities?: (
    | 'acceptExternalFunding'
    | 'acceptPspFunding'
    | 'acceptTransactionInRestrictedCountries'
    | 'acceptTransactionInRestrictedCountriesCommercial'
    | 'acceptTransactionInRestrictedCountriesConsumer'
    | 'acceptTransactionInRestrictedIndustries'
    | 'acceptTransactionInRestrictedIndustriesCommercial'
    | 'acceptTransactionInRestrictedIndustriesConsumer'
    | 'acquiring'
    | 'atmWithdrawal'
    | 'atmWithdrawalCommercial'
    | 'atmWithdrawalConsumer'
    | 'atmWithdrawalInRestrictedCountries'
    | 'atmWithdrawalInRestrictedCountriesCommercial'
    | 'atmWithdrawalInRestrictedCountriesConsumer'
    | 'authorisedPaymentInstrumentUser'
    | 'getGrantOffers'
    | 'issueBankAccount'
    | 'issueCard'
    | 'issueCardCommercial'
    | 'issueCardConsumer'
    | 'issueChargeCard'
    | 'issueChargeCardCommercial'
    | 'issueCreditLimit'
    | 'localAcceptance'
    | 'payout'
    | 'payoutToTransferInstrument'
    | 'processing'
    | 'receiveFromBalanceAccount'
    | 'receiveFromPlatformPayments'
    | 'receiveFromThirdParty'
    | 'receiveFromTransferInstrument'
    | 'receiveGrants'
    | 'receivePayments'
    | 'sendToBalanceAccount'
    | 'sendToThirdParty'
    | 'sendToTransferInstrument'
    | 'thirdPartyFunding'
    | 'useCard'
    | 'useCardCommercial'
    | 'useCardConsumer'
    | 'useCardInRestrictedCountries'
    | 'useCardInRestrictedCountriesCommercial'
    | 'useCardInRestrictedCountriesConsumer'
    | 'useCardInRestrictedIndustries'
    | 'useCardInRestrictedIndustriesCommercial'
    | 'useCardInRestrictedIndustriesConsumer'
    | 'useChargeCard'
    | 'useChargeCardCommercial'
    | 'withdrawFromAtm'
    | 'withdrawFromAtmCommercial'
    | 'withdrawFromAtmConsumer'
    | 'withdrawFromAtmInRestrictedCountries'
    | 'withdrawFromAtmInRestrictedCountriesCommercial'
    | 'withdrawFromAtmInRestrictedCountriesConsumer'
  )[]
  code?: string
  message?: string
  type?: 'dataMissing' | 'dataReview' | 'invalidInput' | 'pendingStatus'
  remediatingActions?: RemediatingAction[]
}
type VerificationError = {
  capabilities?: (
    | 'acceptExternalFunding'
    | 'acceptPspFunding'
    | 'acceptTransactionInRestrictedCountries'
    | 'acceptTransactionInRestrictedCountriesCommercial'
    | 'acceptTransactionInRestrictedCountriesConsumer'
    | 'acceptTransactionInRestrictedIndustries'
    | 'acceptTransactionInRestrictedIndustriesCommercial'
    | 'acceptTransactionInRestrictedIndustriesConsumer'
    | 'acquiring'
    | 'atmWithdrawal'
    | 'atmWithdrawalCommercial'
    | 'atmWithdrawalConsumer'
    | 'atmWithdrawalInRestrictedCountries'
    | 'atmWithdrawalInRestrictedCountriesCommercial'
    | 'atmWithdrawalInRestrictedCountriesConsumer'
    | 'authorisedPaymentInstrumentUser'
    | 'getGrantOffers'
    | 'issueBankAccount'
    | 'issueCard'
    | 'issueCardCommercial'
    | 'issueCardConsumer'
    | 'issueChargeCard'
    | 'issueChargeCardCommercial'
    | 'issueCreditLimit'
    | 'localAcceptance'
    | 'payout'
    | 'payoutToTransferInstrument'
    | 'processing'
    | 'receiveFromBalanceAccount'
    | 'receiveFromPlatformPayments'
    | 'receiveFromThirdParty'
    | 'receiveFromTransferInstrument'
    | 'receiveGrants'
    | 'receivePayments'
    | 'sendToBalanceAccount'
    | 'sendToThirdParty'
    | 'sendToTransferInstrument'
    | 'thirdPartyFunding'
    | 'useCard'
    | 'useCardCommercial'
    | 'useCardConsumer'
    | 'useCardInRestrictedCountries'
    | 'useCardInRestrictedCountriesCommercial'
    | 'useCardInRestrictedCountriesConsumer'
    | 'useCardInRestrictedIndustries'
    | 'useCardInRestrictedIndustriesCommercial'
    | 'useCardInRestrictedIndustriesConsumer'
    | 'useChargeCard'
    | 'useChargeCardCommercial'
    | 'withdrawFromAtm'
    | 'withdrawFromAtmCommercial'
    | 'withdrawFromAtmConsumer'
    | 'withdrawFromAtmInRestrictedCountries'
    | 'withdrawFromAtmInRestrictedCountriesCommercial'
    | 'withdrawFromAtmInRestrictedCountriesConsumer'
  )[]
  code?: string
  message?: string
  remediatingActions?: RemediatingAction[]
  subErrors?: VerificationErrorRecursive[]
  type?: 'dataMissing' | 'dataReview' | 'invalidInput' | 'pendingStatus'
}
type CapabilityProblem = {
  entity?: CapabilityProblemEntity
  verificationErrors?: VerificationError[]
}
type AccountSupportingEntityCapability = {
  allowed?: boolean
  allowedLevel?: 'high' | 'low' | 'medium' | 'notApplicable'
  enabled?: boolean
  id?: string
  requested?: boolean
  requestedLevel?: 'high' | 'low' | 'medium' | 'notApplicable'
  verificationStatus?: 'invalid' | 'pending' | 'rejected' | 'valid'
}
type AccountHolderCapability = {
  allowed?: boolean
  allowedLevel?: 'high' | 'low' | 'medium' | 'notApplicable'
  allowedSettings?: CapabilitySettings
  enabled?: boolean
  problems?: CapabilityProblem[]
  requested?: boolean
  requestedLevel?: 'high' | 'low' | 'medium' | 'notApplicable'
  requestedSettings?: CapabilitySettings
  transferInstruments?: AccountSupportingEntityCapability[]
  verificationStatus?: 'invalid' | 'pending' | 'rejected' | 'valid'
}
type Address = {
  city: string
  country: string
  houseNumberOrName: string
  postalCode: string
  stateOrProvince?: string
  street: string
}
type Phone = { number: string; type: 'landline' | 'mobile' }
type ContactDetails = { address: Address; email: string; phone: Phone; webAddress?: string }
type AccountHolderInfo = {
  balancePlatform?: string
  capabilities?: { [key: string]: AccountHolderCapability }
  contactDetails?: ContactDetails
  description?: string
  legalEntityId: string
  metadata?: { [key: string]: string }
  migratedAccountHolderCode?: string
  reference?: string
  timeZone?: string
}
type VerificationDeadline = {
  capabilities: (
    | 'acceptExternalFunding'
    | 'acceptPspFunding'
    | 'acceptTransactionInRestrictedCountries'
    | 'acceptTransactionInRestrictedCountriesCommercial'
    | 'acceptTransactionInRestrictedCountriesConsumer'
    | 'acceptTransactionInRestrictedIndustries'
    | 'acceptTransactionInRestrictedIndustriesCommercial'
    | 'acceptTransactionInRestrictedIndustriesConsumer'
    | 'acquiring'
    | 'atmWithdrawal'
    | 'atmWithdrawalCommercial'
    | 'atmWithdrawalConsumer'
    | 'atmWithdrawalInRestrictedCountries'
    | 'atmWithdrawalInRestrictedCountriesCommercial'
    | 'atmWithdrawalInRestrictedCountriesConsumer'
    | 'authorisedPaymentInstrumentUser'
    | 'getGrantOffers'
    | 'issueBankAccount'
    | 'issueCard'
    | 'issueCardCommercial'
    | 'issueCardConsumer'
    | 'issueChargeCard'
    | 'issueChargeCardCommercial'
    | 'issueCreditLimit'
    | 'localAcceptance'
    | 'payout'
    | 'payoutToTransferInstrument'
    | 'processing'
    | 'receiveFromBalanceAccount'
    | 'receiveFromPlatformPayments'
    | 'receiveFromThirdParty'
    | 'receiveFromTransferInstrument'
    | 'receiveGrants'
    | 'receivePayments'
    | 'sendToBalanceAccount'
    | 'sendToThirdParty'
    | 'sendToTransferInstrument'
    | 'thirdPartyFunding'
    | 'useCard'
    | 'useCardCommercial'
    | 'useCardConsumer'
    | 'useCardInRestrictedCountries'
    | 'useCardInRestrictedCountriesCommercial'
    | 'useCardInRestrictedCountriesConsumer'
    | 'useCardInRestrictedIndustries'
    | 'useCardInRestrictedIndustriesCommercial'
    | 'useCardInRestrictedIndustriesConsumer'
    | 'useChargeCard'
    | 'useChargeCardCommercial'
    | 'withdrawFromAtm'
    | 'withdrawFromAtmCommercial'
    | 'withdrawFromAtmConsumer'
    | 'withdrawFromAtmInRestrictedCountries'
    | 'withdrawFromAtmInRestrictedCountriesCommercial'
    | 'withdrawFromAtmInRestrictedCountriesConsumer'
  )[]
  entityIds?: string[]
  expiresAt: string
}
type AccountHolder = {
  balancePlatform?: string
  capabilities?: { [key: string]: AccountHolderCapability }
  contactDetails?: ContactDetails
  description?: string
  id: string
  legalEntityId: string
  metadata?: { [key: string]: string }
  migratedAccountHolderCode?: string
  primaryBalanceAccount?: string
  reference?: string
  status?: 'active' | 'closed' | 'suspended'
  timeZone?: string
  verificationDeadlines?: VerificationDeadline[]
}
type InvalidField = { message: string; name: string; value: string }
type JSONObject = { [key: string]: unknown }
type RestServiceError = {
  detail: string
  errorCode: string
  instance?: string
  invalidFields?: InvalidField[]
  requestId?: string
  response?: JSONObject
  status: number
  title: string
  type: string
}
type AccountHolderUpdateRequest = {
  balancePlatform?: string
  capabilities?: { [key: string]: AccountHolderCapability }
  contactDetails?: ContactDetails
  description?: string
  metadata?: { [key: string]: string }
  migratedAccountHolderCode?: string
  primaryBalanceAccount?: string
  reference?: string
  status?: 'active' | 'closed' | 'suspended'
  timeZone?: string
  verificationDeadlines?: VerificationDeadline[]
}
type PlatformPaymentConfiguration = { salesDayClosingTime?: string; settlementDelayDays?: number }
type BalanceAccountBase = {
  accountHolderId: string
  defaultCurrencyCode?: string
  description?: string
  id: string
  metadata?: { [key: string]: string }
  migratedAccountCode?: string
  platformPaymentConfiguration?: PlatformPaymentConfiguration
  reference?: string
  status?: 'active' | 'closed' | 'inactive' | 'suspended'
  timeZone?: string
}
type PaginatedBalanceAccountsResponse = {
  balanceAccounts: BalanceAccountBase[]
  hasNext: boolean
  hasPrevious: boolean
}
type GetTaxFormResponse = { content: string; contentType?: 'application/pdf' }
type TransactionRuleEntityKey = { entityReference?: string; entityType?: string }
type Duration = { unit?: 'days' | 'hours' | 'minutes' | 'months' | 'weeks'; value?: number }
type TransactionRuleInterval = {
  dayOfMonth?: number
  dayOfWeek?: 'friday' | 'monday' | 'saturday' | 'sunday' | 'thursday' | 'tuesday' | 'wednesday'
  duration?: Duration
  timeOfDay?: string
  timeZone?: string
  type: 'daily' | 'lifetime' | 'monthly' | 'perTransaction' | 'rolling' | 'sliding' | 'weekly'
}
type ActiveNetworkTokensRestriction = { operation: string; value?: number }
type BrandVariantsRestriction = { operation: string; value?: string[] }
type BankIdentification = {
  country?: string
  identification?: string
  identificationType?: 'bic' | 'iban' | 'routingNumber' | 'sortCode'
}
type CounterpartyBankRestriction = { operation: string; value?: BankIdentification[] }
type CounterpartyTypesRestriction = {
  operation: string
  value?: ('balanceAccount' | 'bankAccount' | 'card' | 'transferInstrument')[]
}
type CountriesRestriction = { operation: string; value?: string[] }
type DayOfWeekRestriction = {
  operation: string
  value?: ('friday' | 'monday' | 'saturday' | 'sunday' | 'thursday' | 'tuesday' | 'wednesday')[]
}
type DifferentCurrenciesRestriction = { operation: string; value?: boolean }
type EntryModesRestriction = {
  operation: string
  value?: (
    | 'barcode'
    | 'chip'
    | 'cof'
    | 'contactless'
    | 'magstripe'
    | 'manual'
    | 'ocr'
    | 'server'
    | 'unknown'
  )[]
}
type InternationalTransactionRestriction = { operation: string; value?: boolean }
type MatchingTransactionsRestriction = { operation: string; value?: number }
type MatchingValuesRestriction = {
  operation: string
  value?: ('acquirerId' | 'amount' | 'currency' | 'merchantId' | 'merchantName')[]
}
type MccsRestriction = { operation: string; value?: string[] }
type StringMatch = {
  operation?: 'contains' | 'endsWith' | 'isEqualTo' | 'startsWith'
  value?: string
}
type MerchantNamesRestriction = { operation: string; value?: StringMatch[] }
type MerchantAcquirerPair = { acquirerId?: string; merchantId?: string }
type MerchantsRestriction = { operation: string; value?: MerchantAcquirerPair[] }
type ProcessingTypesRestriction = {
  operation: string
  value?: (
    | 'atmWithdraw'
    | 'balanceInquiry'
    | 'ecommerce'
    | 'moto'
    | 'pos'
    | 'recurring'
    | 'token'
    | 'unknown'
  )[]
}
type RiskScores = { mastercard?: number; visa?: number }
type RiskScoresRestriction = { operation: string; value?: RiskScores }
type SameAmountRestriction = { operation: string; value?: boolean }
type SameCounterpartyRestriction = { operation: string; value?: boolean }
type SourceAccountTypesRestriction = {
  operation: string
  value?: ('balanceAccount' | 'businessAccount')[]
}
type TimeOfDay = { endTime?: string; startTime?: string }
type TimeOfDayRestriction = { operation: string; value?: TimeOfDay }
type TokenRequestorsRestriction = { operation: string; value?: string[] }
type TotalAmountRestriction = { operation: string; value?: Amount }
type WalletProviderAccountScoreRestriction = { operation: string; value?: number }
type WalletProviderDeviceScore = { operation: string; value?: number }
type WalletProviderDeviceType = {
  operation: string
  value?: (
    | 'CARD'
    | 'MOBILE_PHONE'
    | 'OTHER'
    | 'PC'
    | 'TABLET_OR_EREADER'
    | 'UNKNOWN'
    | 'WATCH_OR_WRISTBAND'
    | 'WEARABLE'
  )[]
}
type TransactionRuleRestrictions = {
  activeNetworkTokens?: ActiveNetworkTokensRestriction
  brandVariants?: BrandVariantsRestriction
  counterpartyBank?: CounterpartyBankRestriction
  counterpartyTypes?: CounterpartyTypesRestriction
  countries?: CountriesRestriction
  dayOfWeek?: DayOfWeekRestriction
  differentCurrencies?: DifferentCurrenciesRestriction
  entryModes?: EntryModesRestriction
  internationalTransaction?: InternationalTransactionRestriction
  matchingTransactions?: MatchingTransactionsRestriction
  matchingValues?: MatchingValuesRestriction
  mccs?: MccsRestriction
  merchantNames?: MerchantNamesRestriction
  merchants?: MerchantsRestriction
  processingTypes?: ProcessingTypesRestriction
  riskScores?: RiskScoresRestriction
  sameAmountRestriction?: SameAmountRestriction
  sameCounterpartyRestriction?: SameCounterpartyRestriction
  sourceAccountTypes?: SourceAccountTypesRestriction
  timeOfDay?: TimeOfDayRestriction
  tokenRequestors?: TokenRequestorsRestriction
  totalAmount?: TotalAmountRestriction
  walletProviderAccountScore?: WalletProviderAccountScoreRestriction
  walletProviderDeviceScore?: WalletProviderDeviceScore
  walletProviderDeviceType?: WalletProviderDeviceType
}
type TransactionRule = {
  aggregationLevel?: string
  description: string
  endDate?: string
  entityKey: TransactionRuleEntityKey
  id?: string
  interval: TransactionRuleInterval
  outcomeType?: 'enforceSCA' | 'hardBlock' | 'scoreBased' | 'timedBlock'
  overridesRule?: string
  purpose?: 'compliance' | 'fraud' | 'internalPolicy' | 'policy' | 'system'
  reference: string
  requestType?: 'authentication' | 'authorization' | 'bankTransfer' | 'tokenization'
  ruleRestrictions: TransactionRuleRestrictions
  score?: number
  startDate?: string
  status?: 'active' | 'inactive'
  type: 'allowList' | 'blockList' | 'bypass' | 'limitUsage' | 'maxUsage' | 'velocity'
}
type TransactionRulesResponse = { transactionRules?: TransactionRule[] }
type BalanceAccountInfo = {
  accountHolderId: string
  defaultCurrencyCode?: string
  description?: string
  metadata?: { [key: string]: string }
  migratedAccountCode?: string
  platformPaymentConfiguration?: PlatformPaymentConfiguration
  reference?: string
  timeZone?: string
}
type Balance = {
  available: bigint
  balance: bigint
  currency: string
  pending?: bigint
  pendingAvailable?: bigint
  reserved: bigint
}
type BalanceAccount = {
  accountHolderId: string
  balances?: Balance[]
  defaultCurrencyCode?: string
  description?: string
  id: string
  metadata?: { [key: string]: string }
  migratedAccountCode?: string
  platformPaymentConfiguration?: PlatformPaymentConfiguration
  reference?: string
  status?: 'active' | 'closed' | 'inactive' | 'suspended'
  timeZone?: string
}
type SweepCounterparty = {
  balanceAccountId?: string
  merchantAccount?: string
  transferInstrumentId?: string
}
type SweepSchedule = {
  cronExpression?: string
  type: 'daily' | 'weekly' | 'monthly' | 'balance' | 'cron'
}
type SweepConfigurationV2 = {
  category?: 'bank' | 'internal' | 'platformPayment'
  counterparty: SweepCounterparty
  currency: string
  description?: string
  id: string
  priorities?: ('crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire')[]
  reason?:
    | 'accountHierarchyNotActive'
    | 'amountLimitExceeded'
    | 'approved'
    | 'counterpartyAccountBlocked'
    | 'counterpartyAccountClosed'
    | 'counterpartyAccountNotFound'
    | 'counterpartyAddressRequired'
    | 'counterpartyBankTimedOut'
    | 'counterpartyBankUnavailable'
    | 'directDebitNotSupported'
    | 'error'
    | 'notEnoughBalance'
    | 'refusedByCounterpartyBank'
    | 'routeNotFound'
    | 'transferInstrumentDoesNotExist'
    | 'unknown'
  reasonDetail?: string
  reference?: string
  referenceForBeneficiary?: string
  schedule: SweepSchedule
  status?: 'active' | 'inactive'
  sweepAmount?: Amount
  targetAmount?: Amount
  triggerAmount?: Amount
  type?: 'pull' | 'push'
}
type BalanceSweepConfigurationsResponse = {
  hasNext: boolean
  hasPrevious: boolean
  sweeps: SweepConfigurationV2[]
}
type CreateSweepConfigurationV2 = {
  category?: 'bank' | 'internal' | 'platformPayment'
  counterparty: SweepCounterparty
  currency: string
  description?: string
  priorities?: ('crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire')[]
  reason?:
    | 'accountHierarchyNotActive'
    | 'amountLimitExceeded'
    | 'approved'
    | 'counterpartyAccountBlocked'
    | 'counterpartyAccountClosed'
    | 'counterpartyAccountNotFound'
    | 'counterpartyAddressRequired'
    | 'counterpartyBankTimedOut'
    | 'counterpartyBankUnavailable'
    | 'directDebitNotSupported'
    | 'error'
    | 'notEnoughBalance'
    | 'refusedByCounterpartyBank'
    | 'routeNotFound'
    | 'transferInstrumentDoesNotExist'
    | 'unknown'
  reasonDetail?: string
  reference?: string
  referenceForBeneficiary?: string
  schedule: SweepSchedule
  status?: 'active' | 'inactive'
  sweepAmount?: Amount
  targetAmount?: Amount
  triggerAmount?: Amount
  type?: 'pull' | 'push'
}
type UpdateSweepConfigurationV2 = {
  category?: 'bank' | 'internal' | 'platformPayment'
  counterparty?: SweepCounterparty
  currency?: string
  description?: string
  id?: string
  priorities?: ('crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire')[]
  reason?:
    | 'accountHierarchyNotActive'
    | 'amountLimitExceeded'
    | 'approved'
    | 'counterpartyAccountBlocked'
    | 'counterpartyAccountClosed'
    | 'counterpartyAccountNotFound'
    | 'counterpartyAddressRequired'
    | 'counterpartyBankTimedOut'
    | 'counterpartyBankUnavailable'
    | 'directDebitNotSupported'
    | 'error'
    | 'notEnoughBalance'
    | 'refusedByCounterpartyBank'
    | 'routeNotFound'
    | 'transferInstrumentDoesNotExist'
    | 'unknown'
  reasonDetail?: string
  reference?: string
  referenceForBeneficiary?: string
  schedule?: SweepSchedule
  status?: 'active' | 'inactive'
  sweepAmount?: Amount
  targetAmount?: Amount
  triggerAmount?: Amount
  type?: 'pull' | 'push'
}
type BalanceAccountUpdateRequest = {
  accountHolderId?: string
  description?: string
  metadata?: { [key: string]: string }
  platformPaymentConfiguration?: PlatformPaymentConfiguration
  reference?: string
  status?: 'active' | 'closed' | 'inactive' | 'suspended'
  timeZone?: string
}
type IbanAccountIdentification = { bic?: string; iban: string; type: 'iban' }
type BankAccountDetails = {
  accountNumber?: string
  accountType?: string
  branchNumber?: string
  formFactor?: string
  iban?: string
  routingNumber?: string
  sortCode?: string
  type: string
}
type Authentication = { email?: string; password?: string; phone?: Phone }
type BulkAddress = {
  city?: string
  company?: string
  country: string
  email?: string
  houseNumberOrName?: string
  line1?: string
  line2?: string
  line3?: string
  mobile?: string
  name?: string
  postalCode?: string
  stateOrProvince?: string
  street?: string
}
type CardConfiguration = {
  activation?: string
  activationUrl?: string
  bulkAddress?: BulkAddress
  cardImageId?: string
  carrier?: string
  carrierImageId?: string
  configurationProfileId: string
  currency?: string
  envelope?: string
  insert?: string
  language?: string
  logoImageId?: string
  pinMailer?: string
  printLine?: string
  shipmentMethod?: string
}
type DeliveryAddress = {
  city?: string
  country: string
  line1?: string
  line2?: string
  line3?: string
  postalCode?: string
  stateOrProvince?: string
}
type Name = { firstName: string; lastName: string }
type PhoneNumber = {
  phoneCountryCode?: string
  phoneNumber?: string
  phoneType?: 'Fax' | 'Landline' | 'Mobile' | 'SIP'
}
type DeliveryContact = {
  address: DeliveryAddress
  company?: string
  email?: string
  fullPhoneNumber?: string
  name: Name
  phoneNumber?: PhoneNumber
  webAddress?: string
}
type Expiry = { month?: string; year?: string }
type Card = {
  authentication?: Authentication
  bin?: string
  brand: string
  brandVariant: string
  cardholderName: string
  configuration?: CardConfiguration
  cvc?: string
  deliveryContact?: DeliveryContact
  expiration?: Expiry
  formFactor: 'physical' | 'unknown' | 'virtual'
  lastFour?: string
  number?: string
  threeDSecure?: string
  usage?: string
}
type PaymentInstrument = {
  additionalBankAccountIdentifications?: IbanAccountIdentification[]
  balanceAccountId: string
  bankAccount?: BankAccountDetails
  card?: Card
  description?: string
  id: string
  issuingCountryCode: string
  paymentInstrumentGroupId?: string
  reference?: string
  replacedById?: string
  replacementOfId?: string
  status?: 'active' | 'closed' | 'inactive' | 'suspended'
  statusComment?: string
  statusReason?:
    | 'accountClosure'
    | 'damaged'
    | 'endOfLife'
    | 'expired'
    | 'lost'
    | 'other'
    | 'stolen'
    | 'suspectedFraud'
    | 'transactionRule'
  type: 'bankAccount' | 'card'
}
type PaginatedPaymentInstrumentsResponse = {
  hasNext: boolean
  hasPrevious: boolean
  paymentInstruments: PaymentInstrument[]
}
type BalancePlatform = { description?: string; id: string; status?: string }
type PaginatedAccountHoldersResponse = {
  accountHolders: AccountHolder[]
  hasNext: boolean
  hasPrevious: boolean
}
type CardOrder = {
  beginDate?: string
  cardManufacturingProfileId?: string
  closedDate?: string
  endDate?: string
  id?: string
  lockDate?: string
  serviceCenter?: string
  status?: 'closed' | 'open'
}
type PaginatedGetCardOrderResponse = {
  cardOrders?: CardOrder[]
  hasNext: boolean
  hasPrevious: boolean
}
type CardOrderItemDeliveryStatus = {
  errorMessage?: string
  status?:
    | 'created'
    | 'delivered'
    | 'notApplicable'
    | 'processing'
    | 'produced'
    | 'rejected'
    | 'shipped'
    | 'unknown'
  trackingNumber?: string
}
type CardOrderItem = {
  balancePlatform?: string
  card?: CardOrderItemDeliveryStatus
  cardOrderItemId?: string
  creationDate?: string
  id?: string
  paymentInstrumentId?: string
  pin?: CardOrderItemDeliveryStatus
  shippingMethod?: string
}
type PaginatedGetCardOrderItemResponse = {
  data: CardOrderItem[]
  hasNext: boolean
  hasPrevious: boolean
}
type CapitalBalance = { currency: string; fee: bigint; principal: bigint; total: bigint }
type GrantLimit = { amount?: Amount }
type CapitalGrantAccount = {
  balances?: CapitalBalance[]
  fundingBalanceAccountId?: string
  id?: string
  limits?: GrantLimit[]
}
type Fee = { amount: Amount }
type RepaymentTerm = { estimatedDays: number; maximumDays?: number }
type ThresholdRepayment = { amount: Amount }
type Repayment = { basisPoints: number; term?: RepaymentTerm; threshold?: ThresholdRepayment }
type GrantOffer = {
  accountHolderId: string
  amount?: Amount
  contractType?: 'cashAdvance' | 'loan'
  expiresAt?: string
  fee?: Fee
  id?: string
  repayment?: Repayment
  startsAt?: string
}
type GrantOffers = { grantOffers: GrantOffer[] }
type PhoneInfo = { hashedNumber?: string; lastFourDigits?: string; number?: string }
type DeviceInfo = { formFactor?: string; osName?: string; phone?: PhoneInfo }
type NetworkTokenRequestor = { id?: string; name?: string }
type NetworkToken = {
  brandVariant?: string
  creationDate?: string
  device?: DeviceInfo
  id?: string
  paymentInstrumentId?: string
  status?: 'active' | 'inactive' | 'suspended' | 'closed'
  tokenLastFour?: string
  tokenRequestor?: NetworkTokenRequestor
  type?: string
}
type GetNetworkTokenResponse = { token: NetworkToken }
type UpdateNetworkTokenRequest = { status?: 'active' | 'suspended' | 'closed' }
type PaymentInstrumentGroupInfo = {
  balancePlatform: string
  description?: string
  properties?: { [key: string]: string }
  reference?: string
  txVariant: string
}
type PaymentInstrumentGroup = {
  balancePlatform: string
  description?: string
  id?: string
  properties?: { [key: string]: string }
  reference?: string
  txVariant: string
}
type BankAccountModel = { formFactor?: 'physical' | 'unknown' | 'virtual' | null }
type CardInfo = {
  authentication?: Authentication
  brand: string
  brandVariant: string
  cardholderName: string
  configuration?: CardConfiguration
  deliveryContact?: DeliveryContact
  formFactor: 'physical' | 'unknown' | 'virtual'
  threeDSecure?: string
  usage?: string
}
type PaymentInstrumentInfo = {
  balanceAccountId: string
  bankAccount?: BankAccountModel
  card?: CardInfo
  description?: string
  issuingCountryCode: string
  paymentInstrumentGroupId?: string
  reference?: string
  status?: 'active' | 'closed' | 'inactive' | 'suspended'
  statusComment?: string
  statusReason?:
    | 'accountClosure'
    | 'damaged'
    | 'endOfLife'
    | 'expired'
    | 'lost'
    | 'other'
    | 'stolen'
    | 'suspectedFraud'
    | 'transactionRule'
  type: 'bankAccount' | 'card'
}
type PaymentInstrumentRevealRequest = { encryptedKey: string; paymentInstrumentId: string }
type PaymentInstrumentRevealResponse = { encryptedData: string }
type PaymentInstrumentUpdateRequest = {
  balanceAccountId?: string
  card?: CardInfo
  status?: 'active' | 'closed' | 'inactive' | 'suspended'
  statusComment?: string
  statusReason?:
    | 'accountClosure'
    | 'damaged'
    | 'endOfLife'
    | 'expired'
    | 'lost'
    | 'other'
    | 'stolen'
    | 'suspectedFraud'
    | 'transactionRule'
}
type UpdatePaymentInstrument = {
  additionalBankAccountIdentifications?: IbanAccountIdentification[]
  balanceAccountId: string
  bankAccount?: BankAccountDetails
  card?: Card
  description?: string
  id: string
  issuingCountryCode: string
  paymentInstrumentGroupId?: string
  reference?: string
  replacedById?: string
  replacementOfId?: string
  status?: 'active' | 'closed' | 'inactive' | 'suspended'
  statusComment?: string
  statusReason?:
    | 'accountClosure'
    | 'damaged'
    | 'endOfLife'
    | 'expired'
    | 'lost'
    | 'other'
    | 'stolen'
    | 'suspectedFraud'
    | 'transactionRule'
  type: 'bankAccount' | 'card'
}
type NetworkTokenActivationDataResponse = { sdkInput?: string }
type NetworkTokenActivationDataRequest = { sdkOutput?: string }
type ListNetworkTokensResponse = { networkTokens?: NetworkToken[] }
type PaymentInstrumentRevealInfo = { cvc: string; expiration: Expiry; pan: string }
type PinChangeRequest = {
  encryptedKey: string
  encryptedPinBlock: string
  paymentInstrumentId: string
  token: string
}
type PinChangeResponse = { status: 'completed' | 'pending' | 'unavailable' }
type RevealPinRequest = { encryptedKey: string; paymentInstrumentId: string }
type RevealPinResponse = { encryptedPinBlock: string; token: string }
type PublicKeyResponse = { publicKey: string; publicKeyExpiryDate: string }
type Device = {
  id?: string
  name?: string
  paymentInstrumentId?: string
  type?: 'ios' | 'android' | 'browser'
}
type Href = { href?: string }
type Link = { first?: Href; last?: Href; next?: Href; previous?: Href; self?: Href }
type SearchRegisteredDevicesResponse = {
  data?: Device[]
  itemsTotal?: number
  link?: Link
  pagesTotal?: number
}
type DelegatedAuthenticationData = { sdkOutput: string }
type RegisterSCARequest = {
  name?: string
  paymentInstrumentId: string
  strongCustomerAuthentication: DelegatedAuthenticationData
}
type RegisterSCAResponse = {
  id?: string
  paymentInstrumentId?: string
  sdkInput?: string
  success?: boolean
}
type AssociationInitiateRequest = { ids: string[]; type: 'PaymentInstrument' }
type AssociationInitiateResponse = { sdkInput?: string }
type AssociationDelegatedAuthenticationData = { sdkOutput: string }
type AssociationFinaliseRequest = {
  ids: string[]
  strongCustomerAuthentication: AssociationDelegatedAuthenticationData
  type: 'PaymentInstrument'
}
type AssociationFinaliseResponse = { deviceId?: string; ids?: string[]; type: 'PAYMENT_INSTRUMENT' }
type RegisterSCAFinalResponse = { success?: boolean }
type TransactionRuleInfo = {
  aggregationLevel?: string
  description: string
  endDate?: string
  entityKey: TransactionRuleEntityKey
  interval: TransactionRuleInterval
  outcomeType?: 'enforceSCA' | 'hardBlock' | 'scoreBased' | 'timedBlock'
  overridesRule?: string
  purpose?: 'compliance' | 'fraud' | 'internalPolicy' | 'policy' | 'system'
  reference: string
  requestType?: 'authentication' | 'authorization' | 'bankTransfer' | 'tokenization'
  ruleRestrictions: TransactionRuleRestrictions
  score?: number
  startDate?: string
  status?: 'active' | 'inactive'
  type: 'allowList' | 'blockList' | 'bypass' | 'limitUsage' | 'maxUsage' | 'velocity'
}
type TransactionRuleResponse = { transactionRule?: TransactionRule }
type AULocalAccountIdentification = { accountNumber: string; bsbCode: string; type: 'auLocal' }
type BRLocalAccountIdentification = {
  accountNumber: string
  bankCode: string
  branchNumber: string
  ispb?: string
  type: 'brLocal'
}
type CALocalAccountIdentification = {
  accountNumber: string
  accountType?: 'checking' | 'savings'
  institutionNumber: string
  transitNumber: string
  type: 'caLocal'
}
type CZLocalAccountIdentification = { accountNumber: string; bankCode: string; type: 'czLocal' }
type DKLocalAccountIdentification = { accountNumber: string; bankCode: string; type: 'dkLocal' }
type HKLocalAccountIdentification = { accountNumber: string; clearingCode: string; type: 'hkLocal' }
type HULocalAccountIdentification = { accountNumber: string; type: 'huLocal' }
type NOLocalAccountIdentification = { accountNumber: string; type: 'noLocal' }
type NZLocalAccountIdentification = { accountNumber: string; type: 'nzLocal' }
type AdditionalBankIdentification = {
  code?: string
  type?: 'auBsbCode' | 'caRoutingNumber' | 'gbSortCode' | 'usRoutingNumber'
}
type NumberAndBicAccountIdentification = {
  accountNumber: string
  additionalBankIdentification?: AdditionalBankIdentification
  bic: string
  type: 'numberAndBic'
}
type PLLocalAccountIdentification = { accountNumber: string; type: 'plLocal' }
type SELocalAccountIdentification = {
  accountNumber: string
  clearingNumber: string
  type: 'seLocal'
}
type SGLocalAccountIdentification = { accountNumber: string; bic: string; type?: 'sgLocal' }
type UKLocalAccountIdentification = { accountNumber: string; sortCode: string; type: 'ukLocal' }
type USLocalAccountIdentification = {
  accountNumber: string
  accountType?: 'checking' | 'savings'
  routingNumber: string
  type: 'usLocal'
}
type BankAccount = {
  accountIdentification:
    | AULocalAccountIdentification
    | BRLocalAccountIdentification
    | CALocalAccountIdentification
    | CZLocalAccountIdentification
    | DKLocalAccountIdentification
    | HKLocalAccountIdentification
    | HULocalAccountIdentification
    | IbanAccountIdentification
    | NOLocalAccountIdentification
    | NZLocalAccountIdentification
    | NumberAndBicAccountIdentification
    | PLLocalAccountIdentification
    | SELocalAccountIdentification
    | SGLocalAccountIdentification
    | UKLocalAccountIdentification
    | USLocalAccountIdentification
}
type Counterparty = { bankAccount?: BankAccount; transferInstrumentId?: string }
type TransferRouteRequest = {
  balanceAccountId?: string
  balancePlatform: string
  category: 'bank'
  counterparty?: Counterparty
  country?: string
  currency: string
  priorities?: ('crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire')[]
}
type AdditionalBankIdentificationRequirement = {
  additionalBankIdentificationType?:
    | 'auBsbCode'
    | 'caRoutingNumber'
    | 'gbSortCode'
    | 'usRoutingNumber'
  description?: string
  type: 'additionalBankIdentificationRequirement'
}
type AddressRequirement = {
  description?: string
  requiredAddressFields?: ('city' | 'country' | 'line1' | 'postalCode' | 'stateOrProvince')[]
  type: 'addressRequirement'
}
type AmountMinMaxRequirement = {
  description?: string
  max?: bigint
  min?: bigint
  type: 'amountMinMaxRequirement'
}
type AmountNonZeroDecimalsRequirement = {
  description?: string
  type: 'amountNonZeroDecimalsRequirement'
}
type BankAccountIdentificationTypeRequirement = {
  bankAccountIdentificationTypes?: (
    | 'auLocal'
    | 'brLocal'
    | 'caLocal'
    | 'czLocal'
    | 'dkLocal'
    | 'hkLocal'
    | 'huLocal'
    | 'iban'
    | 'inLocal'
    | 'jpLocal'
    | 'legacy'
    | 'mxLocal'
    | 'myLocal'
    | 'noLocal'
    | 'numberAndBic'
    | 'nzLocal'
    | 'plLocal'
    | 'seLocal'
    | 'sgLocal'
    | 'ukLocal'
    | 'usLocal'
  )[]
  description?: string
  type: 'bankAccountIdentificationTypeRequirement'
}
type IbanAccountIdentificationRequirement = {
  description?: string
  ibanPrefixes?: string[]
  type: 'ibanAccountIdentificationRequirement'
}
type PaymentInstrumentRequirement = {
  description?: string
  issuingCountryCode?: string
  issuingCountryCodes?: string[]
  onlyForCrossBalancePlatform?: boolean
  paymentInstrumentType?: 'BankAccount' | 'Card'
  type: 'paymentInstrumentRequirement'
}
type USInstantPayoutAddressRequirement = {
  description?: string
  type: 'usInstantPayoutAddressRequirement'
}
type USInternationalAchAddressRequirement = {
  description?: string
  type: 'usInternationalAchAddressRequirement'
}
type USInternationalAchPriorityRequirement = {
  description?: string
  type: 'usInternationalAchPriorityRequirement'
}
type TransferRoute = {
  category?:
    | 'bank'
    | 'card'
    | 'grants'
    | 'interest'
    | 'internal'
    | 'issuedCard'
    | 'migration'
    | 'platformPayment'
    | 'topUp'
    | 'upgrade'
  country?: string
  currency?: string
  priority?: 'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'
  requirements?: (
    | AdditionalBankIdentificationRequirement
    | AddressRequirement
    | AmountMinMaxRequirement
    | AmountNonZeroDecimalsRequirement
    | BankAccountIdentificationTypeRequirement
    | IbanAccountIdentificationRequirement
    | PaymentInstrumentRequirement
    | USInstantPayoutAddressRequirement
    | USInternationalAchAddressRequirement
    | USInternationalAchPriorityRequirement
  )[]
}
type TransferRouteResponse = { transferRoutes?: TransferRoute[] }
type BankAccountIdentificationValidationRequest = {
  accountIdentification:
    | AULocalAccountIdentification
    | BRLocalAccountIdentification
    | CALocalAccountIdentification
    | CZLocalAccountIdentification
    | DKLocalAccountIdentification
    | HKLocalAccountIdentification
    | HULocalAccountIdentification
    | IbanAccountIdentification
    | NOLocalAccountIdentification
    | NZLocalAccountIdentification
    | NumberAndBicAccountIdentification
    | PLLocalAccountIdentification
    | SELocalAccountIdentification
    | SGLocalAccountIdentification
    | UKLocalAccountIdentification
    | USLocalAccountIdentification
}
type Summary = { legalEntityId: string; taxYears: number[] }
type TaxFormSummaryResponse = { data: Summary[] }
type ScheduledPayoutFrequency = string
type BalanceAccountConfiguration = {
  balanceAccountId: string
  balancePlatformPayoutScheduleId: string
  createdAt: string
  currency?: string
  description?: string
  enabled?: boolean
  frequency?: ScheduledPayoutFrequency
  frequencyValue?: number
  id?: string
  maxPayoutAmount?: bigint
  minPayoutAmount?: bigint
  reference?: string
  referenceForBeneficiary?: string
  retainedAmount?: bigint
  salesDayClosingTime?: string
  transferInstrumentId: string
  updatedAt?: string
}
type BalanceAccountConfigurations = {
  balanceAccountPayoutSchedules: BalanceAccountConfiguration[]
  link: Link
}
type DefaultErrorResponseEntity = {
  detail?: string
  errorCode?: string
  instance?: string
  invalidFields?: InvalidField[]
  requestId?: string
  status?: number
  title?: string
  type?: string
}
type BalanceAccountConfigurationRequest = {
  balancePlatformPayoutScheduleId: string
  currency?: string
  description?: string
  enabled?: boolean
  frequency?: 'daily' | 'weekly' | 'weekdays' | 'monthly'
  frequencyValue?: number
  maxPayoutAmount?: bigint
  minPayoutAmount?: bigint
  reference?: string
  referenceForBeneficiary?: string
  retainedAmount?: bigint
  salesDayClosingTime?: string
  transferInstrumentId: string
}
type BalanceAccountConfigurationUpdate = {
  description?: string | null
  enabled?: boolean | null
  frequency?: 'daily' | 'weekly' | 'weekdays' | 'monthly'
  frequencyValue?: number | null
  maxPayoutAmount?: bigint | null
  minPayoutAmount?: bigint | null
  reference?: string | null
  referenceForBeneficiary?: string | null
  retainedAmount?: bigint | null
  salesDayClosingTime?: string
  transferInstrumentId?: string
}
type ExecutionResult = 'failed' | 'succeeded'
type PayoutScheduleExecutionDetails = { reason?: string; reasonCode?: string; transferId?: string }
type PayoutScheduleExecution = {
  id?: string
  result?: ExecutionResult
  resultDetails?: PayoutScheduleExecutionDetails
  triggeredAt?: string
}
type PayoutScheduleExecutions = { payoutScheduleExecutions: PayoutScheduleExecution[] }
type TopUpCounterparty = { transferInstrumentId: string }
type AmountDTO = { currency: string; value: bigint }
type TopUpAmount = { fixed?: AmountDTO; target?: AmountDTO }
type ScheduleType = 'weekdays' | 'weekly' | 'monthly'
type Schedule = { type: ScheduleType }
type Trigger = { schedule?: Schedule; threshold: AmountDTO }
type RecurringTopUp = {
  counterparty: TopUpCounterparty
  description: string
  id: string
  referenceForBeneficiary?: string
  status?: 'active' | 'inactive'
  topUpAmount: TopUpAmount
  trigger: Trigger
}
type RecurringTopUpsResult = { link: Link; recurringTopUps: RecurringTopUp[] }
type CreateRecurringTopUp = {
  counterparty: TopUpCounterparty
  description: string
  referenceForBeneficiary?: string
  status?: 'active' | 'inactive'
  topUpAmount: TopUpAmount
  trigger: Trigger
}
type AmountUpdate = { currency?: string; value?: bigint }
type TopUpAmountUpdate = { fixed?: AmountUpdate | null; target?: AmountUpdate | null }
type ScheduleUpdate = { type?: ScheduleType }
type TriggerUpdate = { schedule?: ScheduleUpdate | null; threshold?: AmountUpdate }
type RecurringTopUpUpdate = {
  description?: string
  referenceForBeneficiary?: string | null
  status?: 'active' | 'inactive' | null
  topUpAmount?: TopUpAmountUpdate
  trigger?: TriggerUpdate
}
type PayoutSweepExecutionDetails = {
  reason?: string
  reasonCode?: string
  sweepConfigurationDisabled?: boolean
  transferId?: string
}
type PayoutSweepExecution = {
  id?: string
  result?: ExecutionResult
  resultDetails?: PayoutSweepExecutionDetails
  triggeredAt?: string
}
type PayoutSweepExecutions = { link: Link; sweepExecutions: PayoutSweepExecution[] }
type Scope = 'perDay' | 'perTransaction'
type TransferType = 'instant' | 'all'
type LimitStatus = 'active' | 'inactive' | 'pendingSCA' | 'scheduled'
type ScaExemption =
  | 'setByPlatform'
  | 'initialLimit'
  | 'lowerLimit'
  | 'notRegulated'
  | 'alreadyPerformed'
type ScaStatus = 'notPerformed' | 'pending' | 'performed'
type ScaInformation = { exemption?: ScaExemption; status: ScaStatus }
type TransferLimit = {
  amount: Amount
  endsAt?: string
  id: string
  limitStatus: LimitStatus
  reference?: string
  scaInformation?: ScaInformation
  scope: Scope
  startsAt: string
  transferType: TransferType
}
type TransferLimitListResponse = { transferLimits: TransferLimit[] }
type CreateScaInformation = { exemption?: ScaExemption; scaOnApproval?: boolean }
type CreateTransferLimitRequest = {
  amount: Amount
  endsAt?: string
  reference?: string
  scaInformation?: CreateScaInformation
  scope: Scope
  startsAt?: string
  transferType: TransferType
}
type ApproveTransferLimitRequest = { transferLimitIds: string[] }
type BalancePlatformConfiguration = {
  automaticApplication?: boolean
  balancePlatformId: string
  countryCode?: string
  createdAt: string
  currency?: string
  defaultDescription?: string
  defaultFrequency?: ScheduledPayoutFrequency
  defaultFrequencyValue?: number
  defaultReference?: string
  defaultReferenceForBeneficiary?: string
  enabled?: boolean
  id?: string
  maxPayoutAmount?: bigint
  minPayoutAmount?: bigint
  payoutScheduleDescription: string
  retainedAmount?: bigint
  updatedAt?: string
  userSettlementDelay: number
  userSettlementTime: string
  userSettlementTimeZone: string
}
type BalancePlatformConfigurations = {
  balancePlatformPayoutSchedules: BalancePlatformConfiguration[]
}
type SettingStatus = string
type Target = { id: string; type: 'balanceAccount' | 'accountHolder' | 'balancePlatform' }
type SettingType = 'balance'
type WebhookSetting = {
  currency: string
  id: string
  status: SettingStatus
  target: Target
  type: SettingType
}
type WebhookSettings = { webhookSettings?: WebhookSetting[] }
type Condition = {
  balanceType: 'balance' | 'available' | 'pending' | 'reserved'
  conditionType: 'greaterThan' | 'greaterThanOrEqual' | 'lessThan' | 'lessThanOrEqual'
  value: bigint
}
type BalanceWebhookSettingInfo = {
  conditions?: Condition[]
  currency: string
  status: 'active' | 'inactive'
  target: Target
  type: 'balance'
}
type TargetUpdate = { id?: string; type?: 'balanceAccount' | 'accountHolder' | 'balancePlatform' }
type BalanceWebhookSettingInfoUpdate = {
  conditions?: Condition[] | null
  currency?: string
  status?: 'active' | 'inactive'
  target?: TargetUpdate
  type?: 'balance'
}
type MandatePartyIdentification = { fullName?: string }
type MandateAccountIdentification = { type: string }
type MandateBankAccount = {
  accountHolder: MandatePartyIdentification
  accountIdentification: MandateAccountIdentification
}
type MandateStatus = 'pending' | 'approved' | 'cancelled'
type MandateType = 'bacs'
type Mandate = {
  balanceAccountId?: string
  counterparty?: MandateBankAccount
  createdAt?: string
  id?: string
  paymentInstrumentId?: string
  status?: MandateStatus
  type?: MandateType
  updatedAt?: string
}
type ListMandatesResponse = { link: Link; mandates: Mandate[] }
type MandateUpdate = { paymentInstrumentId?: string | null }
type AuthorisedCardUsers = { legalEntityIds?: string[] }
type ScaEntityType = 'accountHolder' | 'legalEntity' | 'paymentInstrument'
type ScaDeviceType = 'browser' | 'ios' | 'android'
type AssociationStatus = 'pendingApproval' | 'active'
type AssociationListing = {
  createdAt: string
  entityId: string
  entityType: ScaEntityType
  scaDeviceId: string
  scaDeviceName?: string
  scaDeviceType: ScaDeviceType
  status: AssociationStatus
}
type ListAssociationsResponse = {
  _links: Link
  data: AssociationListing[]
  itemsTotal: number
  pagesTotal: number
}
type RemoveAssociationRequest = {
  entityId: string
  entityType: ScaEntityType
  scaDeviceIds: string[]
}
type ApproveAssociationRequest = {
  entityId: string
  entityType: ScaEntityType
  scaDeviceIds: string[]
  status: AssociationStatus
}
type Association = {
  entityId: string
  entityType: ScaEntityType
  scaDeviceId: string
  status: AssociationStatus
}
type ApproveAssociationResponse = { scaAssociations: Association[] }
type BeginScaDeviceRegistrationRequest = { name: string; sdkOutput: string }
type ScaDevice = { id: string; name: string; type: ScaDeviceType }
type BeginScaDeviceRegistrationResponse = { scaDevice?: ScaDevice; sdkInput?: string }
type FinishScaDeviceRegistrationRequest = { sdkOutput: string }
type FinishScaDeviceRegistrationResponse = { scaDevice?: ScaDevice }
type ScaEntity = { id: string; type: ScaEntityType }
type SubmitScaAssociationRequest = { entities: ScaEntity[] }
type SubmitScaAssociationResponse = { scaAssociations: Association[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/accountHolders': {
      $post:
        | {
            input: { json: AccountHolderInfo }
            output: AccountHolder
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AccountHolderInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AccountHolderInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AccountHolderInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: AccountHolderInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: AccountHolderInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/accountHolders/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: AccountHolder
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { id: string } } & { json: AccountHolderUpdateRequest }
            output: AccountHolder
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: AccountHolderUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: AccountHolderUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: AccountHolderUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: AccountHolderUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { json: AccountHolderUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/accountHolders/:id/balanceAccounts': {
      $get:
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: PaginatedBalanceAccountsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/accountHolders/:id/taxForms': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: { formType: 'US1099k' | 'US1099nec'; year: unknown; legalEntityId?: string }
            }
            output: GetTaxFormResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: { formType: 'US1099k' | 'US1099nec'; year: unknown; legalEntityId?: string }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: { formType: 'US1099k' | 'US1099nec'; year: unknown; legalEntityId?: string }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: { formType: 'US1099k' | 'US1099nec'; year: unknown; legalEntityId?: string }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & {
              query: { formType: 'US1099k' | 'US1099nec'; year: unknown; legalEntityId?: string }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: { formType: 'US1099k' | 'US1099nec'; year: unknown; legalEntityId?: string }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & {
              query: { formType: 'US1099k' | 'US1099nec'; year: unknown; legalEntityId?: string }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/accountHolders/:id/transactionRules': {
      $get:
        | {
            input: { param: { id: string } }
            output: TransactionRulesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balanceAccounts': {
      $post:
        | {
            input: { json: BalanceAccountInfo }
            output: BalanceAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BalanceAccountInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: BalanceAccountInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: BalanceAccountInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: BalanceAccountInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: BalanceAccountInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balanceAccounts/:balanceAccountId/sweeps': {
      $get:
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: BalanceSweepConfigurationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { balanceAccountId: string } } & { json: CreateSweepConfigurationV2 }
            output: SweepConfigurationV2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string } } & { json: CreateSweepConfigurationV2 }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balanceAccountId: string } } & { json: CreateSweepConfigurationV2 }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string } } & { json: CreateSweepConfigurationV2 }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balanceAccountId: string } } & { json: CreateSweepConfigurationV2 }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string } } & { json: CreateSweepConfigurationV2 }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId': {
      $get:
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: SweepConfigurationV2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { balanceAccountId: string; sweepId: string } } & {
              json: UpdateSweepConfigurationV2
            }
            output: SweepConfigurationV2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } } & {
              json: UpdateSweepConfigurationV2
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } } & {
              json: UpdateSweepConfigurationV2
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } } & {
              json: UpdateSweepConfigurationV2
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } } & {
              json: UpdateSweepConfigurationV2
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } } & {
              json: UpdateSweepConfigurationV2
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balanceAccounts/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: BalanceAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { id: string } } & { json: BalanceAccountUpdateRequest }
            output: BalanceAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: BalanceAccountUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: BalanceAccountUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: BalanceAccountUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: BalanceAccountUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { json: BalanceAccountUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balanceAccounts/:id/paymentInstruments': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: { offset?: unknown; limit?: unknown; status?: string }
            }
            output: PaginatedPaymentInstrumentsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: { offset?: unknown; limit?: unknown; status?: string }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & {
              query: { offset?: unknown; limit?: unknown; status?: string }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & {
              query: { offset?: unknown; limit?: unknown; status?: string }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & {
              query: { offset?: unknown; limit?: unknown; status?: string }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & {
              query: { offset?: unknown; limit?: unknown; status?: string }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balanceAccounts/:id/transactionRules': {
      $get:
        | {
            input: { param: { id: string } }
            output: TransactionRulesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balancePlatforms/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: BalancePlatform
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balancePlatforms/:id/accountHolders': {
      $get:
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: PaginatedAccountHoldersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balancePlatforms/:id/transactionRules': {
      $get:
        | {
            input: { param: { id: string } }
            output: TransactionRulesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/cardorders': {
      $get:
        | {
            input: {
              query: {
                id?: string
                cardManufacturingProfileId?: string
                status?: string
                txVariantCode?: string
                createdSince?: string
                createdUntil?: string
                lockedSince?: string
                lockedUntil?: string
                serviceCenter?: string
                offset?: unknown
                limit?: unknown
              }
            }
            output: PaginatedGetCardOrderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                id?: string
                cardManufacturingProfileId?: string
                status?: string
                txVariantCode?: string
                createdSince?: string
                createdUntil?: string
                lockedSince?: string
                lockedUntil?: string
                serviceCenter?: string
                offset?: unknown
                limit?: unknown
              }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                id?: string
                cardManufacturingProfileId?: string
                status?: string
                txVariantCode?: string
                createdSince?: string
                createdUntil?: string
                lockedSince?: string
                lockedUntil?: string
                serviceCenter?: string
                offset?: unknown
                limit?: unknown
              }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                id?: string
                cardManufacturingProfileId?: string
                status?: string
                txVariantCode?: string
                createdSince?: string
                createdUntil?: string
                lockedSince?: string
                lockedUntil?: string
                serviceCenter?: string
                offset?: unknown
                limit?: unknown
              }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                id?: string
                cardManufacturingProfileId?: string
                status?: string
                txVariantCode?: string
                createdSince?: string
                createdUntil?: string
                lockedSince?: string
                lockedUntil?: string
                serviceCenter?: string
                offset?: unknown
                limit?: unknown
              }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/cardorders/:id/items': {
      $get:
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: PaginatedGetCardOrderItemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { query: { offset?: unknown; limit?: unknown } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/grantAccounts/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: CapitalGrantAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/grantOffers': {
      $get:
        | {
            input: { query: { accountHolderId: string } }
            output: GrantOffers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { accountHolderId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { accountHolderId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { accountHolderId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { accountHolderId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { accountHolderId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/grantOffers/:grantOfferId': {
      $get:
        | {
            input: { param: { grantOfferId: string } }
            output: GrantOffer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { grantOfferId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { grantOfferId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { grantOfferId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { grantOfferId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { grantOfferId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/networkTokens/:networkTokenId': {
      $get:
        | {
            input: { param: { networkTokenId: string } }
            output: GetNetworkTokenResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { networkTokenId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { networkTokenId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { networkTokenId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { networkTokenId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { networkTokenId: string } } & { json: UpdateNetworkTokenRequest }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { networkTokenId: string } } & { json: UpdateNetworkTokenRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { networkTokenId: string } } & { json: UpdateNetworkTokenRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { networkTokenId: string } } & { json: UpdateNetworkTokenRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { networkTokenId: string } } & { json: UpdateNetworkTokenRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentInstrumentGroups': {
      $post:
        | {
            input: { json: PaymentInstrumentGroupInfo }
            output: PaymentInstrumentGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PaymentInstrumentGroupInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: PaymentInstrumentGroupInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: PaymentInstrumentGroupInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: PaymentInstrumentGroupInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: PaymentInstrumentGroupInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentInstrumentGroups/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: PaymentInstrumentGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentInstrumentGroups/:id/transactionRules': {
      $get:
        | {
            input: { param: { id: string } }
            output: TransactionRulesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentInstruments': {
      $post:
        | {
            input: { json: PaymentInstrumentInfo }
            output: PaymentInstrument
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PaymentInstrumentInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: PaymentInstrumentInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: PaymentInstrumentInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: PaymentInstrumentInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: PaymentInstrumentInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentInstruments/reveal': {
      $post:
        | {
            input: { json: PaymentInstrumentRevealRequest }
            output: PaymentInstrumentRevealResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PaymentInstrumentRevealRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: PaymentInstrumentRevealRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: PaymentInstrumentRevealRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: PaymentInstrumentRevealRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: PaymentInstrumentRevealRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentInstruments/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: PaymentInstrument
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { id: string } } & { json: PaymentInstrumentUpdateRequest }
            output: UpdatePaymentInstrument
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: PaymentInstrumentUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: PaymentInstrumentUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: PaymentInstrumentUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: PaymentInstrumentUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { json: PaymentInstrumentUpdateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentInstruments/:id/networkTokenActivationData': {
      $get:
        | {
            input: { param: { id: string } }
            output: NetworkTokenActivationDataResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { id: string } } & { json: NetworkTokenActivationDataRequest }
            output: NetworkTokenActivationDataResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: NetworkTokenActivationDataRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: NetworkTokenActivationDataRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: NetworkTokenActivationDataRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: NetworkTokenActivationDataRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { json: NetworkTokenActivationDataRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentInstruments/:id/networkTokens': {
      $get:
        | {
            input: { param: { id: string } }
            output: ListNetworkTokensResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentInstruments/:id/reveal': {
      $get:
        | {
            input: { param: { id: string } }
            output: PaymentInstrumentRevealInfo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentInstruments/:id/transactionRules': {
      $get:
        | {
            input: { param: { id: string } }
            output: TransactionRulesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/pins/change': {
      $post:
        | {
            input: { json: PinChangeRequest }
            output: PinChangeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PinChangeRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: PinChangeRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: PinChangeRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: PinChangeRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/pins/reveal': {
      $post:
        | {
            input: { json: RevealPinRequest }
            output: RevealPinResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: RevealPinRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: RevealPinRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: RevealPinRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: RevealPinRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/publicKey': {
      $get:
        | {
            input: { query: { purpose?: string; format?: string } }
            output: PublicKeyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { purpose?: string; format?: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { purpose?: string; format?: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { purpose?: string; format?: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { purpose?: string; format?: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/registeredDevices': {
      $get:
        | {
            input: {
              query: { paymentInstrumentId: string; pageNumber?: unknown; pageSize?: unknown }
            }
            output: SearchRegisteredDevicesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { paymentInstrumentId: string; pageNumber?: unknown; pageSize?: unknown }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { paymentInstrumentId: string; pageNumber?: unknown; pageSize?: unknown }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { paymentInstrumentId: string; pageNumber?: unknown; pageSize?: unknown }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { paymentInstrumentId: string; pageNumber?: unknown; pageSize?: unknown }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: { paymentInstrumentId: string; pageNumber?: unknown; pageSize?: unknown }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: RegisterSCARequest }
            output: RegisterSCAResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: RegisterSCARequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: RegisterSCARequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: RegisterSCARequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: RegisterSCARequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: RegisterSCARequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/registeredDevices/:deviceId/associations': {
      $post:
        | {
            input: { param: { deviceId: string } } & { json: AssociationInitiateRequest }
            output: AssociationInitiateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deviceId: string } } & { json: AssociationInitiateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { deviceId: string } } & { json: AssociationInitiateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { deviceId: string } } & { json: AssociationInitiateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { deviceId: string } } & { json: AssociationInitiateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { deviceId: string } } & { json: AssociationInitiateRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { deviceId: string } } & { json: AssociationFinaliseRequest }
            output: AssociationFinaliseResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deviceId: string } } & { json: AssociationFinaliseRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { deviceId: string } } & { json: AssociationFinaliseRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { deviceId: string } } & { json: AssociationFinaliseRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { deviceId: string } } & { json: AssociationFinaliseRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { deviceId: string } } & { json: AssociationFinaliseRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/registeredDevices/:id': {
      $delete:
        | {
            input: { param: { id: string } } & { query: { paymentInstrumentId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { query: { paymentInstrumentId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { paymentInstrumentId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { paymentInstrumentId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { paymentInstrumentId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { query: { paymentInstrumentId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { id: string } } & { json: RegisterSCARequest }
            output: RegisterSCAFinalResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: RegisterSCARequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: RegisterSCARequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: RegisterSCARequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: RegisterSCARequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { json: RegisterSCARequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transactionRules': {
      $post:
        | {
            input: { json: TransactionRuleInfo }
            output: TransactionRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TransactionRuleInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: TransactionRuleInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: TransactionRuleInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: TransactionRuleInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: TransactionRuleInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transactionRules/:transactionRuleId': {
      $get:
        | {
            input: { param: { transactionRuleId: string } }
            output: TransactionRuleResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { transactionRuleId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { transactionRuleId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { transactionRuleId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { transactionRuleId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { transactionRuleId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { transactionRuleId: string } }
            output: TransactionRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { transactionRuleId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { transactionRuleId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { transactionRuleId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { transactionRuleId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { transactionRuleId: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { transactionRuleId: string } } & { json: TransactionRuleInfo }
            output: TransactionRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { transactionRuleId: string } } & { json: TransactionRuleInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { transactionRuleId: string } } & { json: TransactionRuleInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { transactionRuleId: string } } & { json: TransactionRuleInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { transactionRuleId: string } } & { json: TransactionRuleInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { transactionRuleId: string } } & { json: TransactionRuleInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transferRoutes/calculate': {
      $post:
        | {
            input: { json: TransferRouteRequest }
            output: TransferRouteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TransferRouteRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: TransferRouteRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: TransferRouteRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: TransferRouteRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/validateBankAccountIdentification': {
      $post:
        | {
            input: { json: BankAccountIdentificationValidationRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { json: BankAccountIdentificationValidationRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: BankAccountIdentificationValidationRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: BankAccountIdentificationValidationRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: BankAccountIdentificationValidationRequest }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/accountHolders/:id/taxFormSummary': {
      $get: {
        input: { param: { id: string } } & { query: { formType: string } }
        output: TaxFormSummaryResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/balanceAccounts/:balanceAccountId/payoutSchedules': {
      $get:
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { currency?: string; cursor?: string; limit?: unknown }
            }
            output: BalanceAccountConfigurations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { currency?: string; cursor?: string; limit?: unknown }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { currency?: string; cursor?: string; limit?: unknown }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { currency?: string; cursor?: string; limit?: unknown }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { currency?: string; cursor?: string; limit?: unknown }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { balanceAccountId: string } } & {
              json: BalanceAccountConfigurationRequest
            }
            output: BalanceAccountConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              json: BalanceAccountConfigurationRequest
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              json: BalanceAccountConfigurationRequest
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              json: BalanceAccountConfigurationRequest
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              json: BalanceAccountConfigurationRequest
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id': {
      $get:
        | {
            input: { param: { balanceAccountId: string; id: string } }
            output: BalanceAccountConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balanceAccountId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { balanceAccountId: string; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { balanceAccountId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balanceAccountId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { balanceAccountId: string; id: string } } & {
              json: BalanceAccountConfigurationUpdate
            }
            output: BalanceAccountConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string; id: string } } & {
              json: BalanceAccountConfigurationUpdate
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string; id: string } } & {
              json: BalanceAccountConfigurationUpdate
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balanceAccountId: string; id: string } } & {
              json: BalanceAccountConfigurationUpdate
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string; id: string } } & {
              json: BalanceAccountConfigurationUpdate
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id/executions': {
      $get:
        | {
            input: { param: { balanceAccountId: string; id: string } } & {
              query: { results?: string; limit?: unknown; offset: unknown }
            }
            output: PayoutScheduleExecutions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string; id: string } } & {
              query: { results?: string; limit?: unknown; offset: unknown }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string; id: string } } & {
              query: { results?: string; limit?: unknown; offset: unknown }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balanceAccountId: string; id: string } } & {
              query: { results?: string; limit?: unknown; offset: unknown }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string; id: string } } & {
              query: { results?: string; limit?: unknown; offset: unknown }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balanceAccounts/:balanceAccountId/recurringTopUps': {
      $get:
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: RecurringTopUpsResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balanceAccountId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { balanceAccountId: string } } & { json: CreateRecurringTopUp }
            output: RecurringTopUp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string } } & { json: CreateRecurringTopUp }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balanceAccountId: string } } & { json: CreateRecurringTopUp }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string } } & { json: CreateRecurringTopUp }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balanceAccountId: string } } & { json: CreateRecurringTopUp }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId': {
      $delete:
        | {
            input: { param: { balanceAccountId: string; topUpId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { balanceAccountId: string; topUpId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balanceAccountId: string; topUpId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string; topUpId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balanceAccountId: string; topUpId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balanceAccountId: string; topUpId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string; topUpId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { balanceAccountId: string; topUpId: string } } & {
              json: RecurringTopUpUpdate
            }
            output: RecurringTopUp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string; topUpId: string } } & {
              json: RecurringTopUpUpdate
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balanceAccountId: string; topUpId: string } } & {
              json: RecurringTopUpUpdate
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string; topUpId: string } } & {
              json: RecurringTopUpUpdate
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balanceAccountId: string; topUpId: string } } & {
              json: RecurringTopUpUpdate
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId/executions': {
      $get:
        | {
            input: { param: { balanceAccountId: string; sweepId: string } } & {
              query: { results?: string; limit?: unknown; cursor?: string }
            }
            output: PayoutSweepExecutions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } } & {
              query: { results?: string; limit?: unknown; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } } & {
              query: { results?: string; limit?: unknown; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } } & {
              query: { results?: string; limit?: unknown; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balanceAccountId: string; sweepId: string } } & {
              query: { results?: string; limit?: unknown; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balanceAccounts/:id/transferLimits': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: { scope?: Scope; transferType?: TransferType; status?: LimitStatus }
            }
            output: TransferLimitListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: { scope?: Scope; transferType?: TransferType; status?: LimitStatus }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: { scope?: Scope; transferType?: TransferType; status?: LimitStatus }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { id: string } } & { header: { 'WWW-Authenticate'?: string } } & {
              json: CreateTransferLimitRequest
            }
            output: TransferLimit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'WWW-Authenticate'?: string } } & {
              json: CreateTransferLimitRequest
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'WWW-Authenticate'?: string } } & {
              json: CreateTransferLimitRequest
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'WWW-Authenticate'?: string } } & {
              json: CreateTransferLimitRequest
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/balanceAccounts/:id/transferLimits/approve': {
      $post:
        | {
            input: { param: { id: string } } & { header: { 'WWW-Authenticate'?: string } } & {
              json: ApproveTransferLimitRequest
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string } } & { header: { 'WWW-Authenticate'?: string } } & {
              json: ApproveTransferLimitRequest
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'WWW-Authenticate'?: string } } & {
              json: ApproveTransferLimitRequest
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'WWW-Authenticate'?: string } } & {
              json: ApproveTransferLimitRequest
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/balanceAccounts/:id/transferLimits/current': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: { scope?: Scope; transferType?: TransferType }
            }
            output: TransferLimitListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: { scope?: Scope; transferType?: TransferType }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: { scope?: Scope; transferType?: TransferType }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/balanceAccounts/:id/transferLimits/:transferLimitId': {
      $get:
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: TransferLimit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/balancePlatforms/:balancePlatformId/payoutSchedules': {
      $get:
        | {
            input: { param: { balancePlatformId: string } } & {
              query: { countryCode?: string; currency?: string }
            }
            output: BalancePlatformConfigurations
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balancePlatformId: string } } & {
              query: { countryCode?: string; currency?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balancePlatformId: string } } & {
              query: { countryCode?: string; currency?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balancePlatformId: string } } & {
              query: { countryCode?: string; currency?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balancePlatformId: string } } & {
              query: { countryCode?: string; currency?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balancePlatforms/:balancePlatformId/payoutSchedules/:id': {
      $get:
        | {
            input: { param: { balancePlatformId: string; id: string } }
            output: BalancePlatformConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balancePlatformId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balancePlatformId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balancePlatformId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balancePlatformId: string; id: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings': {
      $get:
        | {
            input: { param: { balancePlatformId: string; webhookId: string } }
            output: WebhookSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { balancePlatformId: string; webhookId: string } } & {
              json: BalanceWebhookSettingInfo
            }
            output: WebhookSetting
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } } & {
              json: BalanceWebhookSettingInfo
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } } & {
              json: BalanceWebhookSettingInfo
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } } & {
              json: BalanceWebhookSettingInfo
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } } & {
              json: BalanceWebhookSettingInfo
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } } & {
              json: BalanceWebhookSettingInfo
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string } } & {
              json: BalanceWebhookSettingInfo
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balancePlatforms/:balancePlatformId/webhooks/:webhookId/settings/:settingId': {
      $get:
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: WebhookSetting
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { balancePlatformId: string; webhookId: string; settingId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: {
              param: { balancePlatformId: string; webhookId: string; settingId: string }
            } & { json: BalanceWebhookSettingInfoUpdate }
            output: WebhookSetting
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { balancePlatformId: string; webhookId: string; settingId: string }
            } & { json: BalanceWebhookSettingInfoUpdate }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { balancePlatformId: string; webhookId: string; settingId: string }
            } & { json: BalanceWebhookSettingInfoUpdate }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { balancePlatformId: string; webhookId: string; settingId: string }
            } & { json: BalanceWebhookSettingInfoUpdate }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { balancePlatformId: string; webhookId: string; settingId: string }
            } & { json: BalanceWebhookSettingInfoUpdate }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { balancePlatformId: string; webhookId: string; settingId: string }
            } & { json: BalanceWebhookSettingInfoUpdate }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              param: { balancePlatformId: string; webhookId: string; settingId: string }
            } & { json: BalanceWebhookSettingInfoUpdate }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/balancePlatforms/:id/transferLimits': {
      $get:
        | {
            input: { param: { id: string } } & {
              query: { scope?: Scope; transferType?: TransferType; status?: LimitStatus }
            }
            output: TransferLimitListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & {
              query: { scope?: Scope; transferType?: TransferType; status?: LimitStatus }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & {
              query: { scope?: Scope; transferType?: TransferType; status?: LimitStatus }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { id: string } } & { json: CreateTransferLimitRequest }
            output: TransferLimit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: CreateTransferLimitRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { json: CreateTransferLimitRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/balancePlatforms/:id/transferLimits/:transferLimitId': {
      $get:
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: TransferLimit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string; transferLimitId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/mandates': {
      $get:
        | {
            input: {
              query: { balanceAccountId?: string; paymentInstrumentId?: string; cursor?: string }
            }
            output: ListMandatesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { balanceAccountId?: string; paymentInstrumentId?: string; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { balanceAccountId?: string; paymentInstrumentId?: string; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { balanceAccountId?: string; paymentInstrumentId?: string; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: { balanceAccountId?: string; paymentInstrumentId?: string; cursor?: string }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/mandates/:mandateId': {
      $get:
        | {
            input: { param: { mandateId: string } }
            output: Mandate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { mandateId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { mandateId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { mandateId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { mandateId: string } } & { json: MandateUpdate }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { mandateId: string } } & { json: MandateUpdate }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { mandateId: string } } & { json: MandateUpdate }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { mandateId: string } } & { json: MandateUpdate }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: string } } & { json: MandateUpdate }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { mandateId: string } } & { json: MandateUpdate }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/mandates/:mandateId/cancel': {
      $post:
        | { input: { param: { mandateId: string } }; output: {}; outputFormat: string; status: 202 }
        | {
            input: { param: { mandateId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { mandateId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { mandateId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { mandateId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers': {
      $get:
        | {
            input: { param: { paymentInstrumentId: string } }
            output: AuthorisedCardUsers
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentInstrumentId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentInstrumentId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { paymentInstrumentId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentInstrumentId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { paymentInstrumentId: string } } & { json: AuthorisedCardUsers }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { paymentInstrumentId: string } } & { json: AuthorisedCardUsers }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentInstrumentId: string } } & { json: AuthorisedCardUsers }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentInstrumentId: string } } & { json: AuthorisedCardUsers }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { paymentInstrumentId: string } } & { json: AuthorisedCardUsers }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { paymentInstrumentId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { paymentInstrumentId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentInstrumentId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
      $patch:
        | {
            input: { param: { paymentInstrumentId: string } } & { json: AuthorisedCardUsers }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { paymentInstrumentId: string } } & { json: AuthorisedCardUsers }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentInstrumentId: string } } & { json: AuthorisedCardUsers }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentInstrumentId: string } } & { json: AuthorisedCardUsers }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { paymentInstrumentId: string } } & { json: AuthorisedCardUsers }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/scaAssociations': {
      $get:
        | {
            input: {
              query: {
                entityType: ScaEntityType
                entityId: string
                pageSize: unknown
                pageNumber: unknown
              }
            }
            output: ListAssociationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                entityType: ScaEntityType
                entityId: string
                pageSize: unknown
                pageNumber: unknown
              }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                entityType: ScaEntityType
                entityId: string
                pageSize: unknown
                pageNumber: unknown
              }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                entityType: ScaEntityType
                entityId: string
                pageSize: unknown
                pageNumber: unknown
              }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                entityType: ScaEntityType
                entityId: string
                pageSize: unknown
                pageNumber: unknown
              }
            }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { header: { 'WWW-Authenticate': string } } & { json: RemoveAssociationRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { header: { 'WWW-Authenticate': string } } & { json: RemoveAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'WWW-Authenticate': string } } & { json: RemoveAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'WWW-Authenticate': string } } & { json: RemoveAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { header: { 'WWW-Authenticate': string } } & { json: ApproveAssociationRequest }
            output: ApproveAssociationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'WWW-Authenticate': string } } & { json: ApproveAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'WWW-Authenticate': string } } & { json: ApproveAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'WWW-Authenticate': string } } & { json: ApproveAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/scaDevices': {
      $post:
        | {
            input: { json: BeginScaDeviceRegistrationRequest }
            output: BeginScaDeviceRegistrationResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: BeginScaDeviceRegistrationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: BeginScaDeviceRegistrationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: BeginScaDeviceRegistrationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: BeginScaDeviceRegistrationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: BeginScaDeviceRegistrationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/scaDevices/:deviceId': {
      $delete:
        | { input: { param: { deviceId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { deviceId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { deviceId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { deviceId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { deviceId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { deviceId: string } }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { deviceId: string } } & { json: FinishScaDeviceRegistrationRequest }
            output: FinishScaDeviceRegistrationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deviceId: string } } & { json: FinishScaDeviceRegistrationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { deviceId: string } } & { json: FinishScaDeviceRegistrationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { deviceId: string } } & { json: FinishScaDeviceRegistrationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { deviceId: string } } & { json: FinishScaDeviceRegistrationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } } & { json: FinishScaDeviceRegistrationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { deviceId: string } } & { json: FinishScaDeviceRegistrationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/scaDevices/:deviceId/scaAssociations': {
      $post:
        | {
            input: { param: { deviceId: string } } & { json: SubmitScaAssociationRequest }
            output: SubmitScaAssociationResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { deviceId: string } } & { json: SubmitScaAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { deviceId: string } } & { json: SubmitScaAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { deviceId: string } } & { json: SubmitScaAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { deviceId: string } } & { json: SubmitScaAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } } & { json: SubmitScaAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { deviceId: string } } & { json: SubmitScaAssociationRequest }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
