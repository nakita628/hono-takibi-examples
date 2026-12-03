type AccountType = 'prime' | 'business' | 'cdp'
type AccountId = string
type Owner = string
type AccountName = string
type Account = {
  accountId: AccountId
  type: AccountType
  owner: Owner
  name?: AccountName
  createdAt: string
  updatedAt: string
}
type ListResponse = { nextPageToken?: string }
type ErrorType =
  | 'already_exists'
  | 'authorization_expired'
  | 'bad_gateway'
  | 'capture_expired'
  | 'client_closed_request'
  | 'customer_not_authorized'
  | 'endpoint_unavailable'
  | 'faucet_limit_exceeded'
  | 'forbidden'
  | 'idempotency_error'
  | 'incompatible_event_types'
  | 'internal_server_error'
  | 'invalid_request'
  | 'invalid_webhook_headers'
  | 'invalid_webhook_url'
  | 'invalid_sql_query'
  | 'invalid_signature'
  | 'malformed_transaction'
  | 'not_found'
  | 'operation_in_progress'
  | 'payment_method_required'
  | 'payment_required'
  | 'settlement_failed'
  | 'rate_limit_exceeded'
  | 'request_canceled'
  | 'service_unavailable'
  | 'subscription_limit_exceeded'
  | 'timed_out'
  | 'unauthorized'
  | 'unsupported_tos_language'
  | 'policy_violation'
  | 'policy_in_use'
  | 'account_limit_exceeded'
  | 'network_not_tradable'
  | 'guest_permission_denied'
  | 'guest_region_forbidden'
  | 'guest_transaction_limit'
  | 'guest_transaction_count'
  | 'phone_number_verification_expired'
  | 'otp_verification_code_invalid'
  | 'otp_verification_destination_mismatch'
  | 'otp_verification_expired'
  | 'otp_verification_invalid'
  | 'otp_verification_not_found'
  | 'otp_verification_required'
  | 'document_verification_failed'
  | 'recipient_allowlist_violation'
  | 'recipient_allowlist_pending'
  | 'refund_expired'
  | 'travel_rules_recipient_violation'
  | 'source_account_invalid'
  | 'target_account_invalid'
  | 'source_account_not_found'
  | 'target_account_not_found'
  | 'source_asset_not_supported'
  | 'target_asset_not_supported'
  | 'target_email_invalid'
  | 'target_onchain_address_invalid'
  | 'transfer_amount_invalid'
  | 'transfer_asset_not_supported'
  | 'transfer_quote_expired'
  | 'insufficient_balance'
  | 'metadata_too_many_entries'
  | 'metadata_key_too_long'
  | 'metadata_value_too_long'
  | 'travel_rules_field_missing'
  | 'asset_mismatch'
  | 'mfa_already_enrolled'
  | 'mfa_invalid_code'
  | 'mfa_challenge_not_found'
  | 'mfa_flow_expired'
  | 'mfa_required'
  | 'mfa_not_enrolled'
  | 'order_quote_expired'
  | 'order_already_filled'
  | 'order_already_canceled'
  | 'account_not_ready'
  | 'insufficient_liquidity'
  | 'insufficient_allowance'
  | 'transaction_simulation_failed'
  | 'delegation_not_found'
  | 'delegation_expired'
  | 'delegation_revoked'
  | 'delegation_not_authorized'
  | 'delegation_not_enabled'
  | 'network_mismatch'
  | 'already_enabled'
  | 'payment_session_already_canceled'
  | 'payment_session_already_authorized'
  | 'payment_session_action_pending'
  | 'no_capturable_balance'
  | 'no_voidable_balance'
  | 'no_refundable_balance'
  | 'entity_not_configured_for_payment_acceptance'
  | 'entity_not_configured_for_top_up'
  | 'daily_transaction_limit_exceeded'
  | 'daily_amount_limit_exceeded'
  | 'stale_attestation'
  | 'moderation_rejected'
  | 'mandate_action_pending'
  | 'mandate_policy_violation'
  | 'mandate_expired'
  | 'mandate_canceled'
  | 'mandate_revoked'
  | 'mandate_invalid_status'
  | 'policy_not_applicable'
type Url = string
type CapabilityName =
  | 'custodyCrypto'
  | 'custodyFiat'
  | 'custodyStablecoin'
  | 'tradeCrypto'
  | 'tradeStablecoin'
  | 'transferCrypto'
  | 'transferFiat'
  | 'transferStablecoin'
type Error = {
  errorType: ErrorType
  errorMessage: string
  correlationId?: string
  errorLink?: Url
  unauthorizedCapabilities?: CapabilityName[]
}
type Compliance = { requesterIpAddress?: string }
type CreateAccountRequest = { owner?: Owner; name?: AccountName; compliance?: Compliance }
type AccountPolicyId = string
type AppliedAccountPolicy = { accountId: AccountId; accountPolicyId?: AccountPolicyId }
type UpdateAccountPolicyRequest = { accountPolicyId: AccountPolicyId }
type AccountPolicy = { accountId: AccountId; accountPolicyId: AccountPolicyId }
type Asset = string
type AssetType = 'fiat' | 'crypto'
type BalancesAsset = { symbol: Asset; type: AssetType; name: string; decimals: number }
type AmountDetail = { available: string; total: string }
type Balance = { asset: BalancesAsset; amount: { [key: string]: AmountDetail } }
type Balances = { balances: Balance[] }
type CustomerType = 'individual'
type CapabilityInput = { requested: boolean }
type CapabilitiesMapInput = {
  custodyCrypto?: CapabilityInput
  custodyFiat?: CapabilityInput
  custodyStablecoin?: CapabilityInput
  tradeCrypto?: CapabilityInput
  tradeStablecoin?: CapabilityInput
  transferCrypto?: CapabilityInput
  transferFiat?: CapabilityInput
  transferStablecoin?: CapabilityInput
}
type PhysicalAddress = {
  line1?: string
  line2?: string
  city?: string
  state?: string
  postCode?: string
  countryCode?: string
}
type CustomerAddress = PhysicalAddress & {
  line1?: unknown
  line2?: unknown
  city?: unknown
  postCode?: unknown
  countryCode?: 'US'
  state?: unknown
}
type DateOfBirthLenient = { day?: string; month?: string; year?: string }
type CountryCode = string
type Email = string
type PhoneNumber = string
type IndividualInput = {
  firstName?: string
  lastName?: string
  address?: CustomerAddress
  ssnLast4?: string
  dateOfBirth?: DateOfBirthLenient
  fullSsn?: string
  citizenship?: CountryCode
  email?: Email
  phoneNumber?: PhoneNumber
  purposeOfAccount?:
    | 'investing'
    | 'long_term_investment'
    | 'short_term_investment'
    | 'trading'
    | 'trading_on_coinbase'
    | 'trading_on_other_exchanges'
    | 'day_trading'
    | 'arbitrage_trading'
    | 'online_purchases'
    | 'online_payments'
    | 'payments_or_gifts'
    | 'payments_to_friends'
    | 'transfer_crypto'
    | 'investing_on_other_exchanges'
    | 'business'
    | 'other'
  sourceOfFunds?:
    | 'salary'
    | 'employment_business_income'
    | 'investments'
    | 'savings'
    | 'pension'
    | 'business_earnings'
    | 'crypto_assets'
    | 'inheritance'
    | 'sale_of_assets'
    | 'sale_of_company_shares_or_dividends'
    | 'sale_of_property'
    | 'sale_of_other_assets'
    | 'credit_or_loan'
    | 'government_benefits_or_credits'
    | 'legal_settlement'
    | 'family_or_third_party'
    | 'lottery_or_gambling'
    | 'crypto_mining'
    | 'other'
  employmentStatus?:
    | 'employed_fulltime'
    | 'employed_parttime'
    | 'self_employed'
    | 'employed_government_official'
    | 'employed_company_officer_or_board_member'
    | 'employed_crypto_related_business'
    | 'personal_trader_or_angel_investor'
    | 'crypto_miner'
    | 'student'
    | 'retired'
    | 'homemaker'
    | 'unemployed'
    | 'dependent'
  occupation?:
    | 'agriculture'
    | 'arts_and_media'
    | 'casinos_and_gaming'
    | 'construction'
    | 'cryptocurrency'
    | 'defense'
    | 'education'
    | 'energy_oil_and_gas'
    | 'energy_other'
    | 'entertainment'
    | 'finance'
    | 'financial_services_non_crypto'
    | 'fintech_non_crypto_software_development'
    | 'fintech_non_crypto_internet_only_financial_institution'
    | 'fintech_non_crypto_other'
    | 'food_and_hospitality'
    | 'government'
    | 'health_and_fitness'
    | 'healthcare'
    | 'healthcare_other'
    | 'healthcare_pharmaceuticals'
    | 'mining'
    | 'mining_crypto'
    | 'non_profit_and_charity'
    | 'pharma_industry'
    | 'politics'
    | 'professional_services'
    | 'property_and_construction_building_work'
    | 'property_and_construction_commercial_and_management'
    | 'property_and_construction_design'
    | 'real_estate'
    | 'retail_fashion'
    | 'retail_food_and_beverage'
    | 'retail_jewelry_and_antiques'
    | 'retail_other'
    | 'retail_pharmacy'
    | 'technology'
    | 'technology_and_it'
    | 'transportation'
    | 'all_other_industries_and_services'
    | 'dependent_student_unemployed'
    | 'other'
  expectedVolume?:
    | 'under_1k'
    | '1k_to_10k'
    | '10k_to_100k'
    | '100k_to_250k'
    | '250k_to_750k'
    | '750k_to_1_5m'
    | '1_5m_plus'
}
type ProjectId = string
type TosVersionId = string
type TosAcceptance = { versionId: TosVersionId; language: string; acceptedAt: string }
type UsW9Attestation = {
  form: 'us_w9'
  edeliveryConsent: boolean
  acceptedAt: string
  isExemptBackupWithholding: boolean
}
type TaxAttestation = UsW9Attestation
type CustomerWriteBase = {
  type?: CustomerType
  capabilities?: CapabilitiesMapInput
  individual?: IndividualInput
  projectIds?: ProjectId[]
  tosAcceptances?: TosAcceptance[]
  taxAttestations?: TaxAttestation[]
  compliance?: Compliance
}
type CreateCustomerRequest = CustomerWriteBase & { [key: string]: unknown }
type CustomerId = string
type CapabilityStatus = 'unrequested' | 'pending' | 'active' | 'inactive'
type Capability = { requested: boolean; status: CapabilityStatus }
type CapabilitiesMap = {
  custodyCrypto?: Capability
  custodyFiat?: Capability
  custodyStablecoin?: Capability
  tradeCrypto?: Capability
  tradeStablecoin?: Capability
  transferCrypto?: Capability
  transferFiat?: Capability
  transferStablecoin?: Capability
}
type RequirementStatus = 'due' | 'past_due' | 'pending' | 'rejected'
type TermsOfService = { versionId: TosVersionId; deadline?: string; languages: string[]; url: Url }
type TaxForm = 'us_w9'
type Requirement = {
  status: RequirementStatus
  deadline?: string
  impact?: CapabilityName[]
  tosVersions?: TermsOfService[]
  taxForms?: TaxForm[]
}
type RequirementsMap = { [key: string]: Requirement }
type Individual = { firstName?: string; lastName?: string; email?: Email }
type Customer = {
  customerId: CustomerId
  type: CustomerType
  capabilities: CapabilitiesMap
  requirements: RequirementsMap
  createdAt?: string
  updatedAt?: string
  individual?: Individual
  projectIds?: ProjectId[]
  tosAcceptances?: TosAcceptance[]
}
type UpdateCustomerRequest = CustomerWriteBase
type DepositDestinationType = 'crypto' | 'fiat'
type DepositDestinationStatus = 'active' | 'inactive' | 'pending'
type DepositDestinationId = string
type PaymentNetwork =
  | 'base'
  | 'ethereum'
  | 'solana'
  | 'arbitrum'
  | 'optimism'
  | 'polygon'
  | 'monad'
  | 'sui'
  | 'avacchain'
  | 'tempo'
type BlockchainAddress = string
type DepositDestinationCrypto = { network: PaymentNetwork; address: BlockchainAddress }
type DepositDestinationTargetAccount = { accountId?: AccountId; asset: Asset }
type DestinationTag = string
type OnchainAddress = {
  address: BlockchainAddress
  network: PaymentNetwork
  destinationTag?: DestinationTag
  asset: Asset
}
type DepositDestinationTargetOnchainAddress = OnchainAddress
type DepositDestinationTarget =
  | DepositDestinationTargetAccount
  | DepositDestinationTargetOnchainAddress
type Metadata = { [key: string]: string }
type CryptoDepositDestination = {
  depositDestinationId: DepositDestinationId
  accountId: AccountId
  type: 'crypto'
  crypto: DepositDestinationCrypto
  target?: DepositDestinationTarget
  status: DepositDestinationStatus
  metadata?: Metadata
  createdAt: string
  updatedAt: string
}
type FiatAccountNumber = string
type DepositDestinationPaymentRail = 'ach' | 'fedwire'
type BankAccountUS = {
  accountType: 'us_bank'
  currency: 'usd'
  bankName: string
  beneficiaryName: string
  routingNumber: string
  accountNumber: FiatAccountNumber
  bankAddress?: string
  referenceCode?: string
  supportedRails: DepositDestinationPaymentRail[]
}
type DepositDestinationFiat = BankAccountUS
type FiatDepositDestination = {
  depositDestinationId: DepositDestinationId
  accountId: AccountId
  type: 'fiat'
  fiat: DepositDestinationFiat
  target?: DepositDestinationTarget
  status: DepositDestinationStatus
  metadata?: Metadata
  createdAt: string
  updatedAt: string
}
type DepositDestination = CryptoDepositDestination | FiatDepositDestination
type CreateDepositDestinationRequestBase = {
  accountId: AccountId
  type: DepositDestinationType
  target?: DepositDestinationTarget
  metadata?: Metadata
  compliance?: Compliance
}
type CreateDepositDestinationCrypto = { network: PaymentNetwork }
type CreateCryptoDepositDestinationRequest = CreateDepositDestinationRequestBase & {
  type?: 'crypto'
  crypto: CreateDepositDestinationCrypto
}
type CreateDepositDestinationFiat = { currency: 'usd'; paymentRail?: DepositDestinationPaymentRail }
type CreateFiatDepositDestinationRequest = CreateDepositDestinationRequestBase & {
  type?: 'fiat'
  fiat: CreateDepositDestinationFiat
}
type CreateDepositDestinationRequest =
  | CreateCryptoDepositDestinationRequest
  | CreateFiatDepositDestinationRequest
type TransfersAccount = { accountId: AccountId; asset: Asset }
type CreateTransferSource = TransfersAccount
type PaymentMethodId = string
type PaymentMethod = { paymentMethodId: PaymentMethodId; asset: Asset }
type EmailAddress = { email: Email }
type EmailInstrument = EmailAddress & { asset: Asset }
type TransferTarget = TransfersAccount | PaymentMethod | OnchainAddress | EmailInstrument
type PositiveDecimal = string
type IsIntermediary = boolean
type FinancialServiceProviderIdentifier = { type: 'registry_id' | 'lei'; value: string }
type FinancialServiceProvider = {
  name?: string
  identifier?: FinancialServiceProviderIdentifier
  address?: PhysicalAddress
}
type TravelRuleParty = {
  name?: string
  address?: PhysicalAddress
  financialInstitution?: string
  financialServiceProvider?: FinancialServiceProvider
}
type DateOfBirth = { day?: string; month?: string; year?: string }
type TravelRuleOriginator = TravelRuleParty & {
  accountNumber?: string
  virtualAssetServiceProvider?: { identifier?: string; name?: string; address?: PhysicalAddress }
  personalId?: string
  dateOfBirth?: DateOfBirth
}
type TravelRuleBeneficiary = TravelRuleParty & { walletType?: 'custodial' | 'self_custody' }
type TravelRule = {
  isSelf?: boolean
  isIntermediary?: IsIntermediary
  attestVerifiedWalletOwnership?: boolean
  originator?: TravelRuleOriginator
  beneficiary?: TravelRuleBeneficiary
}
type TransferRequest = {
  source: CreateTransferSource
  target: TransferTarget
  amount: PositiveDecimal
  asset: Asset
  amountType?: 'target' | 'source'
  validateOnly?: boolean
  execute: boolean
  metadata?: Metadata
  travelRule?: TravelRule
}
type TransferStatus = 'quoted' | 'processing' | 'completed' | 'failed'
type AchDepositSource = {
  currency: Asset
  companyName: string
  companyEntryDescription: string
  individualIdentificationNumber?: string
}
type FedwireDepositSource = {
  currency: Asset
  omad: string
  accountNumber: string
  originatorName: string
  originatorToBeneficiary?: string[]
}
type TransferSource =
  | TransfersAccount
  | PaymentMethod
  | OnchainAddress
  | AchDepositSource
  | FedwireDepositSource
type TransferExchangeRate = { sourceAsset: Asset; targetAsset: Asset; rate: string }
type TransferFee = {
  type: 'bank' | 'conversion' | 'network' | 'other'
  amount: string
  asset: Asset
}
type TransferFees = TransferFee[]
type TransferEstimate = {
  exchangeRate?: TransferExchangeRate
  targetAmount?: string
  targetAsset?: Asset
  fees?: TransferFees
  estimatedAt: string
}
type TransferFailureCode =
  | 'risk_review_rejected'
  | 'insufficient_balance'
  | 'quote_validation_failed'
  | 'validation_failed'
  | 'timeout'
  | 'reversed'
  | 'provider_error'
  | 'internal_error'
  | 'capability_rejected'
  | 'generic_failure'
type TransferFailureDetails = {
  failureCode: TransferFailureCode
  failureMessage: string
  failureLink: Url
}
type DepositDestinationReference = { id: DepositDestinationId }
type TravelRuleStatus = 'incomplete' | 'completed'
type TransferDetails = {
  depositDestination?: DepositDestinationReference
  onchainTransactions?: { transactionHash: string; network: PaymentNetwork }[]
  travelRule?: { status?: TravelRuleStatus; statusMessage?: string }
}
type Transfer = {
  transferId?: string
  status?: TransferStatus
  source: TransferSource
  target: TransferTarget
  sourceAmount?: string
  sourceAsset?: Asset
  targetAmount?: string
  targetAsset?: Asset
  exchangeRate?: TransferExchangeRate
  fees?: TransferFees
  estimate?: TransferEstimate
  completedAt?: string
  failureReason?: string
  failureDetails?: TransferFailureDetails
  expiresAt?: string
  executedAt?: string
  createdAt?: string
  updatedAt?: string
  metadata?: Metadata
  details?: TransferDetails
}
type DepositTravelRuleVasp = { identifier?: string; name?: string }
type DepositTravelRuleOriginator = {
  accountNumber?: string
  name?: string
  address?: PhysicalAddress
  financialInstitution?: string
  virtualAssetServiceProvider?: DepositTravelRuleVasp
  financialServiceProvider?: FinancialServiceProvider
  personalId?: string
  dateOfBirth?: DateOfBirth
  walletType?: 'custodial' | 'self_custody'
}
type DepositTravelRuleBeneficiary = { name?: string }
type DepositTravelRuleRequest = {
  isSelf?: boolean
  isIntermediary?: IsIntermediary
  attestVerifiedWalletOwnership?: boolean
  originator?: DepositTravelRuleOriginator
  beneficiary?: DepositTravelRuleBeneficiary
}
type DepositTravelRuleResponse = {
  status: TravelRuleStatus
  missingFields?: string[]
  reason?: string
}
type PaymentTargetNetwork = 'base' | 'base-sepolia'
type PaymentTargetWallet = { address: BlockchainAddress; network?: PaymentTargetNetwork }
type PaymentSessionTarget = PaymentTargetWallet | TransfersAccount
type PaymentExpiries = {
  authorizationExpiresAt?: string
  captureExpiresAt?: string
  refundExpiresAt?: string
}
type PaymentRedirect = { failureUrl?: Url; successUrl?: Url }
type CustomerDisplay = {
  merchantName?: string
  displayAmount?: { amount: string; currency: string }
  orderCode?: string
}
type Person = { name?: string; address?: PhysicalAddress }
type PaymentSessionCompliance = Compliance & { buyer?: Person }
type CreatePaymentSessionRequest = {
  amount: string
  asset: Asset
  target: PaymentSessionTarget
  expiries?: PaymentExpiries
  redirect?: PaymentRedirect
  autoCapture?: boolean
  externalReferenceId?: string
  customerDisplay?: CustomerDisplay
  metadata?: Metadata
  compliance?: PaymentSessionCompliance
}
type PaymentSessionId = string
type PaymentSourceNetwork =
  | 'arbitrum'
  | 'arbitrum-sepolia'
  | 'avalanche'
  | 'base'
  | 'base-sepolia'
  | 'ethereum'
  | 'ethereum-sepolia'
  | 'optimism'
  | 'optimism-sepolia'
  | 'polygon'
  | 'polygon-amoy'
  | 'solana'
  | 'solana-devnet'
type PaymentSourceWallet = {
  address: BlockchainAddress
  network?: PaymentSourceNetwork
  asset?: Asset
}
type PaymentSourceCoinbase = { coinbaseUserId: string }
type PaymentSessionSource = PaymentSourceWallet | PaymentSourceCoinbase
type PaymentSessionStatus =
  | 'created'
  | 'canceled'
  | 'authorization_pending'
  | 'authorization_succeeded'
  | 'authorization_failed'
  | 'capture_pending'
  | 'capture_succeeded'
  | 'capture_failed'
  | 'void_pending'
  | 'void_succeeded'
  | 'void_failed'
  | 'refund_pending'
  | 'refund_succeeded'
  | 'refund_failed'
type PaymentSessionBalances = {
  capturable?: string
  captured?: string
  refundable?: string
  refunded?: string
}
type AuthorizationId = string
type PaymentActionStatus = 'pending' | 'succeeded' | 'failed'
type PaymentError = { code?: string; message?: string; occurredAt?: string }
type ExternalReferenceId = string
type CustomerReferenceCode = string
type OperationCustomerDisplay = { referenceCode?: CustomerReferenceCode }
type OnchainTransaction = { transactionHash: string; network: PaymentSourceNetwork }
type Authorization = {
  authorizationId?: AuthorizationId
  paymentSessionId?: PaymentSessionId
  status?: PaymentActionStatus
  amount?: string
  error?: PaymentError
  message?: string
  metadata?: Metadata
  externalReferenceId?: ExternalReferenceId
  customerDisplay?: OperationCustomerDisplay
  source?: PaymentSessionSource
  onchainTransactions?: OnchainTransaction[]
  createdAt?: string
  updatedAt?: string
}
type CaptureId = string
type Capture = {
  captureId?: CaptureId
  paymentSessionId?: PaymentSessionId
  status?: PaymentActionStatus
  amount?: string
  finalCapture: boolean
  error?: PaymentError
  metadata?: Metadata
  externalReferenceId?: ExternalReferenceId
  customerDisplay?: OperationCustomerDisplay
  onchainTransactions?: OnchainTransaction[]
  createdAt?: string
  updatedAt?: string
}
type VoidId = string
type Void = {
  voidId?: VoidId
  paymentSessionId?: PaymentSessionId
  status?: PaymentActionStatus
  amount?: string
  error?: PaymentError
  metadata?: Metadata
  externalReferenceId?: ExternalReferenceId
  customerDisplay?: OperationCustomerDisplay
  onchainTransactions?: OnchainTransaction[]
  createdAt?: string
  updatedAt?: string
}
type RefundId = string
type RefundWallet = { address: BlockchainAddress }
type RefundCoinbase = { coinbaseUserId: string; asset: Asset }
type RefundSource = TransfersAccount | RefundWallet | RefundCoinbase
type Refund = {
  refundId?: RefundId
  paymentSessionId?: PaymentSessionId
  source?: RefundSource
  status?: PaymentActionStatus
  amount?: string
  reason?: string
  error?: PaymentError
  metadata?: Metadata
  externalReferenceId?: ExternalReferenceId
  customerDisplay?: OperationCustomerDisplay
  onchainTransactions?: OnchainTransaction[]
  createdAt?: string
  updatedAt?: string
}
type PaymentSession = {
  paymentSessionId?: PaymentSessionId
  entityId?: string
  amount?: string
  asset?: Asset
  target?: PaymentSessionTarget
  autoCapture?: boolean
  expiries?: PaymentExpiries
  source?: PaymentSessionSource
  status?: PaymentSessionStatus
  balances?: PaymentSessionBalances
  authorizations?: Authorization[]
  captures?: Capture[]
  voids?: Void[]
  refunds?: Refund[]
  url?: Url
  x402Url?: Url
  redirect?: PaymentRedirect
  customerDisplay?: CustomerDisplay
  metadata?: Metadata
  externalReferenceId?: string
  cancellationReason?: string
  createdAt?: string
  updatedAt?: string
}
type CancelPaymentSessionRequest = { cancellationReason?: string }
type EIP712Domain = {
  name?: string
  version?: string
  chainId?: bigint
  verifyingContract?: string
  salt?: string
}
type EIP712Types = { [key: string]: unknown }
type EIP712Message = {
  domain: EIP712Domain
  types: EIP712Types
  primaryType: string
  message: { [key: string]: unknown }
}
type EIP3009Payload = { payloadId: string; type: 'eip3009'; data: EIP712Message }
type Permit2Payload = { payloadId: string; type: 'permit2'; data: EIP712Message }
type Erc20ApprovalPayload = {
  payloadId: string
  type: 'erc20_approval'
  data: {
    chainId: number
    to: string
    data: string
    value: string
    gas?: string
    maxFeePerGas?: string
    maxPriorityFeePerGas?: string
  }
}
type SpendPermissionPayload = { payloadId: string; type: 'spend_permission'; data: EIP712Message }
type OnchainSignaturePayload =
  | EIP3009Payload
  | Permit2Payload
  | Erc20ApprovalPayload
  | SpendPermissionPayload
type WalletAuthorizationOption = {
  optionId: string
  source: PaymentSourceWallet
  amount: string
  asset: Asset
  network: PaymentSourceNetwork
  payloads: OnchainSignaturePayload[]
}
type WalletAuthorizationFundsRequirement = {
  asset: Asset
  network: PaymentSourceNetwork
  currentBalance: string
  requiredBalance: string
}
type IneligibleWalletAuthorizationAddress = {
  address: BlockchainAddress
  code: 'insufficient_funds' | 'superseded_by_preferred_option' | 'option_unavailable'
  message: string
  fundsRequired?: WalletAuthorizationFundsRequirement[]
}
type WalletAuthorizationOptionsResponse = {
  options: WalletAuthorizationOption[]
  ineligibleAddresses: IneligibleWalletAuthorizationAddress[]
}
type OnchainSignedPayload = { payloadId?: string; signature?: string }
type WalletAuthorizationRequest = {
  optionId: string
  signedPayloads: OnchainSignedPayload[]
  metadata?: Metadata
  customerDisplay?: OperationCustomerDisplay
  externalReferenceId?: ExternalReferenceId
}
type CoinbaseAuthorizationRequest = {
  metadata?: Metadata
  customerDisplay?: OperationCustomerDisplay
  externalReferenceId?: ExternalReferenceId
}
type MandateId = string
type MandateAuthorizationRequest = {
  mandateId: MandateId
  metadata?: Metadata
  customerDisplay?: OperationCustomerDisplay
  externalReferenceId?: ExternalReferenceId
}
type CreateCaptureRequest = {
  amount?: string
  finalCapture: boolean
  metadata?: Metadata
  externalReferenceId?: ExternalReferenceId
  customerDisplay?: OperationCustomerDisplay
}
type CreateVoidRequest = {
  metadata?: Metadata
  externalReferenceId?: ExternalReferenceId
  customerDisplay?: OperationCustomerDisplay
}
type CreateRefundRequest = {
  source: RefundSource
  amount?: string
  reason?: string
  metadata?: Metadata
  externalReferenceId?: ExternalReferenceId
  customerDisplay?: OperationCustomerDisplay
}
type MandatePolicyPeriod = 'day' | 'week' | 'month' | 'year'
type MandatePolicyPeriodCap = { amount: string; period: MandatePolicyPeriod }
type MandatePolicy = {
  maxPerAuthorization?: string
  maxPerPeriod?: MandatePolicyPeriodCap
  minSetupBalance?: string
}
type MandateCustomerDisplay = { merchantName?: string }
type CreateMandateRequest = {
  asset: Asset
  policy?: MandatePolicy
  expiresAt?: string
  approvalRedirect?: PaymentRedirect
  revocationRedirect?: PaymentRedirect
  customerDisplay?: MandateCustomerDisplay
  metadata?: Metadata
}
type MandateSourceWallet = PaymentSourceWallet
type MandateSource = MandateSourceWallet
type MandateStatus =
  | 'created'
  | 'approval_pending'
  | 'approval_succeeded'
  | 'approval_failed'
  | 'revocation_pending'
  | 'revocation_succeeded'
  | 'revocation_failed'
  | 'canceled'
type Mandate = {
  mandateId: MandateId
  asset: Asset
  source?: MandateSource
  policy: MandatePolicy
  status: MandateStatus
  expiresAt?: string
  url?: Url
  revocationUrl?: Url
  approvalRedirect?: PaymentRedirect
  revocationRedirect?: PaymentRedirect
  customerDisplay?: MandateCustomerDisplay
  approvedAt?: string
  canceledAt?: string
  revokedAt?: string
  metadata?: Metadata
  createdAt: string
  updatedAt: string
}
type CancelMandateRequest = { reason?: string }
type RevocationId = string
type RevocationStatus = 'pending' | 'succeeded' | 'failed'
type Revocation = {
  revocationId: RevocationId
  mandateId: MandateId
  status: RevocationStatus
  onchainTransactions?: OnchainTransaction[]
  error?: PaymentError
  metadata?: Metadata
  createdAt: string
  updatedAt: string
}
type WalletRevocationRequest = {
  optionId: string
  signedPayloads: OnchainSignedPayload[]
  reason?: string
  metadata?: Metadata
}
type EIP2612Payload = { payloadId: string; type: 'eip2612'; data: EIP712Message }
type Permit2AllowancePayload = { payloadId: string; type: 'permit2'; data: EIP712Message }
type SolanaSubscriptionPayloadData = { transaction: string }
type SolanaSubscriptionPayload = {
  payloadId: string
  type: 'solana_subscription'
  data: SolanaSubscriptionPayloadData
}
type RevocationPayload =
  | EIP2612Payload
  | Permit2AllowancePayload
  | Erc20ApprovalPayload
  | SolanaSubscriptionPayload
type WalletMandateRevocationOption = {
  optionId: string
  source: MandateSourceWallet
  payloads: RevocationPayload[]
}
type WalletMandateRevocationOptionsResponse = { options: WalletMandateRevocationOption[] }
type ApprovalId = string
type ApprovalStatus = 'pending' | 'succeeded' | 'failed'
type Approval = {
  approvalId: ApprovalId
  status: ApprovalStatus
  source?: MandateSource
  onchainTransactions?: OnchainTransaction[]
  error?: PaymentError
  metadata?: Metadata
  createdAt: string
  updatedAt: string
}
type WalletApprovalRequest = {
  optionId: string
  signedPayloads: OnchainSignedPayload[]
  metadata?: Metadata
}
type ApprovalPayload =
  | EIP2612Payload
  | Permit2AllowancePayload
  | Erc20ApprovalPayload
  | SolanaSubscriptionPayload
type WalletMandateApprovalOption = {
  optionId: string
  source: MandateSourceWallet
  payloads: ApprovalPayload[]
}
type WalletMandateApprovalFundsRequirement = {
  asset: Asset
  network: PaymentSourceNetwork
  currentBalance: string
  requiredBalance: string
}
type IneligibleWalletMandateApprovalAddresses = {
  address: BlockchainAddress
  code: 'insufficient_funds' | 'superseded_by_preferred_option'
  message: string
  fundsRequired?: WalletMandateApprovalFundsRequirement[]
}
type WalletMandateApprovalOptionsResponse = {
  options: WalletMandateApprovalOption[]
  ineligibleAddresses: IneligibleWalletMandateApprovalAddresses[]
}
type TopUpLinkAmount = PositiveDecimal & string
type TopUpLinkAsset = Asset & 'usdc'
type HttpsUrl = string
type TopUpCustomerDisplayInput = { merchantName?: string }
type CreateTopUpLinkRequest = {
  topUpAmount: TopUpLinkAmount
  orderTotalAmount?: TopUpLinkAmount
  asset: TopUpLinkAsset
  redirectUrl?: HttpsUrl
  customerDisplay?: TopUpCustomerDisplayInput
}
type TopUpLinkId = string
type TopUpCustomerDisplay = { merchantName: string }
type TopUpLink = {
  topUpLinkId: TopUpLinkId
  topUpAmount: TopUpLinkAmount
  asset: TopUpLinkAsset
  orderTotalAmount?: TopUpLinkAmount
  redirectUrl?: HttpsUrl
  customerDisplay: TopUpCustomerDisplay
  topUpUrl: HttpsUrl
  expiresAt: string
  createdAt: string
}
type DisbursementSource = TransfersAccount
type DisbursementCoinbaseTarget = { coinbaseUserId: string }
type Network =
  | 'base'
  | 'ethereum'
  | 'solana'
  | 'aptos'
  | 'arbitrum'
  | 'arbitrum-sepolia'
  | 'optimism'
  | 'polygon'
  | 'world'
  | 'world-sepolia'
type DisbursementWalletTarget = { address: BlockchainAddress; network: Network }
type DisbursementTarget = DisbursementCoinbaseTarget | DisbursementWalletTarget
type DisbursementCompliance = Compliance & { recipient?: Person }
type CreateDisbursementRequest = {
  source: DisbursementSource
  target: DisbursementTarget
  amount: string
  asset: Asset
  reason?: string
  externalReferenceId?: string
  customerDisplay?: OperationCustomerDisplay & { merchantName?: string }
  metadata?: Metadata
  compliance?: DisbursementCompliance
}
type DisbursementId = string
type Disbursement = {
  disbursementId: DisbursementId
  source: DisbursementSource
  target: DisbursementTarget
  amount: string
  asset: Asset
  status: PaymentActionStatus
  reason?: string
  externalReferenceId?: string
  customerDisplay?: OperationCustomerDisplay & { merchantName?: string }
  metadata?: Metadata
  error?: PaymentError
  onchainTransactions?: OnchainTransaction[]
  createdAt: string
  updatedAt: string
}
type EmailAuthentication = { type: 'email'; email: Email }
type SmsAuthentication = { type: 'sms'; phoneNumber: PhoneNumber }
type DeveloperJWTAuthentication = { type: 'jwt'; kid: string; sub: string }
type OAuth2ProviderType = 'google' | 'apple' | 'x' | 'telegram' | 'github'
type OAuth2Authentication = {
  type: OAuth2ProviderType
  sub: string
  email?: string
  name?: string
  username?: string
}
type TelegramAuthentication = {
  type: OAuth2ProviderType
  id: number
  firstName?: string
  lastName?: string
  photoUrl?: string
  authDate: number
  username?: string
}
type SiweAuthentication = { type: 'siwe'; address: BlockchainAddress }
type AuthenticationMethod =
  | EmailAuthentication
  | SmsAuthentication
  | DeveloperJWTAuthentication
  | OAuth2Authentication
  | TelegramAuthentication
  | SiweAuthentication
type AuthenticationMethods = AuthenticationMethod[]
type MFAMethods = {
  enrollmentPromptedAt?: string
  totp?: { enrolledAt: string }
  sms?: { enrolledAt: string }
}
type EndUserEvmAccount = {
  address: string
  createdAt: string
  exportedAt?: string | null
  ejectedAt?: string | null
}
type EndUserEvmSmartAccount = { address: string; ownerAddresses: string[]; createdAt: string }
type EndUserSolanaAccount = {
  address: string
  createdAt: string
  exportedAt?: string | null
  ejectedAt?: string | null
}
type EndUser = {
  userId: string
  authenticationMethods: AuthenticationMethods
  mfaMethods?: MFAMethods
  evmAccounts: string[]
  evmAccountObjects: EndUserEvmAccount[]
  evmSmartAccounts: string[]
  evmSmartAccountObjects: EndUserEvmSmartAccount[]
  solanaAccounts: string[]
  solanaAccountObjects: EndUserSolanaAccount[]
  createdAt: string
}
type BorrowProductNetwork = 'base'
type BorrowProductProtocol = 'morpho_blue'
type BorrowProductId = string
type BorrowProductVenue = { venueId: string; entrypointAddress: string; name: string }
type BorrowProductToken = { address: string; symbol: string; decimals: bigint }
type BorrowProductAssetCapability = { type: 'collateral' | 'debt'; enabled: boolean }
type BorrowProductAsset = {
  assetId: string
  token: BorrowProductToken
  capabilities: BorrowProductAssetCapability[]
}
type BorrowProductSnapshot = {
  blockNumber: bigint
  blockHash: string
  blockTimestamp: bigint
  observedAt: string
}
type MorphoBlueMarketParams = {
  onchainMarketId: string
  loanToken: BorrowProductToken
  collateralToken: BorrowProductToken
  oracleAddress: string
  interestRateModelAddress: string
  lltvBps: number
}
type MorphoBlueProtocolDetails = { type: 'morpho_blue'; marketParams: MorphoBlueMarketParams }
type BorrowProductProtocolDetails = MorphoBlueProtocolDetails
type BorrowProduct = {
  borrowProductId: BorrowProductId
  network: BorrowProductNetwork
  name: string
  venue: BorrowProductVenue
  assets: BorrowProductAsset[]
  snapshot: BorrowProductSnapshot
  protocolDetails: BorrowProductProtocolDetails
}
type PaymasterContext = { [key: string]: unknown }
type VaultId = string
type LendNetwork = 'base'
type NonNegativeDecimal = string
type LendPosition = {
  vaultId: VaultId
  network: LendNetwork
  underlyingAsset: Asset
  vaultShares: NonNegativeDecimal
  assetBalance: NonNegativeDecimal
}
type VaultDepositAmount = PositiveDecimal
type VaultDepositReceiver = BlockchainAddress
type VaultDepositRequest = {
  vaultId?: VaultId
  amount?: VaultDepositAmount
  receiver?: VaultDepositReceiver
  walletSecretId?: string
}
type VaultDepositMaxSlippageBps = number
type EoaVaultDepositRequest = VaultDepositRequest & { maxSlippageBps?: VaultDepositMaxSlippageBps }
type EoaVaultDepositResponse = { transactionHash: string }
type VaultWithdrawAmount = PositiveDecimal
type VaultWithdrawAll = boolean
type VaultWithdrawReceiver = BlockchainAddress
type VaultWithdrawMaxSlippageBps = number
type VaultWithdrawRequest = {
  vaultId: VaultId
  amount?: VaultWithdrawAmount
  withdrawAll?: VaultWithdrawAll
  receiver?: VaultWithdrawReceiver
  maxSlippageBps?: VaultWithdrawMaxSlippageBps
  walletSecretId?: string
}
type EoaVaultWithdrawRequest = VaultWithdrawRequest
type EoaVaultWithdrawResponse = { transactionHash: string }
type RevokeDelegationRequest = { walletSecretId?: string }
type EvmEip7702DelegationNetwork =
  | 'base-sepolia'
  | 'base'
  | 'arbitrum'
  | 'optimism'
  | 'polygon'
  | 'ethereum'
  | 'ethereum-sepolia'
type EvmUserOperationNetwork =
  | 'base-sepolia'
  | 'base'
  | 'arbitrum'
  | 'optimism'
  | 'zora'
  | 'polygon'
  | 'bnb'
  | 'avalanche'
  | 'ethereum'
  | 'ethereum-sepolia'
type EvmCall = { to: string; value: string; data: string; overrideGasLimit?: string }
type UserOperationReceiptRevert = { data: string; message: string }
type UserOperationReceipt = {
  revert?: UserOperationReceiptRevert
  transactionHash?: string
  blockHash?: string
  blockNumber?: number
  gasUsed?: string
}
type EvmUserOperation = {
  network: EvmUserOperationNetwork
  userOpHash: string
  calls: EvmCall[]
  status: 'pending' | 'signed' | 'broadcast' | 'complete' | 'dropped' | 'failed'
  transactionHash?: string
  receipts?: UserOperationReceipt[]
  expiresAt?: string
}
type BorrowPositionAssetAmount = {
  assetId: string
  token: BorrowProductToken
  amount: PositiveDecimal
}
type BorrowPositionDebt = BorrowPositionAssetAmount & { borrowApyBps?: number }
type BorrowPositionHealthStatus = 'no_debt' | 'healthy' | 'undercollateralized'
type MorphoBlueOnchainState = {
  type: BorrowProductProtocol
  collateral: BorrowPositionAssetAmount[]
  debt: BorrowPositionDebt[]
  healthFactor?: string
  currentLtvBps?: number
  liquidationThresholdBps?: number
  healthStatus: BorrowPositionHealthStatus
}
type BorrowPositionOnchainState = MorphoBlueOnchainState
type BorrowPosition = {
  borrowProductId: BorrowProductId
  address: string
  network: BorrowProductNetwork
  snapshot: BorrowProductSnapshot
  onchainState: BorrowPositionOnchainState
}
type CreateBorrowPositionRequest = {
  borrowProductId: BorrowProductId
  collateralAmount: PositiveDecimal
  loanAmount: PositiveDecimal
  walletSecretId: string
  useCdpPaymaster: boolean
  paymasterUrl?: Url
  paymasterContext?: PaymasterContext
}
type AdjustBorrowPositionRequest = {
  borrowProductId: BorrowProductId
  addCollateralAmount?: PositiveDecimal
  removeCollateralAmount?: PositiveDecimal
  repayLoanAmount?: PositiveDecimal
  borrowLoanAmount?: PositiveDecimal
  walletSecretId: string
  useCdpPaymaster: boolean
  paymasterUrl?: Url
  paymasterContext?: PaymasterContext
}
type CloseBorrowPositionRequest = {
  borrowProductId: BorrowProductId
  walletSecretId: string
  useCdpPaymaster: boolean
  paymasterUrl?: Url
  paymasterContext?: PaymasterContext
}
type VaultDepositUseCdpPaymaster = boolean
type VaultDepositPaymasterUrl = Url
type SmartAccountVaultDepositRequest = VaultDepositRequest & {
  useCdpPaymaster?: VaultDepositUseCdpPaymaster
  paymasterUrl?: VaultDepositPaymasterUrl
  paymasterContext?: PaymasterContext
}
type SmartAccountVaultDepositResponse = { userOpHash: string }
type VaultWithdrawUseCdpPaymaster = boolean
type VaultWithdrawPaymasterUrl = Url
type SmartAccountVaultWithdrawRequest = VaultWithdrawRequest & {
  useCdpPaymaster?: VaultWithdrawUseCdpPaymaster
  paymasterUrl?: VaultWithdrawPaymasterUrl
  paymasterContext?: PaymasterContext
}
type SmartAccountVaultWithdrawResponse = { userOpHash: string }
type X402Version = 1 | 2
type X402V2Network =
  | 'eip155:8453'
  | 'eip155:84532'
  | 'eip155:137'
  | 'eip155:42161'
  | 'eip155:143'
  | 'eip155:480'
  | 'eip155:4801'
  | 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp'
  | 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1'
type X402V2PaymentRequirements = {
  scheme: 'exact' | 'upto' | 'batch-settlement'
  network: X402V2Network
  asset: BlockchainAddress
  amount: string
  payTo: BlockchainAddress
  maxTimeoutSeconds: number
  extra?: { [key: string]: unknown }
}
type X402V1Network = 'base' | 'base-sepolia' | 'solana' | 'solana-devnet'
type Description = string
type X402V1PaymentRequirements = {
  scheme: 'exact'
  network: X402V1Network
  maxAmountRequired: string
  resource: string
  description: Description
  mimeType: string
  outputSchema?: { [key: string]: unknown }
  payTo: BlockchainAddress
  maxTimeoutSeconds: number
  asset: BlockchainAddress
  extra?: { [key: string]: unknown }
}
type X402PaymentRequirements = X402V2PaymentRequirements | X402V1PaymentRequirements
type X402ResourceInfo = { url?: string; description?: Description; mimeType?: string }
type X402PaymentRequired = {
  x402Version: X402Version
  accepts: X402PaymentRequirements[]
  resource?: X402ResourceInfo
  error?: string
  extensions?: { [key: string]: unknown }
}
type X402ExactEvmPayload = {
  signature: string
  authorization: {
    from: string
    to: string
    value: string
    validAfter: string
    validBefore: string
    nonce: string
  }
}
type X402ExactEvmPermit2Payload = {
  signature: string
  permit2Authorization: {
    from: string
    permitted: { token: string; amount: string }
    spender: string
    nonce: string
    deadline: string
    witness: { to: string; validAfter: string; extra?: string }
  }
}
type X402ExactSolanaPayload = { transaction: string }
type X402UptoEvmPermit2Payload = {
  signature: string
  permit2Authorization: {
    from: string
    permitted: { token: string; amount: string }
    spender: string
    nonce: string
    deadline: string
    witness: { to: string; facilitator: string; validAfter: string }
  }
}
type X402BatchSettlementChannelConfig = {
  payer: string
  payerAuthorizer: string
  receiver: string
  receiverAuthorizer: string
  token: string
  withdrawDelay: number
  salt: string
}
type X402BatchSettlementVoucher = {
  channelId: string
  maxClaimableAmount: string
  signature: string
}
type X402BatchSettlementDepositPayload = {
  type: 'deposit'
  channelConfig: X402BatchSettlementChannelConfig
  voucher: X402BatchSettlementVoucher
  deposit: {
    amount: string
    authorization: {
      erc3009Authorization?: {
        validAfter: string
        validBefore: string
        salt: string
        signature: string
      }
    }
  }
}
type X402BatchSettlementVoucherPayload = {
  type: 'voucher'
  channelConfig: X402BatchSettlementChannelConfig
  voucher: X402BatchSettlementVoucher
}
type X402BatchSettlementClaim = {
  voucher: { channel: X402BatchSettlementChannelConfig; maxClaimableAmount: string }
  signature: string
  totalClaimed: string
}
type X402BatchSettlementRefundPayload = {
  type: 'refund'
  channelConfig: X402BatchSettlementChannelConfig
  voucher: X402BatchSettlementVoucher
  amount?: string
  refundNonce?: string
  claims?: X402BatchSettlementClaim[]
  refundAuthorizerSignature?: string
  claimAuthorizerSignature?: string
}
type X402BatchSettlementClaimPayload = {
  type: 'claim'
  claims: X402BatchSettlementClaim[]
  claimAuthorizerSignature?: string
}
type X402BatchSettlementSettlePayload = { type: 'settle'; receiver: string; token: string }
type X402BatchSettlementEvmPayload =
  | X402BatchSettlementDepositPayload
  | X402BatchSettlementVoucherPayload
  | X402BatchSettlementRefundPayload
  | X402BatchSettlementClaimPayload
  | X402BatchSettlementSettlePayload
type X402V2PaymentPayload = {
  x402Version: X402Version
  payload:
    | X402ExactEvmPayload
    | X402ExactEvmPermit2Payload
    | X402ExactSolanaPayload
    | X402UptoEvmPermit2Payload
    | X402BatchSettlementEvmPayload
  accepted: X402V2PaymentRequirements
  resource?: X402ResourceInfo
  extensions?: { [key: string]: unknown }
}
type X402V1PaymentPayload = {
  x402Version: X402Version
  scheme: 'exact'
  network: X402V1Network
  payload: X402ExactEvmPayload | X402ExactEvmPermit2Payload | X402ExactSolanaPayload
}
type X402PaymentPayload = X402V2PaymentPayload | X402V1PaymentPayload
type EvmAccount = {
  address: string
  name?: string
  policies?: string[]
  createdAt?: string
  updatedAt?: string
}
type EvmEip7702DelegationOperation = {
  delegationOperationId: string
  status: 'UNSPECIFIED' | 'PENDING' | 'SUBMITTED' | 'COMPLETED' | 'FAILED'
  transactionHash?: string
  network: EvmEip7702DelegationNetwork
  delegateAddress?: string
}
type EvmSmartAccount = {
  address: string
  owners: string[]
  name?: string
  policies?: string[]
  createdAt?: string
  updatedAt?: string
}
type SpendPermissionNetwork =
  | 'base'
  | 'base-sepolia'
  | 'ethereum'
  | 'ethereum-sepolia'
  | 'optimism'
  | 'arbitrum'
  | 'avalanche'
  | 'polygon'
type CreateSpendPermissionRequest = {
  network: SpendPermissionNetwork
  spender: string
  token: string
  allowance: string
  period: string
  start: string
  end: string
  salt?: string
  extraData?: string
  paymasterUrl?: Url
}
type SpendPermission = {
  account: string
  spender: string
  token: string
  allowance: string
  period: string
  start: string
  end: string
  salt: string
  extraData: string
}
type SpendPermissionResponseObject = {
  permission: SpendPermission
  permissionHash: string
  revoked: boolean
  revokedAt?: string
  createdAt: string
  network: SpendPermissionNetwork
}
type RevokeSpendPermissionRequest = {
  network: SpendPermissionNetwork
  permissionHash: string
  paymasterUrl?: Url
}
type CatalogVaultId = string
type VaultStatus = 'pending' | 'active' | 'failed'
type ApyMetrics = { apyBps?: number; apyUpdatedAt?: string }
type VaultMetrics = ApyMetrics & { tvl?: NonNegativeDecimal; tvlUpdatedAt?: string }
type Vault = {
  vaultId: VaultId
  address: string
  catalogVaultId: CatalogVaultId
  performanceFeeBps: number
  feeRecipientAddress: string
  network: LendNetwork
  status: VaultStatus
  createdAt: string
  underlyingAsset: Asset
  metrics?: VaultMetrics
}
type VaultRedeemFeesRequest = { vaultId: VaultId; maxSlippageBps?: number }
type EoaVaultRedeemFeesRequest = VaultRedeemFeesRequest & { [key: string]: unknown }
type EoaVaultRedeemFeesResponse = { transactionHash: string }
type SmartAccountVaultRedeemFeesRequest = VaultRedeemFeesRequest & {
  useCdpPaymaster?: boolean
  paymasterUrl?: Url
  paymasterContext?: PaymasterContext
}
type SmartAccountVaultRedeemFeesResponse = { userOpHash: string }
type DepositToVaultBaseRequest = {
  vaultId?: VaultId
  amount?: VaultDepositAmount
  receiver?: VaultDepositReceiver
}
type DepositToVaultWithEvmAccountRequest = DepositToVaultBaseRequest & {
  maxSlippageBps?: VaultDepositMaxSlippageBps
}
type DepositToVaultWithEvmSmartAccountRequest = DepositToVaultBaseRequest & {
  useCdpPaymaster?: VaultDepositUseCdpPaymaster
  paymasterUrl?: VaultDepositPaymasterUrl
  paymasterContext?: PaymasterContext
}
type WithdrawFromVaultBaseRequest = {
  vaultId: VaultId
  amount?: VaultWithdrawAmount
  withdrawAll?: VaultWithdrawAll
  receiver?: VaultWithdrawReceiver
  maxSlippageBps?: VaultWithdrawMaxSlippageBps
}
type WithdrawFromVaultWithEvmAccountRequest = WithdrawFromVaultBaseRequest & {
  [key: string]: unknown
}
type WithdrawFromVaultWithEvmSmartAccountRequest = WithdrawFromVaultBaseRequest & {
  useCdpPaymaster?: VaultWithdrawUseCdpPaymaster
  paymasterUrl?: VaultWithdrawPaymasterUrl
  paymasterContext?: PaymasterContext
}
type EvmSwapsNetwork = 'base' | 'ethereum' | 'arbitrum' | 'optimism' | 'polygon'
type ToToken = string
type FromToken = string
type FromAmount = string
type Taker = string
type SignerAddress = string
type GasPrice = string
type TokenFee = { amount: string; token: string }
type CommonSwapResponseIssuesAllowance = { currentAllowance: string; spender: string }
type CommonSwapResponseIssuesBalance = {
  token: string
  currentBalance: string
  requiredBalance: string
}
type CommonSwapResponse = {
  blockNumber: string
  toAmount: string
  toToken: string
  fees: { gasFee: TokenFee | null; protocolFee: TokenFee | null }
  issues: {
    allowance: CommonSwapResponseIssuesAllowance | null
    balance: CommonSwapResponseIssuesBalance | null
    simulationIncomplete: boolean
  }
  liquidityAvailable: boolean
  minToAmount: string
  fromAmount: string
  fromToken: string
}
type GetSwapPriceResponse = CommonSwapResponse & { gas: string | null; gasPrice: string }
type SwapUnavailableResponse = { liquidityAvailable: boolean }
type GetSwapPriceResponseWrapper = GetSwapPriceResponse | SwapUnavailableResponse
type SwapPermit2Approval = { hash: string; eip712: EIP712Message }
type CreateSwapQuoteResponse = {
  permit2: SwapPermit2Approval | null
  transaction: { to: string; data: string; gas: string; gasPrice: string; value: string }
} & CommonSwapResponse
type CreateSwapQuoteResponseWrapper = CreateSwapQuoteResponse | SwapUnavailableResponse
type ListEvmTokenBalancesNetwork =
  | 'base'
  | 'base-sepolia'
  | 'ethereum'
  | 'arbitrum'
  | 'polygon'
  | 'optimism'
type TokenAmount = { amount: string; decimals: bigint }
type Token = {
  network: ListEvmTokenBalancesNetwork
  symbol?: string
  name?: string
  contractAddress: string
}
type TokenBalance = { amount: TokenAmount; token: Token }
type PolicyGroupType = 'project' | 'entity'
type EthValueCriterion = {
  type: 'ethValue'
  ethValue: string
  operator: '>' | '>=' | '<' | '<=' | '=='
}
type EvmAddressCriterion = { type: 'evmAddress'; addresses: string[]; operator: 'in' | 'not in' }
type KnownAbiType = 'erc20' | 'erc721' | 'erc1155'
type AbiParameter = {
  name?: string
  type: string
  internalType?: string
  components?: AbiParameter[]
}
type AbiStateMutability = 'pure' | 'view' | 'nonpayable' | 'payable'
type AbiFunction = {
  type: 'function'
  name: string
  inputs: AbiParameter[]
  outputs: AbiParameter[]
  constant?: boolean
  payable?: boolean
  stateMutability: AbiStateMutability
  gas?: number
}
type AbiInput = {
  type: 'constructor' | 'error' | 'event' | 'fallback' | 'receive'
  additionalProperties?: any
}
type Abi = (AbiFunction | AbiInput)[]
type EvmDataParameterCondition = {
  name: string
  operator: '>' | '>=' | '<' | '<=' | '=='
  value: string
}
type EvmDataParameterConditionList = { name: string; operator: 'in' | 'not in'; values: string[] }
type EvmDataCondition = {
  function: string
  params?: (EvmDataParameterCondition | EvmDataParameterConditionList)[]
}
type EvmDataCriterion = { type: 'evmData'; abi: KnownAbiType | Abi; conditions: EvmDataCondition[] }
type NetUSDChangeCriterion = {
  type: 'netUSDChange'
  changeCents: number
  operator: '>' | '>=' | '<' | '<=' | '=='
}
type SignEvmTransactionCriteria = (
  | EthValueCriterion
  | EvmAddressCriterion
  | EvmDataCriterion
  | NetUSDChangeCriterion
)[]
type SignEvmTransactionRule = {
  action: 'reject' | 'accept'
  operation: 'signEvmTransaction'
  criteria: SignEvmTransactionCriteria
}
type EvmNetworkCriterion = {
  type: 'evmNetwork'
  networks: (
    | 'base-sepolia'
    | 'base'
    | 'ethereum'
    | 'ethereum-sepolia'
    | 'avalanche'
    | 'polygon'
    | 'optimism'
    | 'arbitrum'
    | 'arbitrum-sepolia'
    | 'zora'
    | 'bnb'
    | 'world'
    | 'world-sepolia'
  )[]
  operator: 'in' | 'not in'
}
type SendEvmTransactionCriteria = (
  | EthValueCriterion
  | EvmAddressCriterion
  | EvmNetworkCriterion
  | EvmDataCriterion
  | NetUSDChangeCriterion
)[]
type SendEvmTransactionRule = {
  action: 'reject' | 'accept'
  operation: 'sendEvmTransaction'
  criteria: SendEvmTransactionCriteria
}
type EvmMessageCriterion = { type: 'evmMessage'; match: string }
type SignEvmMessageCriteria = EvmMessageCriterion[]
type SignEvmMessageRule = {
  action: 'reject' | 'accept'
  operation: 'signEvmMessage'
  criteria: SignEvmMessageCriteria
}
type EvmTypedAddressCondition = { addresses: string[]; operator: 'in' | 'not in'; path: string }
type EvmTypedNumericalCondition = {
  value: string
  operator: '>' | '>=' | '<' | '<=' | '=='
  path: string
}
type EvmTypedStringCondition = { match: string; path: string }
type SignEvmTypedDataFieldCriterion = {
  type: 'evmTypedDataField'
  types: { types: { [key: string]: { name?: string; type?: string }[] }; primaryType: string }
  conditions: (EvmTypedAddressCondition | EvmTypedNumericalCondition | EvmTypedStringCondition)[]
}
type SignEvmTypedDataVerifyingContractCriterion = {
  type: 'evmTypedDataVerifyingContract'
  addresses: string[]
  operator: 'in' | 'not in'
}
type SignEvmTypedDataCriteria = (
  | SignEvmTypedDataFieldCriterion
  | SignEvmTypedDataVerifyingContractCriterion
)[]
type SignEvmTypedDataRule = {
  action: 'reject' | 'accept'
  operation: 'signEvmTypedData'
  criteria: SignEvmTypedDataCriteria
}
type SolAddressCriterion = { type: 'solAddress'; addresses: string[]; operator: 'in' | 'not in' }
type SolValueCriterion = {
  type: 'solValue'
  solValue: string
  operator: '>' | '>=' | '<' | '<=' | '=='
}
type SplAddressCriterion = { type: 'splAddress'; addresses: string[]; operator: 'in' | 'not in' }
type SplValueCriterion = {
  type: 'splValue'
  splValue: string
  operator: '>' | '>=' | '<' | '<=' | '=='
}
type MintAddressCriterion = { type: 'mintAddress'; addresses: string[]; operator: 'in' | 'not in' }
type KnownIdlType = 'SystemProgram' | 'TokenProgram' | 'AssociatedTokenProgram'
type Idl = {
  address: string
  instructions: {
    name: string
    discriminator: number[]
    args: { name: string; type: string }[]
    accounts?: { name: string; writable?: boolean; signer?: boolean }[]
  }[]
  metadata?: { name?: string; version?: string; spec?: string }
  types?: { [key: string]: unknown }[]
}
type SolDataParameterCondition = {
  name: string
  operator: '>' | '>=' | '<' | '<=' | '=='
  value: string
}
type SolDataParameterConditionList = { name: string; operator: 'in' | 'not in'; values: string[] }
type SolDataCondition = {
  instruction: string
  params?: (SolDataParameterCondition | SolDataParameterConditionList)[]
}
type SolDataCriterion = {
  type: 'solData'
  idls: (KnownIdlType | Idl)[]
  conditions: SolDataCondition[]
}
type ProgramIdCriterion = { type: 'programId'; programIds: string[]; operator: 'in' | 'not in' }
type SignSolTransactionCriteria = (
  | SolAddressCriterion
  | SolValueCriterion
  | SplAddressCriterion
  | SplValueCriterion
  | MintAddressCriterion
  | SolDataCriterion
  | ProgramIdCriterion
)[]
type SignSolTransactionRule = {
  action: 'reject' | 'accept'
  operation: 'signSolTransaction'
  criteria: SignSolTransactionCriteria
}
type SolNetworkCriterion = {
  type: 'solNetwork'
  networks: ('solana-devnet' | 'solana')[]
  operator: 'in' | 'not in'
}
type SendSolTransactionCriteria = (
  | SolAddressCriterion
  | SolValueCriterion
  | SplAddressCriterion
  | SplValueCriterion
  | MintAddressCriterion
  | SolDataCriterion
  | ProgramIdCriterion
  | SolNetworkCriterion
)[]
type SendSolTransactionRule = {
  action: 'reject' | 'accept'
  operation: 'sendSolTransaction'
  criteria: SendSolTransactionCriteria
}
type SolMessageCriterion = { type: 'solMessage'; match: string }
type SignSolMessageCriteria = SolMessageCriterion[]
type SignSolMessageRule = {
  action: 'reject' | 'accept'
  operation: 'signSolMessage'
  criteria: SignSolMessageCriteria
}
type SignEvmHashRule = { action: 'reject' | 'accept'; operation: 'signEvmHash' }
type PrepareUserOperationCriteria = (
  | EthValueCriterion
  | EvmAddressCriterion
  | EvmNetworkCriterion
  | EvmDataCriterion
  | NetUSDChangeCriterion
)[]
type PrepareUserOperationRule = {
  action: 'reject' | 'accept'
  operation: 'prepareUserOperation'
  criteria: PrepareUserOperationCriteria
}
type SendUserOperationCriteria = (
  | EthValueCriterion
  | EvmAddressCriterion
  | EvmNetworkCriterion
  | EvmDataCriterion
  | NetUSDChangeCriterion
)[]
type SendUserOperationRule = {
  action: 'reject' | 'accept'
  operation: 'sendUserOperation'
  criteria: SendUserOperationCriteria
}
type SignEndUserEvmTransactionCriteria = (
  | EthValueCriterion
  | EvmAddressCriterion
  | EvmDataCriterion
  | NetUSDChangeCriterion
)[]
type SignEndUserEvmTransactionRule = {
  action: 'reject' | 'accept'
  operation: 'signEndUserEvmTransaction'
  criteria: SignEndUserEvmTransactionCriteria
}
type SendEndUserEvmTransactionCriteria = (
  | EthValueCriterion
  | EvmAddressCriterion
  | EvmNetworkCriterion
  | EvmDataCriterion
  | NetUSDChangeCriterion
)[]
type SendEndUserEvmTransactionRule = {
  action: 'reject' | 'accept'
  operation: 'sendEndUserEvmTransaction'
  criteria: SendEndUserEvmTransactionCriteria
}
type SignEndUserEvmMessageCriteria = EvmMessageCriterion[]
type SignEndUserEvmMessageRule = {
  action: 'reject' | 'accept'
  operation: 'signEndUserEvmMessage'
  criteria: SignEndUserEvmMessageCriteria
}
type SignEndUserEvmTypedDataCriteria = (
  | SignEvmTypedDataFieldCriterion
  | SignEvmTypedDataVerifyingContractCriterion
)[]
type SignEndUserEvmTypedDataRule = {
  action: 'reject' | 'accept'
  operation: 'signEndUserEvmTypedData'
  criteria: SignEndUserEvmTypedDataCriteria
}
type SignEndUserEvmHashRule = { action: 'reject' | 'accept'; operation: 'signEndUserEvmHash' }
type SignEndUserSolTransactionCriteria = (
  | SolAddressCriterion
  | SolValueCriterion
  | SplAddressCriterion
  | SplValueCriterion
  | MintAddressCriterion
  | SolDataCriterion
  | ProgramIdCriterion
)[]
type SignEndUserSolTransactionRule = {
  action: 'reject' | 'accept'
  operation: 'signEndUserSolTransaction'
  criteria: SignEndUserSolTransactionCriteria
}
type SendEndUserSolTransactionCriteria = (
  | SolAddressCriterion
  | SolValueCriterion
  | SplAddressCriterion
  | SplValueCriterion
  | MintAddressCriterion
  | SolDataCriterion
  | ProgramIdCriterion
  | SolNetworkCriterion
)[]
type SendEndUserSolTransactionRule = {
  action: 'reject' | 'accept'
  operation: 'sendEndUserSolTransaction'
  criteria: SendEndUserSolTransactionCriteria
}
type SignEndUserSolMessageCriteria = SolMessageCriterion[]
type SignEndUserSolMessageRule = {
  action: 'reject' | 'accept'
  operation: 'signEndUserSolMessage'
  criteria: SignEndUserSolMessageCriteria
}
type SendEndUserEvmAssetCriteria = (
  | EvmNetworkCriterion
  | EvmDataCriterion
  | NetUSDChangeCriterion
)[]
type SendEndUserEvmAssetRule = {
  action: 'reject' | 'accept'
  operation: 'sendEndUserEvmAsset'
  criteria: SendEndUserEvmAssetCriteria
}
type SendEndUserSolAssetCriteria = (
  | SplAddressCriterion
  | SplValueCriterion
  | SolDataCriterion
  | SolNetworkCriterion
)[]
type SendEndUserSolAssetRule = {
  action: 'reject' | 'accept'
  operation: 'sendEndUserSolAsset'
  criteria: SendEndUserSolAssetCriteria
}
type SendEndUserOperationCriteria = (
  | EthValueCriterion
  | EvmAddressCriterion
  | EvmNetworkCriterion
  | EvmDataCriterion
  | NetUSDChangeCriterion
)[]
type SendEndUserOperationRule = {
  action: 'reject' | 'accept'
  operation: 'sendEndUserOperation'
  criteria: SendEndUserOperationCriteria
}
type CreateEndUserEvmSwapCriteria = (
  | EvmNetworkCriterion
  | EvmDataCriterion
  | NetUSDChangeCriterion
)[]
type CreateEndUserEvmSwapRule = {
  action: 'reject' | 'accept'
  operation: 'createEndUserEvmSwap'
  criteria: CreateEndUserEvmSwapCriteria
}
type TransferAmountCriterion = {
  type: 'transferAmount'
  currency: 'usd' | 'eur'
  amount: NonNegativeDecimal
  operator: '>' | '>=' | '<' | '<=' | '=='
}
type TransferCriteria = (
  | EvmAddressCriterion
  | EvmNetworkCriterion
  | SolAddressCriterion
  | SolNetworkCriterion
  | TransferAmountCriterion
)[]
type TransferRule = {
  action: 'reject' | 'accept'
  operation: 'transfer'
  criteria: TransferCriteria
}
type Rule =
  | SignEvmTransactionRule
  | SendEvmTransactionRule
  | SignEvmMessageRule
  | SignEvmTypedDataRule
  | SignSolTransactionRule
  | SendSolTransactionRule
  | SignSolMessageRule
  | SignEvmHashRule
  | PrepareUserOperationRule
  | SendUserOperationRule
  | SignEndUserEvmTransactionRule
  | SendEndUserEvmTransactionRule
  | SignEndUserEvmMessageRule
  | SignEndUserEvmTypedDataRule
  | SignEndUserEvmHashRule
  | SignEndUserSolTransactionRule
  | SendEndUserSolTransactionRule
  | SignEndUserSolMessageRule
  | SendEndUserEvmAssetRule
  | SendEndUserSolAssetRule
  | SendEndUserOperationRule
  | CreateEndUserEvmSwapRule
  | TransferRule
type PolicyRules = Rule[]
type Policy = {
  id: string
  description?: string
  scope: 'project' | 'account'
  status?: 'active' | 'paused'
  pausedAt?: string
  resumeAt?: string
  rules: PolicyRules
  createdAt: string
  updatedAt: string
}
type SignEvmTransactionSimulationInput = {
  operation: 'signEvmTransaction'
  address: string
  transaction: string
}
type SendEvmTransactionSimulationInput = {
  operation: 'sendEvmTransaction'
  address: string
  transaction: string
  network:
    | 'base'
    | 'base-sepolia'
    | 'ethereum'
    | 'ethereum-sepolia'
    | 'avalanche'
    | 'polygon'
    | 'optimism'
    | 'arbitrum'
    | 'arbitrum-sepolia'
    | 'world'
    | 'world-sepolia'
}
type SignEvmHashSimulationInput = { operation: 'signEvmHash'; address: string; hash: string }
type SignEvmMessageSimulationInput = {
  operation: 'signEvmMessage'
  address: string
  message: string
}
type SignEvmTypedDataSimulationInput = {
  operation: 'signEvmTypedData'
  address: string
  domain: EIP712Domain
  types: EIP712Types
  primaryType: string
  message: { [key: string]: unknown }
}
type PrepareUserOperationSimulationInput = {
  operation: 'prepareUserOperation'
  address: string
  network: EvmUserOperationNetwork
  calls: EvmCall[]
  paymasterUrl?: Url
  paymasterContext?: PaymasterContext
  dataSuffix?: string
}
type SendUserOperationSimulationInput = {
  operation: 'sendUserOperation'
  address: string
  userOpHash: string
}
type SignSolTransactionSimulationInput = {
  operation: 'signSolTransaction'
  address: string
  network?: 'solana' | 'solana-devnet'
  transaction: string
}
type SendSolTransactionSimulationInput = {
  operation: 'sendSolTransaction'
  network: 'solana' | 'solana-devnet'
  transaction: string
  useCdpSponsor?: boolean
}
type SignSolMessageSimulationInput = {
  operation: 'signSolMessage'
  address: string
  message: string
  encoding?: 'utf8' | 'base64'
}
type SignEndUserEvmHashSimulationInput = {
  operation: 'signEndUserEvmHash'
  userId: string
  address: string
  hash: string
}
type SignEndUserEvmTransactionSimulationInput = {
  operation: 'signEndUserEvmTransaction'
  userId: string
  address: string
  transaction: string
}
type SendEndUserEvmTransactionSimulationInput = {
  operation: 'sendEndUserEvmTransaction'
  userId: string
  address: string
  network:
    | 'base'
    | 'base-sepolia'
    | 'ethereum'
    | 'ethereum-sepolia'
    | 'avalanche'
    | 'polygon'
    | 'optimism'
    | 'arbitrum'
    | 'arbitrum-sepolia'
    | 'world'
    | 'world-sepolia'
  transaction: string
}
type SignEndUserEvmMessageSimulationInput = {
  operation: 'signEndUserEvmMessage'
  userId: string
  address: string
  message: string
}
type SignEndUserEvmTypedDataSimulationInput = {
  operation: 'signEndUserEvmTypedData'
  userId: string
  address: string
  typedData: EIP712Message
}
type SendEndUserOperationSimulationInput = {
  operation: 'sendEndUserOperation'
  userId: string
  address: string
  network: EvmUserOperationNetwork
  calls: EvmCall[]
  useCdpPaymaster: boolean
  paymasterUrl?: Url
  paymasterContext?: PaymasterContext
  dataSuffix?: string
}
type SignEndUserSolTransactionSimulationInput = {
  operation: 'signEndUserSolTransaction'
  userId: string
  address: string
  network?: 'solana' | 'solana-devnet'
  transaction: string
}
type SendEndUserSolTransactionSimulationInput = {
  operation: 'sendEndUserSolTransaction'
  userId: string
  address: string
  network: 'solana' | 'solana-devnet'
  transaction: string
  useCdpSponsor?: boolean
}
type SignEndUserSolMessageSimulationInput = {
  operation: 'signEndUserSolMessage'
  userId: string
  address: string
  message: string
}
type SendEndUserEvmAssetSimulationInput = {
  operation: 'sendEndUserEvmAsset'
  userId: string
  address: BlockchainAddress
  asset: Asset
  to: BlockchainAddress
  amount: string
  network:
    | 'base'
    | 'base-sepolia'
    | 'ethereum'
    | 'ethereum-sepolia'
    | 'avalanche'
    | 'polygon'
    | 'optimism'
    | 'arbitrum'
    | 'arbitrum-sepolia'
    | 'world'
    | 'world-sepolia'
  useCdpPaymaster?: boolean
  paymasterUrl?: Url
  paymasterContext?: PaymasterContext
}
type SendEndUserSolAssetSimulationInput = {
  operation: 'sendEndUserSolAsset'
  userId: string
  address: BlockchainAddress
  asset: Asset
  to: BlockchainAddress
  amount: string
  network: 'solana' | 'solana-devnet'
  createRecipientAta?: boolean
  useCdpSponsor?: boolean
}
type CreateEndUserEvmSwapSimulationInput = {
  operation: 'createEndUserEvmSwap'
  userId: string
  taker: string
  network: EvmSwapsNetwork
  fromToken: string
  toToken: string
  fromAmount: string
  slippageBps?: number
  useCdpPaymaster?: boolean
  paymasterUrl?: Url
}
type SimulatePoliciesRequest =
  | SignEvmTransactionSimulationInput
  | SendEvmTransactionSimulationInput
  | SignEvmHashSimulationInput
  | SignEvmMessageSimulationInput
  | SignEvmTypedDataSimulationInput
  | PrepareUserOperationSimulationInput
  | SendUserOperationSimulationInput
  | SignSolTransactionSimulationInput
  | SendSolTransactionSimulationInput
  | SignSolMessageSimulationInput
  | SignEndUserEvmHashSimulationInput
  | SignEndUserEvmTransactionSimulationInput
  | SendEndUserEvmTransactionSimulationInput
  | SignEndUserEvmMessageSimulationInput
  | SignEndUserEvmTypedDataSimulationInput
  | SendEndUserOperationSimulationInput
  | SignEndUserSolTransactionSimulationInput
  | SendEndUserSolTransactionSimulationInput
  | SignEndUserSolMessageSimulationInput
  | SendEndUserEvmAssetSimulationInput
  | SendEndUserSolAssetSimulationInput
  | CreateEndUserEvmSwapSimulationInput
type EvaluatedPolicy = { id: string; scope: 'project' | 'account'; updatedAt: string }
type EthValueObservation = { type: 'ethValue'; ethValue: string }
type EvmAddressObservation = { type: 'evmAddress'; address?: string }
type EvmNetworkObservation = { type: 'evmNetwork'; network?: string; chainId?: number }
type ObservedArgument = { name: string; type: string; value: string; truncated: boolean }
type EvmDataObservation = {
  type: 'evmData'
  selector?: string
  function?: string
  arguments: ObservedArgument[]
}
type ObservedMessageText = string
type ObservedMessageEncoding = 'utf8' | 'hex'
type EvmMessageObservation = {
  type: 'evmMessage'
  message: ObservedMessageText
  encoding: ObservedMessageEncoding
  truncated: boolean
}
type ObservedTypedDataField = { conditionIndex: number; value?: string; truncated: boolean }
type EvmTypedDataFieldObservation = {
  type: 'evmTypedDataField'
  typesMatched: boolean
  fields: ObservedTypedDataField[]
}
type EvmTypedDataVerifyingContractObservation = {
  type: 'evmTypedDataVerifyingContract'
  address?: string
}
type NetUSDChangeObservation = { type: 'netUSDChange'; skipped: boolean; changeCents?: number }
type SolAddressObservation = { type: 'solAddress'; addresses: string[] }
type SolValueObservation = { type: 'solValue'; solValues: string[] }
type SplAddressObservation = { type: 'splAddress'; addresses: string[] }
type SplValueObservation = { type: 'splValue'; splValues: string[] }
type MintAddressObservation = { type: 'mintAddress'; addresses: string[] }
type ObservedInstruction = {
  index: number
  programId: string
  instruction?: string
  arguments: ObservedArgument[]
}
type SolDataObservation = {
  type: 'solData'
  instructions: ObservedInstruction[]
  truncated: boolean
}
type SolMessageObservation = {
  type: 'solMessage'
  message: ObservedMessageText
  encoding: ObservedMessageEncoding
  truncated: boolean
}
type ProgramIdObservation = { type: 'programId'; programIds: string[] }
type SolNetworkObservation = { type: 'solNetwork'; network?: string }
type RateLimitCountUsage = { type: 'count'; windowCount: number; pendingCount: number }
type RateLimitValueUsage = {
  type: 'value'
  windowCents: number
  pendingCents: number
  operationCents: number
}
type RateLimitUsage = RateLimitCountUsage | RateLimitValueUsage
type RateLimitingObservation = {
  type: 'rateLimiting'
  scope: 'project' | 'end_user'
  usage: RateLimitUsage
}
type PolicyCriterionObservation =
  | EthValueObservation
  | EvmAddressObservation
  | EvmNetworkObservation
  | EvmDataObservation
  | EvmMessageObservation
  | EvmTypedDataFieldObservation
  | EvmTypedDataVerifyingContractObservation
  | NetUSDChangeObservation
  | SolAddressObservation
  | SolValueObservation
  | SplAddressObservation
  | SplValueObservation
  | MintAddressObservation
  | SolDataObservation
  | SolMessageObservation
  | ProgramIdObservation
  | SolNetworkObservation
  | RateLimitingObservation
type MatchedPolicyRule = {
  policy: EvaluatedPolicy
  ruleIndex: number
  rule: Rule
  observations?: PolicyCriterionObservation[]
}
type PolicyCriterion =
  | EthValueCriterion
  | EvmAddressCriterion
  | EvmNetworkCriterion
  | EvmDataCriterion
  | EvmMessageCriterion
  | SignEvmTypedDataFieldCriterion
  | SignEvmTypedDataVerifyingContractCriterion
  | NetUSDChangeCriterion
  | SolAddressCriterion
  | SolValueCriterion
  | SplAddressCriterion
  | SplValueCriterion
  | MintAddressCriterion
  | SolDataCriterion
  | SolMessageCriterion
  | ProgramIdCriterion
  | SolNetworkCriterion
type UnmatchedPolicyRule = {
  policy: EvaluatedPolicy
  ruleIndex: number
  criterionIndex: number
  criterion: PolicyCriterion
  observed?: PolicyCriterionObservation
}
type EvaluatedUnit = { index: number; count: number; address?: string }
type PolicySimulationResult = {
  action: 'accept' | 'reject'
  reason: 'rule_accepted' | 'rule_rejected' | 'no_rule_matched' | 'no_rule_for_operation'
  matchedRule?: MatchedPolicyRule
  unmatchedRules: UnmatchedPolicyRule[]
  evaluatedPolicies: EvaluatedPolicy[]
  evaluatedUnit?: EvaluatedUnit
}
type PausePolicyRequest = { resumeAt?: string }
type SolanaAccount = {
  address: string
  name?: string
  policies?: string[]
  createdAt?: string
  updatedAt?: string
}
type ListSolanaTokenBalancesNetwork = 'solana' | 'solana-devnet'
type SolanaTokenAmount = { amount: string; decimals: bigint }
type SolanaToken = { symbol?: string; name?: string; mintAddress: string }
type SolanaTokenBalance = { amount: SolanaTokenAmount; token: SolanaToken }
type OnchainDataQuery = { sql: string; cache?: { maxAgeMs?: number } }
type OnchainDataResult = {
  result?: { [key: string]: unknown }[]
  schema?: {
    columns?: {
      name?: string
      type?:
        | 'String'
        | 'UInt8'
        | 'UInt16'
        | 'UInt32'
        | 'UInt64'
        | 'UInt128'
        | 'UInt256'
        | 'Int8'
        | 'Int16'
        | 'Int32'
        | 'Int64'
        | 'Int128'
        | 'Int256'
        | 'Float32'
        | 'Float64'
        | 'Bool'
        | 'Date'
        | 'DateTime'
        | 'DateTime64'
        | 'UUID'
    }[]
  }
  metadata?: {
    cached?: boolean
    executionTimestamp?: string
    executionTimeMs?: number
    rowCount?: number
  }
}
type OnchainDataColumnSchema = {
  name?: string
  type?: string
  nullable?: boolean
  description?: Description
  indexOrder?: number
}
type OnchainDataTableSchema = {
  database?: string
  table?: string
  columns?: OnchainDataColumnSchema[]
}
type OnchainDataSchemaResponse = { tables?: OnchainDataTableSchema[] }
type AccountTokenAddressesResponse = {
  accountAddress?: string
  tokenAddresses?: string[]
  totalCount?: number
}
type WebhookDescription = string
type EventType =
  | 'onchain.activity.detected'
  | 'wallet.activity.detected'
  | 'wallet.activity.multi'
  | 'wallet.transaction.created'
  | 'wallet.transaction.signed'
  | 'wallet.transaction.broadcast'
  | 'wallet.transaction.replaced'
  | 'wallet.transaction.pending'
  | 'wallet.transaction.confirmed'
  | 'wallet.transaction.failed'
  | 'wallet.delegation.created'
  | 'wallet.delegation.revoked'
  | 'wallet.typed_data.signed'
  | 'wallet.message.signed'
  | 'wallet.hash.signed'
  | 'payments.transfers.quoted'
  | 'payments.transfers.processing'
  | 'payments.transfers.completed'
  | 'payments.transfers.failed'
  | 'payments.transfers.expired'
  | 'payments.transfers.travel_rule_incomplete'
  | 'payments.transfers.travel_rule_completed'
  | 'payments.deposit_destinations.initiated'
  | 'payments.deposit_destinations.activated'
  | 'payments.deposit_destinations.deactivated'
  | 'onramp.transaction.created'
  | 'onramp.transaction.updated'
  | 'onramp.transaction.success'
  | 'onramp.transaction.failed'
  | 'offramp.transaction.created'
  | 'offramp.transaction.updated'
  | 'offramp.transaction.success'
  | 'offramp.transaction.failed'
  | 'acceptance.payment_session.created'
  | 'acceptance.payment_session.canceled'
  | 'acceptance.payment_session.authorization_pending'
  | 'acceptance.payment_session.authorization_succeeded'
  | 'acceptance.payment_session.authorization_failed'
  | 'acceptance.payment_session.capture_pending'
  | 'acceptance.payment_session.capture_succeeded'
  | 'acceptance.payment_session.capture_failed'
  | 'acceptance.payment_session.refund_pending'
  | 'acceptance.payment_session.refund_succeeded'
  | 'acceptance.payment_session.refund_failed'
  | 'acceptance.payment_session.void_pending'
  | 'acceptance.payment_session.void_succeeded'
  | 'acceptance.payment_session.void_failed'
  | 'acceptance.mandate.created'
  | 'acceptance.mandate.canceled'
  | 'acceptance.mandate.approval_initiated'
  | 'acceptance.mandate.approval_succeeded'
  | 'acceptance.mandate.approval_failed'
  | 'acceptance.mandate.revocation_initiated'
  | 'acceptance.mandate.revocation_succeeded'
  | 'acceptance.mandate.revocation_failed'
  | 'acceptance.disbursement.pending'
  | 'acceptance.disbursement.succeeded'
  | 'acceptance.disbursement.failed'
  | 'acceptance.top_up_link.created'
  | 'acceptance.top_up_link.funds_added'
  | 'health.status.updated'
  | 'health.maintenance.scheduled'
  | 'health.maintenance.started'
  | 'health.maintenance.completed'
  | 'health.maintenance.canceled'
  | 'customers.capability.changed'
  | 'customers.customer.deleted'
  | 'customers.requirement.changed'
type WebhookTarget = { url: Url; headers?: { [key: string]: string } }
type WebhookResponseLabels = { [key: string]: string }
type WebhookSubscriptionResponse = {
  createdAt: string
  updatedAt?: string
  description?: WebhookDescription
  eventTypes: EventType[]
  isEnabled: boolean
  metadata?: Metadata & { secret?: string }
  secret: string
  subscriptionId: string
  target: WebhookTarget
  labels?: WebhookResponseLabels
}
type WebhookSubscriptionListResponse = {
  subscriptions: WebhookSubscriptionResponse[]
} & ListResponse
type WebhookMetadata = { [key: string]: string }
type WebhookRequestLabels = { [key: string]: string }
type WebhookSubscriptionRequest = {
  description?: WebhookDescription
  eventTypes: EventType[]
  isEnabled: boolean
  target: WebhookTarget
  metadata?: WebhookMetadata
  labels?: WebhookRequestLabels
}
type WebhookSubscriptionUpdateRequest = {
  description?: WebhookDescription
  eventTypes: EventType[]
  isEnabled: boolean
  target: WebhookTarget
  metadata?: WebhookMetadata
  labels?: WebhookRequestLabels
}
type WebhookEventResponseDetail = {
  httpCode?: number
  elapsedTimeMs?: number
  body?: string
  errorName?: string
}
type WebhookEventResponse = {
  eventId: string
  eventTypeName: string
  status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'retrying'
  createdAt: string
  succeededAt?: string
  retryCount: number
  response?: WebhookEventResponseDetail
}
type WebhookEventListResponse = { events: WebhookEventResponse[] }
type WebhookMatchStatus = 'retrying' | 'abandoned' | 'succeeded' | 'failed'
type WebhookDeliveryAttempt = {
  result: 'success' | 'retryable_failure' | 'permanent_failure'
  errorMessage?: string
  attemptedAt: string
  statusCode?: number
  attemptNumber: number
  requestHeaders?: { name: string; value: string }[]
  targetUrl?: string
}
type WebhookMatchResponse = {
  eventId: string
  matchId: string
  subscriptionId: string
  eventType: string
  status: WebhookMatchStatus
  createdAt: string
  occurredAt: string
  succeededAt?: string
  attemptCount: number
  payload?: { [key: string]: unknown }
  latestAttempt?: WebhookDeliveryAttempt
  nextAttemptAt?: string
}
type WebhookMatchListResponse = { matches: WebhookMatchResponse[] } & ListResponse
type WebhookDeliveryResponse = {
  deliveryId: string
  matchId: string
  eventId: string
  subscriptionId: string
  attempt: WebhookDeliveryAttempt
}
type WebhookDeliveryListResponse = { deliveries: WebhookDeliveryResponse[] } & ListResponse
type X402VerifyInvalidReason =
  | 'insufficient_funds'
  | 'invalid_scheme'
  | 'invalid_network'
  | 'invalid_x402_version'
  | 'invalid_payment_requirements'
  | 'invalid_payload'
  | 'invalid_exact_evm_payload_authorization_value'
  | 'invalid_exact_evm_payload_authorization_value_too_low'
  | 'invalid_exact_evm_payload_authorization_valid_after'
  | 'invalid_exact_evm_payload_authorization_valid_before'
  | 'invalid_exact_evm_payload_authorization_typed_data_message'
  | 'invalid_exact_evm_payload_authorization_from_address_kyt'
  | 'invalid_exact_evm_payload_authorization_to_address_kyt'
  | 'invalid_exact_evm_payload_signature'
  | 'invalid_exact_evm_payload_signature_address'
  | 'invalid_exact_evm_permit2_payload_allowance_required'
  | 'invalid_exact_evm_permit2_payload_signature'
  | 'invalid_exact_evm_permit2_payload_deadline'
  | 'invalid_exact_evm_permit2_payload_valid_after'
  | 'invalid_exact_evm_permit2_payload_spender'
  | 'invalid_exact_evm_permit2_payload_recipient'
  | 'invalid_exact_evm_permit2_payload_amount'
  | 'invalid_exact_svm_payload_transaction'
  | 'invalid_exact_svm_payload_transaction_amount_mismatch'
  | 'invalid_exact_svm_payload_transaction_create_ata_instruction'
  | 'invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_payee'
  | 'invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_asset'
  | 'invalid_exact_svm_payload_transaction_instructions'
  | 'invalid_exact_svm_payload_transaction_instructions_length'
  | 'invalid_exact_svm_payload_transaction_instructions_compute_limit_instruction'
  | 'invalid_exact_svm_payload_transaction_instructions_compute_price_instruction'
  | 'invalid_exact_svm_payload_transaction_instructions_compute_price_instruction_too_high'
  | 'invalid_exact_svm_payload_transaction_instruction_not_spl_token_transfer_checked'
  | 'invalid_exact_svm_payload_transaction_instruction_not_token_2022_transfer_checked'
  | 'invalid_exact_svm_payload_transaction_not_a_transfer_instruction'
  | 'invalid_exact_svm_payload_transaction_cannot_derive_receiver_ata'
  | 'invalid_exact_svm_payload_transaction_receiver_ata_not_found'
  | 'invalid_exact_svm_payload_transaction_sender_ata_not_found'
  | 'invalid_exact_svm_payload_transaction_simulation_failed'
  | 'invalid_exact_svm_payload_transaction_transfer_to_incorrect_ata'
  | 'invalid_exact_svm_payload_transaction_fee_payer_included_in_instruction_accounts'
  | 'invalid_exact_svm_payload_transaction_fee_payer_transferring_funds'
  | 'invalid_batch_settlement_evm_scheme'
  | 'invalid_batch_settlement_evm_network_mismatch'
  | 'invalid_batch_settlement_evm_payload_type'
  | 'invalid_batch_settlement_evm_channel_not_found'
  | 'invalid_batch_settlement_evm_deposit_simulation_failed'
  | 'invalid_batch_settlement_evm_channel_id_mismatch'
  | 'invalid_batch_settlement_evm_channel_state_read_failed'
  | 'invalid_batch_settlement_evm_cumulative_below_claimed'
  | 'invalid_batch_settlement_evm_cumulative_exceeds_balance'
  | 'invalid_batch_settlement_evm_eip2612_amount_mismatch'
  | 'invalid_batch_settlement_evm_eip2612_asset_mismatch'
  | 'invalid_batch_settlement_evm_eip2612_deadline_expired'
  | 'invalid_batch_settlement_evm_eip2612_invalid_format'
  | 'invalid_batch_settlement_evm_eip2612_invalid_signature'
  | 'invalid_batch_settlement_evm_eip2612_owner_mismatch'
  | 'invalid_batch_settlement_evm_eip2612_spender_mismatch'
  | 'invalid_batch_settlement_evm_erc20_approval_asset_mismatch'
  | 'invalid_batch_settlement_evm_erc20_approval_from_mismatch'
  | 'invalid_batch_settlement_evm_erc20_approval_invalid_format'
  | 'invalid_batch_settlement_evm_erc20_approval_unavailable'
  | 'invalid_batch_settlement_evm_erc20_approval_wrong_spender'
  | 'invalid_batch_settlement_evm_erc3009_authorization_required'
  | 'invalid_batch_settlement_evm_insufficient_balance'
  | 'invalid_batch_settlement_evm_deposit_payload'
  | 'invalid_batch_settlement_evm_receive_authorization_signature'
  | 'invalid_batch_settlement_evm_refund_payload'
  | 'invalid_batch_settlement_evm_voucher_payload'
  | 'invalid_batch_settlement_evm_voucher_signature'
  | 'invalid_batch_settlement_evm_missing_eip712_domain'
  | 'invalid_batch_settlement_evm_payload_authorization_valid_after'
  | 'invalid_batch_settlement_evm_payload_authorization_valid_before'
  | 'invalid_batch_settlement_evm_permit2_allowance_required'
  | 'invalid_batch_settlement_evm_permit2_amount_mismatch'
  | 'invalid_batch_settlement_evm_permit2_authorization_required'
  | 'invalid_batch_settlement_evm_permit2_deadline_expired'
  | 'invalid_batch_settlement_evm_permit2_invalid_signature'
  | 'invalid_batch_settlement_evm_permit2_invalid_spender'
  | 'invalid_batch_settlement_evm_receiver_authorizer_mismatch'
  | 'invalid_batch_settlement_evm_receiver_mismatch'
  | 'invalid_batch_settlement_evm_rpc_read_failed'
  | 'invalid_batch_settlement_evm_token_mismatch'
  | 'invalid_batch_settlement_evm_withdraw_delay_mismatch'
  | 'invalid_batch_settlement_evm_withdraw_delay_out_of_range'
  | 'invalid_exact_evm_scheme'
  | 'invalid_exact_evm_network_mismatch'
  | 'invalid_exact_evm_payload'
  | 'invalid_exact_evm_payload_missing_signature'
  | 'invalid_exact_evm_failed_to_get_network_config'
  | 'invalid_exact_evm_missing_eip712_domain'
  | 'invalid_exact_evm_recipient_mismatch'
  | 'invalid_exact_evm_authorization_value'
  | 'invalid_exact_evm_required_amount'
  | 'invalid_exact_evm_payload_authorization_value_mismatch'
  | 'invalid_exact_evm_failed_to_check_nonce'
  | 'invalid_exact_evm_nonce_already_used'
  | 'invalid_exact_evm_failed_to_get_balance'
  | 'invalid_exact_evm_insufficient_balance'
  | 'invalid_exact_evm_signature_format'
  | 'invalid_exact_evm_failed_to_verify_signature'
  | 'invalid_exact_evm_signature'
  | 'invalid_exact_evm_token_name_mismatch'
  | 'invalid_exact_evm_token_version_mismatch'
  | 'invalid_exact_evm_eip3009_not_supported'
  | 'invalid_exact_evm_transaction_simulation_failed'
  | 'invalid_exact_evm_verification_failed'
  | 'invalid_exact_evm_failed_to_parse_signature'
  | 'invalid_exact_evm_failed_to_check_deployment'
  | 'invalid_exact_evm_failed_to_execute_transfer'
  | 'invalid_exact_evm_failed_to_get_receipt'
  | 'invalid_exact_evm_transaction_failed'
  | 'invalid_exact_evm_payload_undeployed_smart_wallet'
  | 'smart_wallet_deployment_failed'
  | 'unsupported_payload_type'
  | 'invalid_erc20_approval_extension_format'
  | 'erc20_approval_tx_failed'
  | 'erc20_approval_from_mismatch'
  | 'erc20_approval_asset_mismatch'
  | 'erc20_approval_spender_not_permit2'
  | 'erc20_approval_tx_parse_failed'
  | 'erc20_approval_tx_wrong_target'
  | 'erc20_approval_tx_wrong_selector'
  | 'erc20_approval_tx_wrong_spender'
  | 'erc20_approval_tx_signer_mismatch'
  | 'erc20_approval_tx_invalid_signature'
  | 'invalid_exact_evm_unsupported_scheme'
  | 'invalid_exact_evm_extra_field'
  | 'invalid_exact_evm_payload_recipient_mismatch'
  | 'invalid_exact_evm_insufficient_funds'
  | 'invalid_exact_evm_transaction_state'
  | 'invalid_permit2_spender'
  | 'invalid_permit2_recipient_mismatch'
  | 'permit2_deadline_expired'
  | 'permit2_not_yet_valid'
  | 'permit2_amount_mismatch'
  | 'permit2_token_mismatch'
  | 'invalid_permit2_signature'
  | 'permit2_allowance_required'
  | 'permit2_invalid_amount'
  | 'permit2_invalid_destination'
  | 'permit2_invalid_owner'
  | 'permit2_payment_too_early'
  | 'permit2_invalid_nonce'
  | 'permit2_2612_amount_mismatch'
  | 'permit2_simulation_failed'
  | 'permit2_insufficient_balance'
  | 'permit2_proxy_not_deployed'
  | 'erc20_approval_insufficient_eth_for_gas'
  | 'erc20_approval_broadcast_failed'
  | 'invalid_exact_solana_unsupported_scheme'
  | 'invalid_exact_solana_network_mismatch'
  | 'invalid_exact_solana_payload_missing_fee_payer'
  | 'invalid_exact_solana_fee_payer_not_managed_by_facilitator'
  | 'invalid_exact_solana_payload_transaction'
  | 'invalid_exact_solana_payload_transaction_could_not_be_decoded'
  | 'invalid_exact_solana_payload_transaction_instructions_length'
  | 'invalid_exact_solana_payload_unknown_fourth_instruction'
  | 'invalid_exact_solana_payload_unknown_fifth_instruction'
  | 'invalid_exact_solana_payload_unknown_sixth_instruction'
  | 'invalid_exact_solana_payload_transaction_instructions_compute_limit_instruction'
  | 'invalid_exact_solana_payload_transaction_instructions_compute_price_instruction'
  | 'invalid_exact_solana_payload_transaction_instructions_compute_price_instruction_too_high'
  | 'invalid_exact_solana_payload_no_transfer_instruction'
  | 'invalid_exact_solana_payload_transaction_fee_payer_transferring_funds'
  | 'invalid_exact_solana_payload_mint_mismatch'
  | 'invalid_exact_solana_payload_recipient_mismatch'
  | 'invalid_exact_solana_payload_amount_insufficient'
  | 'invalid_exact_solana_invalid_fee_payer'
  | 'invalid_exact_solana_transaction_signing_failed'
  | 'invalid_exact_solana_transaction_simulation_failed'
  | 'invalid_exact_solana_payload_memo_mismatch'
  | 'invalid_exact_solana_payload_memo_count'
  | 'invalid_exact_solana_verification_failed'
  | 'invalid_exact_solana_fee_payer_mismatch'
  | 'invalid_exact_solana_transaction_failed'
  | 'invalid_exact_solana_transaction_confirmation_failed'
  | 'duplicate_settlement'
  | 'invalid_exact_solana_extra_field'
  | 'batch_settlement_cumulative_amount_mismatch'
  | 'batch_settlement_channel_busy'
  | 'missing_batch_settlement_channel'
  | 'batch_settlement_charge_exceeds_signed_cumulative'
  | 'batch_settlement_refund_no_balance'
  | 'batch_settlement_refund_amount_invalid'
  | 'batch_settlement_refund_amount_exceeds_balance'
  | 'amount_too_low'
  | 'invalid_amount'
  | 'kyt_risk_detected'
  | 'permit2_disabled'
  | 'preflight_validation_failed'
  | 'request_blocked_by_location'
  | 'self_send_not_allowed'
  | 'invalid_bazaar_extension'
  | 'node_failure'
  | 'unknown_error'
type X402VerifyPaymentRejection = {
  isValid: boolean
  invalidReason: X402VerifyInvalidReason
  invalidMessage?: string
  payer?: BlockchainAddress
}
type X402SettleErrorReason =
  | 'insufficient_funds'
  | 'invalid_scheme'
  | 'invalid_network'
  | 'invalid_x402_version'
  | 'invalid_payment_requirements'
  | 'invalid_payload'
  | 'invalid_exact_evm_payload_authorization_value'
  | 'invalid_exact_evm_payload_authorization_value_too_low'
  | 'invalid_exact_evm_payload_authorization_valid_after'
  | 'invalid_exact_evm_payload_authorization_valid_before'
  | 'invalid_exact_evm_payload_authorization_typed_data_message'
  | 'invalid_exact_evm_payload_authorization_from_address_kyt'
  | 'invalid_exact_evm_payload_authorization_to_address_kyt'
  | 'invalid_exact_evm_payload_signature'
  | 'invalid_exact_evm_payload_signature_address'
  | 'invalid_exact_evm_permit2_payload_allowance_required'
  | 'invalid_exact_evm_permit2_payload_signature'
  | 'invalid_exact_evm_permit2_payload_deadline'
  | 'invalid_exact_evm_permit2_payload_valid_after'
  | 'invalid_exact_evm_permit2_payload_spender'
  | 'invalid_exact_evm_permit2_payload_recipient'
  | 'invalid_exact_evm_permit2_payload_amount'
  | 'invalid_exact_svm_payload_transaction'
  | 'invalid_exact_svm_payload_transaction_amount_mismatch'
  | 'invalid_exact_svm_payload_transaction_create_ata_instruction'
  | 'invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_payee'
  | 'invalid_exact_svm_payload_transaction_create_ata_instruction_incorrect_asset'
  | 'invalid_exact_svm_payload_transaction_instructions'
  | 'invalid_exact_svm_payload_transaction_instructions_length'
  | 'invalid_exact_svm_payload_transaction_instructions_compute_limit_instruction'
  | 'invalid_exact_svm_payload_transaction_instructions_compute_price_instruction'
  | 'invalid_exact_svm_payload_transaction_instructions_compute_price_instruction_too_high'
  | 'invalid_exact_svm_payload_transaction_instruction_not_spl_token_transfer_checked'
  | 'invalid_exact_svm_payload_transaction_instruction_not_token_2022_transfer_checked'
  | 'invalid_exact_svm_payload_transaction_not_a_transfer_instruction'
  | 'invalid_exact_svm_payload_transaction_cannot_derive_receiver_ata'
  | 'invalid_exact_svm_payload_transaction_receiver_ata_not_found'
  | 'invalid_exact_svm_payload_transaction_sender_ata_not_found'
  | 'invalid_exact_svm_payload_transaction_simulation_failed'
  | 'invalid_exact_svm_payload_transaction_transfer_to_incorrect_ata'
  | 'invalid_exact_svm_payload_transaction_fee_payer_included_in_instruction_accounts'
  | 'invalid_exact_svm_payload_transaction_fee_payer_transferring_funds'
  | 'settle_exact_evm_transaction_confirmation_timed_out'
  | 'settle_exact_node_failure'
  | 'settle_exact_failed_onchain'
  | 'settle_exact_svm_block_height_exceeded'
  | 'settle_exact_svm_transaction_confirmation_timed_out'
  | 'settlement_pending'
  | 'invalid_batch_settlement_evm_unknown_settle_action'
  | 'invalid_batch_settlement_evm_claim_payload'
  | 'invalid_batch_settlement_evm_settle_payload'
  | 'invalid_batch_settlement_evm_authorizer_address_mismatch'
  | 'invalid_batch_settlement_evm_claim_simulation_failed'
  | 'invalid_batch_settlement_evm_claim_transaction_failed'
  | 'invalid_batch_settlement_evm_deposit_transaction_failed'
  | 'invalid_batch_settlement_evm_refund_simulation_failed'
  | 'invalid_batch_settlement_evm_refund_transaction_failed'
  | 'invalid_batch_settlement_evm_settle_simulation_failed'
  | 'invalid_batch_settlement_evm_settle_transaction_failed'
  | 'invalid_batch_settlement_evm_transaction_reverted'
  | 'invalid_batch_settlement_evm_wait_for_receipt_failed'
  | 'invalid_batch_settlement_evm_erc20_approval_broadcast_failed'
  | 'invalid_batch_settlement_evm_channel_id_mismatch'
  | 'invalid_batch_settlement_evm_channel_state_read_failed'
  | 'invalid_batch_settlement_evm_cumulative_below_claimed'
  | 'invalid_batch_settlement_evm_cumulative_exceeds_balance'
  | 'invalid_batch_settlement_evm_eip2612_amount_mismatch'
  | 'invalid_batch_settlement_evm_eip2612_asset_mismatch'
  | 'invalid_batch_settlement_evm_eip2612_deadline_expired'
  | 'invalid_batch_settlement_evm_eip2612_invalid_format'
  | 'invalid_batch_settlement_evm_eip2612_invalid_signature'
  | 'invalid_batch_settlement_evm_eip2612_owner_mismatch'
  | 'invalid_batch_settlement_evm_eip2612_spender_mismatch'
  | 'invalid_batch_settlement_evm_erc20_approval_asset_mismatch'
  | 'invalid_batch_settlement_evm_erc20_approval_from_mismatch'
  | 'invalid_batch_settlement_evm_erc20_approval_invalid_format'
  | 'invalid_batch_settlement_evm_erc20_approval_unavailable'
  | 'invalid_batch_settlement_evm_erc20_approval_wrong_spender'
  | 'invalid_batch_settlement_evm_erc3009_authorization_required'
  | 'invalid_batch_settlement_evm_insufficient_balance'
  | 'invalid_batch_settlement_evm_deposit_payload'
  | 'invalid_batch_settlement_evm_receive_authorization_signature'
  | 'invalid_batch_settlement_evm_refund_payload'
  | 'invalid_batch_settlement_evm_voucher_payload'
  | 'invalid_batch_settlement_evm_voucher_signature'
  | 'invalid_batch_settlement_evm_missing_eip712_domain'
  | 'invalid_batch_settlement_evm_payload_authorization_valid_after'
  | 'invalid_batch_settlement_evm_payload_authorization_valid_before'
  | 'invalid_batch_settlement_evm_permit2_allowance_required'
  | 'invalid_batch_settlement_evm_permit2_amount_mismatch'
  | 'invalid_batch_settlement_evm_permit2_authorization_required'
  | 'invalid_batch_settlement_evm_permit2_deadline_expired'
  | 'invalid_batch_settlement_evm_permit2_invalid_signature'
  | 'invalid_batch_settlement_evm_permit2_invalid_spender'
  | 'invalid_batch_settlement_evm_receiver_authorizer_mismatch'
  | 'invalid_batch_settlement_evm_receiver_mismatch'
  | 'invalid_batch_settlement_evm_rpc_read_failed'
  | 'invalid_batch_settlement_evm_token_mismatch'
  | 'invalid_batch_settlement_evm_withdraw_delay_mismatch'
  | 'invalid_batch_settlement_evm_withdraw_delay_out_of_range'
  | 'invalid_batch_settlement_evm_scheme'
  | 'invalid_batch_settlement_evm_network_mismatch'
  | 'invalid_batch_settlement_evm_payload_type'
  | 'invalid_batch_settlement_evm_channel_not_found'
  | 'invalid_batch_settlement_evm_deposit_simulation_failed'
  | 'invalid_exact_evm_scheme'
  | 'invalid_exact_evm_network_mismatch'
  | 'invalid_exact_evm_payload'
  | 'invalid_exact_evm_payload_missing_signature'
  | 'invalid_exact_evm_failed_to_get_network_config'
  | 'invalid_exact_evm_missing_eip712_domain'
  | 'invalid_exact_evm_recipient_mismatch'
  | 'invalid_exact_evm_authorization_value'
  | 'invalid_exact_evm_required_amount'
  | 'invalid_exact_evm_payload_authorization_value_mismatch'
  | 'invalid_exact_evm_failed_to_check_nonce'
  | 'invalid_exact_evm_nonce_already_used'
  | 'invalid_exact_evm_failed_to_get_balance'
  | 'invalid_exact_evm_insufficient_balance'
  | 'invalid_exact_evm_signature_format'
  | 'invalid_exact_evm_failed_to_verify_signature'
  | 'invalid_exact_evm_signature'
  | 'invalid_exact_evm_token_name_mismatch'
  | 'invalid_exact_evm_token_version_mismatch'
  | 'invalid_exact_evm_eip3009_not_supported'
  | 'invalid_exact_evm_transaction_simulation_failed'
  | 'invalid_exact_evm_verification_failed'
  | 'invalid_exact_evm_failed_to_parse_signature'
  | 'invalid_exact_evm_failed_to_check_deployment'
  | 'invalid_exact_evm_failed_to_execute_transfer'
  | 'invalid_exact_evm_failed_to_get_receipt'
  | 'invalid_exact_evm_transaction_failed'
  | 'invalid_exact_evm_payload_undeployed_smart_wallet'
  | 'smart_wallet_deployment_failed'
  | 'unsupported_payload_type'
  | 'invalid_erc20_approval_extension_format'
  | 'erc20_approval_tx_failed'
  | 'erc20_approval_from_mismatch'
  | 'erc20_approval_asset_mismatch'
  | 'erc20_approval_spender_not_permit2'
  | 'erc20_approval_tx_parse_failed'
  | 'erc20_approval_tx_wrong_target'
  | 'erc20_approval_tx_wrong_selector'
  | 'erc20_approval_tx_wrong_spender'
  | 'erc20_approval_tx_signer_mismatch'
  | 'erc20_approval_tx_invalid_signature'
  | 'invalid_exact_evm_unsupported_scheme'
  | 'invalid_exact_evm_extra_field'
  | 'invalid_exact_evm_payload_recipient_mismatch'
  | 'invalid_exact_evm_insufficient_funds'
  | 'invalid_exact_evm_transaction_state'
  | 'invalid_permit2_spender'
  | 'invalid_permit2_recipient_mismatch'
  | 'permit2_deadline_expired'
  | 'permit2_not_yet_valid'
  | 'permit2_amount_mismatch'
  | 'permit2_token_mismatch'
  | 'invalid_permit2_signature'
  | 'permit2_allowance_required'
  | 'permit2_invalid_amount'
  | 'permit2_invalid_destination'
  | 'permit2_invalid_owner'
  | 'permit2_payment_too_early'
  | 'permit2_invalid_nonce'
  | 'permit2_2612_amount_mismatch'
  | 'permit2_simulation_failed'
  | 'permit2_insufficient_balance'
  | 'permit2_proxy_not_deployed'
  | 'erc20_approval_insufficient_eth_for_gas'
  | 'erc20_approval_broadcast_failed'
  | 'invalid_exact_solana_unsupported_scheme'
  | 'invalid_exact_solana_network_mismatch'
  | 'invalid_exact_solana_payload_missing_fee_payer'
  | 'invalid_exact_solana_fee_payer_not_managed_by_facilitator'
  | 'invalid_exact_solana_payload_transaction'
  | 'invalid_exact_solana_payload_transaction_could_not_be_decoded'
  | 'invalid_exact_solana_payload_transaction_instructions_length'
  | 'invalid_exact_solana_payload_unknown_fourth_instruction'
  | 'invalid_exact_solana_payload_unknown_fifth_instruction'
  | 'invalid_exact_solana_payload_unknown_sixth_instruction'
  | 'invalid_exact_solana_payload_transaction_instructions_compute_limit_instruction'
  | 'invalid_exact_solana_payload_transaction_instructions_compute_price_instruction'
  | 'invalid_exact_solana_payload_transaction_instructions_compute_price_instruction_too_high'
  | 'invalid_exact_solana_payload_no_transfer_instruction'
  | 'invalid_exact_solana_payload_transaction_fee_payer_transferring_funds'
  | 'invalid_exact_solana_payload_mint_mismatch'
  | 'invalid_exact_solana_payload_recipient_mismatch'
  | 'invalid_exact_solana_payload_amount_insufficient'
  | 'invalid_exact_solana_invalid_fee_payer'
  | 'invalid_exact_solana_transaction_signing_failed'
  | 'invalid_exact_solana_transaction_simulation_failed'
  | 'invalid_exact_solana_payload_memo_mismatch'
  | 'invalid_exact_solana_payload_memo_count'
  | 'invalid_exact_solana_verification_failed'
  | 'invalid_exact_solana_fee_payer_mismatch'
  | 'invalid_exact_solana_transaction_failed'
  | 'invalid_exact_solana_transaction_confirmation_failed'
  | 'duplicate_settlement'
  | 'invalid_exact_solana_extra_field'
  | 'batch_settlement_cumulative_amount_mismatch'
  | 'batch_settlement_channel_busy'
  | 'missing_batch_settlement_channel'
  | 'batch_settlement_charge_exceeds_signed_cumulative'
  | 'batch_settlement_refund_no_balance'
  | 'batch_settlement_refund_amount_invalid'
  | 'batch_settlement_refund_amount_exceeds_balance'
  | 'amount_too_low'
  | 'invalid_amount'
  | 'kyt_risk_detected'
  | 'permit2_disabled'
  | 'preflight_validation_failed'
  | 'request_blocked_by_location'
  | 'self_send_not_allowed'
  | 'invalid_bazaar_extension'
  | 'unknown_error'
type X402SettlePaymentRejection = {
  success: boolean
  errorReason: X402SettleErrorReason
  errorMessage?: string
  payer?: BlockchainAddress
  transaction?: string
  network?: string
}
type X402SupportedPaymentKind = {
  x402Version: X402Version
  scheme: 'exact' | 'upto' | 'batch-settlement'
  network:
    | 'base-sepolia'
    | 'base'
    | 'solana-devnet'
    | 'solana'
    | 'eip155:8453'
    | 'eip155:84532'
    | 'eip155:137'
    | 'eip155:42161'
    | 'eip155:143'
    | 'eip155:480'
    | 'eip155:4801'
    | 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp'
    | 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1'
  extra?: { [key: string]: unknown }
}
type X402ResourceQuality = {
  l30DaysTotalCalls?: number
  l30DaysUniquePayers?: number
  lastCalledAt?: string
}
type X402DiscoveryResource = {
  resource: string
  description?: string
  type: 'http' | 'mcp'
  x402Version: X402Version
  lastUpdated?: string
  accepts?: X402PaymentRequirements[]
  extensions?: { [key: string]: unknown }
  quality?: X402ResourceQuality
  serviceName?: string
  tags?: string[]
  bundleSlugs?: string[]
  iconUrl?: Url
  curated?: boolean
  skillUrl?: Url
}
type X402DiscoveryResourcesResponse = {
  x402Version: X402Version
  items: X402DiscoveryResource[]
  pagination: { limit?: number; offset?: number; total?: number }
}
type X402DiscoveryMerchantResponse = {
  x402Version: X402Version
  payTo: BlockchainAddress
  resources: X402DiscoveryResource[]
  pagination: { limit?: number; offset?: number; total?: number }
}
type X402SearchResourcesResponse = {
  resources: X402DiscoveryResource[]
  partialResults: boolean
  searchMethod?: 'text' | 'vector' | 'hybrid'
  x402Version: X402Version
}
type X402McpRequest = {
  jsonrpc: '2.0'
  id?: string | number
  method: string
  params?: { [key: string]: unknown }
}
type X402McpError = { code: number; message: string; data?: { [key: string]: unknown } }
type X402McpResponse = {
  jsonrpc: '2.0'
  id?: (string | number) | null
  result?: { [key: string]: unknown }
  error?: X402McpError
}
type X402Bundle = { slug: string; name: string; description?: string }
type X402BundlesResponse = { bundles: X402Bundle[] }
type X402BundleResponse = X402Bundle & { resources: X402DiscoveryResource[] }
type X402ValidateRequest = { resource: HttpsUrl; method?: 'GET' | 'POST' }
type X402ValidateCheck = {
  check: 'reachable' | 'returns_402' | 'has_bazaar_extension' | 'parse'
  passed: boolean
  detail: string
  expected?: string
  actual?: string
  severity: 'required' | 'advisory'
}
type X402ValidateSimulation = { outcome: 'accepted' | 'rejected'; rejectionReason?: string }
type X402ValidateIndex = {
  active: boolean
  lastCrawledAt: string | null
  quality?: X402ResourceQuality
}
type X402ValidateResponse = {
  valid: boolean
  statusCode: number | null
  x402Version: number | null
  preflight: X402ValidateCheck[]
  paymentRequirements: X402PaymentRequirements | null
  bazaarExtension: { [key: string]: unknown } | null
  simulation: X402ValidateSimulation
  index: X402ValidateIndex | null
}
type InitiateOnrampVerificationRequest = {
  channel: 'sms' | 'email'
  destination: PhoneNumber | Email
}
type OnrampVerificationId = string
type OnrampVerificationInitiation = { verificationId: OnrampVerificationId; otpExpiresAt: string }
type SubmitOnrampVerificationRequest = { otpCode: string }
type OnrampVerificationConfirmation = {
  verificationId: OnrampVerificationId
  verificationExpiresAt: string
}
type OnrampOrderPaymentMethodTypeId = 'GUEST_CHECKOUT_APPLE_PAY' | 'GUEST_CHECKOUT_GOOGLE_PAY'
type OnrampUserAuthToken = string
type OnrampOrderFee = {
  type: 'FEE_TYPE_NETWORK' | 'FEE_TYPE_EXCHANGE'
  amount: string
  currency: string
}
type OnrampOrderStatus =
  | 'ONRAMP_ORDER_STATUS_PENDING_AUTH'
  | 'ONRAMP_ORDER_STATUS_PENDING_VERIFICATION'
  | 'ONRAMP_ORDER_STATUS_PENDING_PAYMENT'
  | 'ONRAMP_ORDER_STATUS_PROCESSING'
  | 'ONRAMP_ORDER_STATUS_COMPLETED'
  | 'ONRAMP_ORDER_STATUS_FAILED'
type OnrampOrder = {
  orderId: string
  paymentTotal: string
  paymentSubtotal: string
  paymentCurrency: string
  paymentMethod: OnrampOrderPaymentMethodTypeId
  purchaseAmount: string
  purchaseCurrency: string
  fees: OnrampOrderFee[]
  exchangeRate: string
  destinationAddress: BlockchainAddress
  destinationNetwork: string
  status: OnrampOrderStatus
  txHash?: string
  createdAt: string
  updatedAt: string
  partnerUserRef?: string
  partnerId?: string
}
type OnrampPaymentLinkType =
  | 'PAYMENT_LINK_TYPE_APPLE_PAY_BUTTON'
  | 'PAYMENT_LINK_TYPE_GOOGLE_PAY_BUTTON'
  | 'PAYMENT_LINK_TYPE_EMBEDDED_ORDER'
type OnrampPaymentLink = { url: Url; paymentLinkType: OnrampPaymentLinkType }
type OnrampQuotePaymentMethodTypeId =
  | 'CARD'
  | 'ACH'
  | 'APPLE_PAY'
  | 'GOOGLE_PAY'
  | 'PAYPAL'
  | 'FIAT_WALLET'
  | 'CRYPTO_WALLET'
type Uri = string
type OnrampSessionRequest = {
  purchaseCurrency: string
  destinationNetwork: string
  destinationAddress: BlockchainAddress
  paymentAmount?: string
  purchaseAmount?: string
  paymentCurrency?: string
  paymentMethod?: OnrampQuotePaymentMethodTypeId
  country?: string
  subdivision?: string
  redirectUrl?: Uri
  clientIp?: string
  partnerUserRef?: string
}
type OnrampSession = { onrampUrl: Url }
type OnrampQuote = {
  paymentTotal: string
  paymentSubtotal: string
  paymentCurrency: string
  purchaseAmount: string
  purchaseCurrency: string
  destinationNetwork: string
  fees: OnrampOrderFee[]
  exchangeRate: string
}
type OnrampMobileChallengeToken = string
type OnrampMobileChallenge = { challenge: OnrampMobileChallengeToken; expiresAt: string }
type CreateOnrampMobileSessionRequest = unknown | unknown
type IosAttestationChallenge = { challenge: string; expiresAt: string }
type IosBundleId = string
type IosAttestationPayload = { keyId: string; attestation: string; bundleId: IosBundleId }
type IosAttestationRegistrationRequest = { challenge: string; ios: IosAttestationPayload }
type IosAttestationRegistrationResponse = {
  keyId: string
  platform: 'ios'
  appId: string
  attestedAt: string
}
type OnrampUserIdType = 'phone_number'
type OnrampLimitType = 'weekly_spending' | 'lifetime_transactions'
type OnrampUserLimit = {
  limitType: OnrampLimitType
  currency?: string
  limit: string
  remaining: string
}
type OnrampLimitUpgradeStatus = 'unrequested' | 'resubmit' | 'pending' | 'active' | 'inactive'
type OnrampLimitUpgradeIdentityFieldKey = 'ssnLast4' | 'dateOfBirth'
type OnrampLimitUpgrade = { limitType: OnrampLimitType; maxUpgrade: string }
type OnrampLimitUpgradeOption = {
  status: OnrampLimitUpgradeStatus
  fields: OnrampLimitUpgradeIdentityFieldKey[]
  limitUpgrades: OnrampLimitUpgrade[]
}
type OnrampLimitUpgradeInteractionMode = 'api' | 'embedded'
type OnrampLimitUpgradeIdentityFields = { ssnLast4?: string; dateOfBirth?: DateOfBirth }
type OnrampLimitUpgradeRequest = {
  userId: string
  userIdType: OnrampUserIdType
  interactionMode?: OnrampLimitUpgradeInteractionMode
  fields?: OnrampLimitUpgradeIdentityFields
}
type OnrampLimitUpgradeEmbeddedResponse = { upgradeUrl: Url; expiresAt: string }
type PaymentMethodBase = {
  paymentMethodId: PaymentMethodId
  active: boolean
  createdAt: string
  updatedAt: string
}
type FedwireDetails = {
  asset: string
  bankName: string
  accountLast4: string
  routingNumber: string
}
type FedwirePaymentMethod = PaymentMethodBase & { paymentRail: 'fedwire'; fedwire: FedwireDetails }
type SwiftDetails = {
  asset: string
  bankName: string
  accountLast4: string
  ibanLast4?: string
  bic: string
}
type SwiftPaymentMethod = PaymentMethodBase & { paymentRail: 'swift'; swift: SwiftDetails }
type SepaDetails = { asset: string; bankName: string; ibanLast4: string; bic: string }
type SepaPaymentMethod = PaymentMethodBase & { paymentRail: 'sepa'; sepa: SepaDetails }
type PaymentMethodsPaymentMethod = FedwirePaymentMethod | SwiftPaymentMethod | SepaPaymentMethod
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v2/accounts': {
      $get:
        | {
            input: {
              query: { pageSize?: unknown; pageToken?: string; owner?: unknown; type?: AccountType }
            }
            output: { accounts: Account[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { pageSize?: unknown; pageToken?: string; owner?: unknown; type?: AccountType }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateAccountRequest }
            output: Account
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/accounts/:accountId': {
      $get:
        | {
            input: { param: { accountId: AccountId } }
            output: Account
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { accountId: AccountId } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { accountId: AccountId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v2/accounts/:accountId/policy': {
      $get:
        | {
            input: { param: { accountId: AccountId } }
            output: AppliedAccountPolicy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { accountId: AccountId } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { accountId: AccountId } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { accountId: AccountId } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { accountId: AccountId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { accountId: AccountId } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { accountId: AccountId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { accountId: AccountId } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { accountId: AccountId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $put:
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateAccountPolicyRequest }
            output: AccountPolicy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateAccountPolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateAccountPolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateAccountPolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateAccountPolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateAccountPolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateAccountPolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateAccountPolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateAccountPolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateAccountPolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateAccountPolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $delete:
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { accountId: AccountId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/accounts/:accountId/balances': {
      $get:
        | {
            input: { param: { accountId: AccountId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Balances & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { accountId: AccountId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { accountId: AccountId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { accountId: AccountId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { accountId: AccountId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { accountId: AccountId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { accountId: AccountId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/accounts/:accountId/balances/:asset': {
      $get:
        | {
            input: { param: { accountId: AccountId; asset: Asset } }
            output: Balance
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { accountId: AccountId; asset: Asset } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { accountId: AccountId; asset: Asset } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { accountId: AccountId; asset: Asset } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { accountId: AccountId; asset: Asset } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { accountId: AccountId; asset: Asset } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/customers': {
      $post:
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateCustomerRequest }
            output: Customer
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $get:
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: { customers: Customer[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/customers/requirements': {
      $get:
        | {
            input: {
              query: {
                customerType: CustomerType
                capabilities: unknown
                countryCode?: CountryCode
                citizenship?: CountryCode
              }
            }
            output: RequirementsMap
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                customerType: CustomerType
                capabilities: unknown
                countryCode?: CountryCode
                citizenship?: CountryCode
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                customerType: CustomerType
                capabilities: unknown
                countryCode?: CountryCode
                citizenship?: CountryCode
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                customerType: CustomerType
                capabilities: unknown
                countryCode?: CountryCode
                citizenship?: CountryCode
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                customerType: CustomerType
                capabilities: unknown
                countryCode?: CountryCode
                citizenship?: CountryCode
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              query: {
                customerType: CustomerType
                capabilities: unknown
                countryCode?: CountryCode
                citizenship?: CountryCode
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/customers/:customerId': {
      $get:
        | {
            input: { param: { customerId: CustomerId } }
            output: Customer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { customerId: CustomerId } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { customerId: CustomerId } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { customerId: CustomerId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { customerId: CustomerId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { customerId: CustomerId } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { customerId: CustomerId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $delete:
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $put:
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateCustomerRequest }
            output: Customer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { customerId: CustomerId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: UpdateCustomerRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/deposit-destinations': {
      $get:
        | {
            input: {
              query: {
                accountId?: AccountId
                address?: string
                type?: DepositDestinationType
                network?: string
                status?: DepositDestinationStatus
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: { depositDestinations: DepositDestination[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                accountId?: AccountId
                address?: string
                type?: DepositDestinationType
                network?: string
                status?: DepositDestinationStatus
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                accountId?: AccountId
                address?: string
                type?: DepositDestinationType
                network?: string
                status?: DepositDestinationStatus
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                accountId?: AccountId
                address?: string
                type?: DepositDestinationType
                network?: string
                status?: DepositDestinationStatus
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDepositDestinationRequest
            }
            output: DepositDestination
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDepositDestinationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDepositDestinationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDepositDestinationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDepositDestinationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDepositDestinationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDepositDestinationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDepositDestinationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDepositDestinationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/deposit-destinations/:depositDestinationId': {
      $get:
        | {
            input: { param: { depositDestinationId: DepositDestinationId } }
            output: DepositDestination
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { depositDestinationId: DepositDestinationId } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { depositDestinationId: DepositDestinationId } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { depositDestinationId: DepositDestinationId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { depositDestinationId: DepositDestinationId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/transfers': {
      $post:
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: TransferRequest }
            output: Transfer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: TransferRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: TransferRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: TransferRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              query: {
                status?: TransferStatus
                accountId?: AccountId
                sourceAccountId?: AccountId
                targetAccountId?: AccountId
                createdAfter?: string
                createdBefore?: string
                updatedAfter?: string
                updatedBefore?: string
                sourceAsset?: string
                targetAsset?: string
                sourceAddress?: BlockchainAddress
                targetAddress?: BlockchainAddress
                targetEmail?: Email
                transferId?: string
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: { transfers: Transfer[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                status?: TransferStatus
                accountId?: AccountId
                sourceAccountId?: AccountId
                targetAccountId?: AccountId
                createdAfter?: string
                createdBefore?: string
                updatedAfter?: string
                updatedBefore?: string
                sourceAsset?: string
                targetAsset?: string
                sourceAddress?: BlockchainAddress
                targetAddress?: BlockchainAddress
                targetEmail?: Email
                transferId?: string
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/transfers/:transferId': {
      $get:
        | {
            input: { param: { transferId: string } }
            output: Transfer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { transferId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { transferId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v2/transfers/:transferId/execute': {
      $post:
        | {
            input: { param: { transferId: string } } & { header: { 'X-Idempotency-Key'?: string } }
            output: Transfer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { transferId: string } } & { header: { 'X-Idempotency-Key'?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { transferId: string } } & { header: { 'X-Idempotency-Key'?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { transferId: string } } & { header: { 'X-Idempotency-Key'?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { transferId: string } } & { header: { 'X-Idempotency-Key'?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { transferId: string } } & { header: { 'X-Idempotency-Key'?: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { transferId: string } } & { header: { 'X-Idempotency-Key'?: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { transferId: string } } & { header: { 'X-Idempotency-Key'?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { transferId: string } } & { header: { 'X-Idempotency-Key'?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { transferId: string } } & { header: { 'X-Idempotency-Key'?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/transfers/:transferId/travel-rule': {
      $post:
        | {
            input: { param: { transferId: string } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: DepositTravelRuleRequest }
            output: DepositTravelRuleResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { transferId: string } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: DepositTravelRuleRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { transferId: string } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: DepositTravelRuleRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { transferId: string } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: DepositTravelRuleRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v2/payment-sessions': {
      $post:
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreatePaymentSessionRequest
            }
            output: PaymentSession
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreatePaymentSessionRequest
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreatePaymentSessionRequest
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreatePaymentSessionRequest
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreatePaymentSessionRequest
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreatePaymentSessionRequest
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $get:
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: { paymentSessions: PaymentSession[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId': {
      $get:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } }
            output: PaymentSession
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/cancel': {
      $post:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelPaymentSessionRequest }
            output: PaymentSession
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelPaymentSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelPaymentSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelPaymentSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelPaymentSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelPaymentSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelPaymentSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet/options': {
      $get:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: WalletAuthorizationOptionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet': {
      $post:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletAuthorizationRequest }
            output: Authorization
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/authorizations/x402': {
      $post:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: {
                'PAYMENT-SIGNATURE'?: string
                'X-External-Reference-Id'?: ExternalReferenceId
                'X-Customer-Display-Reference-Code'?: CustomerReferenceCode
                'X-Idempotency-Key'?: string
              }
            }
            output: Authorization
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: {
                'PAYMENT-SIGNATURE'?: string
                'X-External-Reference-Id'?: ExternalReferenceId
                'X-Customer-Display-Reference-Code'?: CustomerReferenceCode
                'X-Idempotency-Key'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: {
                'PAYMENT-SIGNATURE'?: string
                'X-External-Reference-Id'?: ExternalReferenceId
                'X-Customer-Display-Reference-Code'?: CustomerReferenceCode
                'X-Idempotency-Key'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: {
                'PAYMENT-SIGNATURE'?: string
                'X-External-Reference-Id'?: ExternalReferenceId
                'X-Customer-Display-Reference-Code'?: CustomerReferenceCode
                'X-Idempotency-Key'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: {
                'PAYMENT-SIGNATURE'?: string
                'X-External-Reference-Id'?: ExternalReferenceId
                'X-Customer-Display-Reference-Code'?: CustomerReferenceCode
                'X-Idempotency-Key'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: {
                'PAYMENT-SIGNATURE'?: string
                'X-External-Reference-Id'?: ExternalReferenceId
                'X-Customer-Display-Reference-Code'?: CustomerReferenceCode
                'X-Idempotency-Key'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: {
                'PAYMENT-SIGNATURE'?: string
                'X-External-Reference-Id'?: ExternalReferenceId
                'X-Customer-Display-Reference-Code'?: CustomerReferenceCode
                'X-Idempotency-Key'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: {
                'PAYMENT-SIGNATURE'?: string
                'X-External-Reference-Id'?: ExternalReferenceId
                'X-Customer-Display-Reference-Code'?: CustomerReferenceCode
                'X-Idempotency-Key'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/authorizations/coinbase': {
      $post:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'cb-authz-id': string; 'X-Idempotency-Key'?: string }
            } & { json: CoinbaseAuthorizationRequest }
            output: Authorization
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'cb-authz-id': string; 'X-Idempotency-Key'?: string }
            } & { json: CoinbaseAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'cb-authz-id': string; 'X-Idempotency-Key'?: string }
            } & { json: CoinbaseAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'cb-authz-id': string; 'X-Idempotency-Key'?: string }
            } & { json: CoinbaseAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'cb-authz-id': string; 'X-Idempotency-Key'?: string }
            } & { json: CoinbaseAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'cb-authz-id': string; 'X-Idempotency-Key'?: string }
            } & { json: CoinbaseAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'cb-authz-id': string; 'X-Idempotency-Key'?: string }
            } & { json: CoinbaseAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'cb-authz-id': string; 'X-Idempotency-Key'?: string }
            } & { json: CoinbaseAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/authorizations/mandate': {
      $post:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: MandateAuthorizationRequest }
            output: Authorization
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: MandateAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: MandateAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: MandateAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: MandateAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: MandateAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: MandateAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: MandateAuthorizationRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/authorizations': {
      $get:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: { authorizations: Authorization[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/authorizations/:authorizationId': {
      $get:
        | {
            input: {
              param: { paymentSessionId: PaymentSessionId; authorizationId: AuthorizationId }
            }
            output: Authorization
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { paymentSessionId: PaymentSessionId; authorizationId: AuthorizationId }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { paymentSessionId: PaymentSessionId; authorizationId: AuthorizationId }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              param: { paymentSessionId: PaymentSessionId; authorizationId: AuthorizationId }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              param: { paymentSessionId: PaymentSessionId; authorizationId: AuthorizationId }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/captures': {
      $post:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateCaptureRequest }
            output: Capture
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateCaptureRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateCaptureRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateCaptureRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateCaptureRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateCaptureRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateCaptureRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $get:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: { captures: Capture[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/captures/:captureId': {
      $get:
        | {
            input: { param: { paymentSessionId: PaymentSessionId; captureId: CaptureId } }
            output: Capture
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; captureId: CaptureId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; captureId: CaptureId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; captureId: CaptureId } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; captureId: CaptureId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/voids': {
      $post:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateVoidRequest }
            output: Void
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateVoidRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateVoidRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateVoidRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateVoidRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateVoidRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateVoidRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $get:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: { voids: Void[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/voids/:voidId': {
      $get:
        | {
            input: { param: { paymentSessionId: PaymentSessionId; voidId: VoidId } }
            output: Void
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; voidId: VoidId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; voidId: VoidId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; voidId: VoidId } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; voidId: VoidId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/refunds': {
      $post:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateRefundRequest }
            output: Refund
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateRefundRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateRefundRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateRefundRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateRefundRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateRefundRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CreateRefundRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $get:
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: { refunds: Refund[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/payment-sessions/:paymentSessionId/refunds/:refundId': {
      $get:
        | {
            input: { param: { paymentSessionId: PaymentSessionId; refundId: RefundId } }
            output: Refund
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; refundId: RefundId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; refundId: RefundId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; refundId: RefundId } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { paymentSessionId: PaymentSessionId; refundId: RefundId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/mandates': {
      $post:
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateMandateRequest }
            output: Mandate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateMandateRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateMandateRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateMandateRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateMandateRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateMandateRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $get:
        | {
            input: {
              query: {
                address?: BlockchainAddress
                network?: PaymentSourceNetwork
                status?: MandateStatus
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: { mandates: Mandate[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                address?: BlockchainAddress
                network?: PaymentSourceNetwork
                status?: MandateStatus
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                address?: BlockchainAddress
                network?: PaymentSourceNetwork
                status?: MandateStatus
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                address?: BlockchainAddress
                network?: PaymentSourceNetwork
                status?: MandateStatus
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              query: {
                address?: BlockchainAddress
                network?: PaymentSourceNetwork
                status?: MandateStatus
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/mandates/:mandateId': {
      $get:
        | {
            input: { param: { mandateId: MandateId } }
            output: Mandate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateId: MandateId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: MandateId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { mandateId: MandateId } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { mandateId: MandateId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/mandates/:mandateId/cancel': {
      $post:
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelMandateRequest }
            output: Mandate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelMandateRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelMandateRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelMandateRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelMandateRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: CancelMandateRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/mandates/:mandateId/revocations': {
      $get:
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: { revocations: Revocation[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/mandates/:mandateId/revocations/:revocationId': {
      $get:
        | {
            input: { param: { mandateId: MandateId; revocationId: RevocationId } }
            output: Revocation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateId: MandateId; revocationId: RevocationId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: MandateId; revocationId: RevocationId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { mandateId: MandateId; revocationId: RevocationId } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { mandateId: MandateId; revocationId: RevocationId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/mandates/:mandateId/revocations/wallet': {
      $post:
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletRevocationRequest }
            output: Revocation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletRevocationRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletRevocationRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletRevocationRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletRevocationRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletRevocationRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletRevocationRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/mandates/:mandateId/revocations/wallet/options': {
      $get:
        | {
            input: { param: { mandateId: MandateId } }
            output: WalletMandateRevocationOptionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateId: MandateId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: MandateId } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { mandateId: MandateId } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { mandateId: MandateId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { mandateId: MandateId } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { mandateId: MandateId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/mandates/:mandateId/approvals': {
      $get:
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: { approvals: Approval[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/mandates/:mandateId/approvals/:approvalId': {
      $get:
        | {
            input: { param: { mandateId: MandateId; approvalId: ApprovalId } }
            output: Approval
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateId: MandateId; approvalId: ApprovalId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: MandateId; approvalId: ApprovalId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { mandateId: MandateId; approvalId: ApprovalId } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { mandateId: MandateId; approvalId: ApprovalId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/mandates/:mandateId/approvals/wallet': {
      $post:
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletApprovalRequest }
            output: Approval
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletApprovalRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletApprovalRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletApprovalRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletApprovalRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletApprovalRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletApprovalRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: WalletApprovalRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/mandates/:mandateId/approvals/wallet/options': {
      $get:
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: WalletMandateApprovalOptionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { mandateId: MandateId } } & {
              query: { addresses: unknown; network?: PaymentSourceNetwork; asset?: Asset }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/acceptance/top-up-links': {
      $post:
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateTopUpLinkRequest }
            output: TopUpLink
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateTopUpLinkRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateTopUpLinkRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateTopUpLinkRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateTopUpLinkRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateTopUpLinkRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateTopUpLinkRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateTopUpLinkRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & { json: CreateTopUpLinkRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/disbursements': {
      $post:
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDisbursementRequest
            }
            output: Disbursement
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDisbursementRequest
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDisbursementRequest
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDisbursementRequest
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDisbursementRequest
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: CreateDisbursementRequest
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $get:
        | {
            input: {
              query: {
                pageSize?: unknown
                pageToken?: string
                status?: PaymentActionStatus
                sourceAccountId?: string
                externalReferenceId?: string
              }
            }
            output: { disbursements: Disbursement[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                pageSize?: unknown
                pageToken?: string
                status?: PaymentActionStatus
                sourceAccountId?: string
                externalReferenceId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                pageSize?: unknown
                pageToken?: string
                status?: PaymentActionStatus
                sourceAccountId?: string
                externalReferenceId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                pageSize?: unknown
                pageToken?: string
                status?: PaymentActionStatus
                sourceAccountId?: string
                externalReferenceId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              query: {
                pageSize?: unknown
                pageToken?: string
                status?: PaymentActionStatus
                sourceAccountId?: string
                externalReferenceId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/disbursements/:disbursementId': {
      $get:
        | {
            input: { param: { disbursementId: DisbursementId } }
            output: Disbursement
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { disbursementId: DisbursementId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { disbursementId: DisbursementId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { disbursementId: DisbursementId } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { disbursementId: DisbursementId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/end-users': {
      $post:
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId?: string
                authenticationMethods: AuthenticationMethods
                evmAccount?: { createSmartAccount?: boolean; enableSpendPermissions?: boolean }
                solanaAccount?: { createSmartAccount?: boolean }
              }
            }
            output: EndUser
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId?: string
                authenticationMethods: AuthenticationMethods
                evmAccount?: { createSmartAccount?: boolean; enableSpendPermissions?: boolean }
                solanaAccount?: { createSmartAccount?: boolean }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId?: string
                authenticationMethods: AuthenticationMethods
                evmAccount?: { createSmartAccount?: boolean; enableSpendPermissions?: boolean }
                solanaAccount?: { createSmartAccount?: boolean }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId?: string
                authenticationMethods: AuthenticationMethods
                evmAccount?: { createSmartAccount?: boolean; enableSpendPermissions?: boolean }
                solanaAccount?: { createSmartAccount?: boolean }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId?: string
                authenticationMethods: AuthenticationMethods
                evmAccount?: { createSmartAccount?: boolean; enableSpendPermissions?: boolean }
                solanaAccount?: { createSmartAccount?: boolean }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId?: string
                authenticationMethods: AuthenticationMethods
                evmAccount?: { createSmartAccount?: boolean; enableSpendPermissions?: boolean }
                solanaAccount?: { createSmartAccount?: boolean }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { query: { pageSize?: unknown; pageToken?: string; sort?: unknown } }
            output: { endUsers: EndUser[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string; sort?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string; sort?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string; sort?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string; sort?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string; sort?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/end-users/auth/validate-token': {
      $post:
        | {
            input: { json: { accessToken: string } }
            output: EndUser
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { accessToken: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { accessToken: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { accessToken: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: { accessToken: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/end-users/:userId': {
      $get:
        | {
            input: { param: { userId: string } }
            output: EndUser
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/v2/end-users/lookup': {
      $get:
        | {
            input: {
              query: {
                email?: Email
                oauthProvider?: OAuth2ProviderType
                oauthSubject?: string
                phoneNumber?: PhoneNumber
                siweAddress?: BlockchainAddress
              }
            }
            output: { endUsers: EndUser[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                email?: Email
                oauthProvider?: OAuth2ProviderType
                oauthSubject?: string
                phoneNumber?: PhoneNumber
                siweAddress?: BlockchainAddress
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                email?: Email
                oauthProvider?: OAuth2ProviderType
                oauthSubject?: string
                phoneNumber?: PhoneNumber
                siweAddress?: BlockchainAddress
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                email?: Email
                oauthProvider?: OAuth2ProviderType
                oauthSubject?: string
                phoneNumber?: PhoneNumber
                siweAddress?: BlockchainAddress
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/end-users/:userId/evm': {
      $post:
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: { evmAccount: EndUserEvmAccount }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/end-users/:userId/evm-smart-account': {
      $post:
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { enableSpendPermissions?: boolean } }
            output: { evmSmartAccount: EndUserEvmSmartAccount }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/end-users/:userId/solana': {
      $post:
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: { solanaAccount: EndUserSolanaAccount }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/end-users/import': {
      $post:
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId: string
                authenticationMethods: AuthenticationMethods
                encryptedPrivateKey: string
                keyType: 'evm' | 'solana'
              }
            }
            output: EndUser
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId: string
                authenticationMethods: AuthenticationMethods
                encryptedPrivateKey: string
                keyType: 'evm' | 'solana'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId: string
                authenticationMethods: AuthenticationMethods
                encryptedPrivateKey: string
                keyType: 'evm' | 'solana'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId: string
                authenticationMethods: AuthenticationMethods
                encryptedPrivateKey: string
                keyType: 'evm' | 'solana'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId: string
                authenticationMethods: AuthenticationMethods
                encryptedPrivateKey: string
                keyType: 'evm' | 'solana'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId: string
                authenticationMethods: AuthenticationMethods
                encryptedPrivateKey: string
                keyType: 'evm' | 'solana'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId: string
                authenticationMethods: AuthenticationMethods
                encryptedPrivateKey: string
                keyType: 'evm' | 'solana'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId: string
                authenticationMethods: AuthenticationMethods
                encryptedPrivateKey: string
                keyType: 'evm' | 'solana'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                userId: string
                authenticationMethods: AuthenticationMethods
                encryptedPrivateKey: string
                keyType: 'evm' | 'solana'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/evm/borrow-products': {
      $get:
        | {
            input: {
              query: {
                projectID?: string
                network?: BorrowProductNetwork
                protocol?: BorrowProductProtocol
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: { borrowProducts: BorrowProduct[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                projectID?: string
                network?: BorrowProductNetwork
                protocol?: BorrowProductProtocol
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                projectID?: string
                network?: BorrowProductNetwork
                protocol?: BorrowProductProtocol
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                projectID?: string
                network?: BorrowProductNetwork
                protocol?: BorrowProductProtocol
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                projectID?: string
                network?: BorrowProductNetwork
                protocol?: BorrowProductProtocol
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              query: {
                projectID?: string
                network?: BorrowProductNetwork
                protocol?: BorrowProductProtocol
                pageSize?: unknown
                pageToken?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/evm/borrow-products/:borrowProductId': {
      $get:
        | {
            input: { param: { borrowProductId: BorrowProductId } } & {
              query: { projectID?: string }
            }
            output: BorrowProduct
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { borrowProductId: BorrowProductId } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { borrowProductId: BorrowProductId } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { borrowProductId: BorrowProductId } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { borrowProductId: BorrowProductId } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { borrowProductId: BorrowProductId } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { borrowProductId: BorrowProductId } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/transaction': {
      $post:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; transaction: string; walletSecretId?: string } }
            output: { signedTransaction: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; transaction: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; transaction: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; transaction: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; transaction: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; transaction: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; transaction: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; transaction: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; transaction: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; transaction: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; transaction: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/send/transaction': {
      $post:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                walletSecretId?: string
                transaction: string
              }
            }
            output: { transactionHash: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                walletSecretId?: string
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                walletSecretId?: string
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                walletSecretId?: string
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                walletSecretId?: string
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                walletSecretId?: string
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                walletSecretId?: string
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                walletSecretId?: string
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                walletSecretId?: string
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                walletSecretId?: string
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                walletSecretId?: string
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/send/:asset': {
      $post:
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                useCdpPaymaster?: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
              }
            }
            output: { transactionHash?: string | null; userOpHash?: string | null }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                useCdpPaymaster?: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                useCdpPaymaster?: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                useCdpPaymaster?: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                useCdpPaymaster?: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                useCdpPaymaster?: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                useCdpPaymaster?: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                useCdpPaymaster?: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                useCdpPaymaster?: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                useCdpPaymaster?: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/positions': {
      $get:
        | {
            input: { param: { userId: string; address: string } } & {
              query: {
                vaultIds?: unknown
                pageSize?: unknown
                pageToken?: string
                projectID?: string
              }
            }
            output: { lendPositions: LendPosition[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: {
                vaultIds?: unknown
                pageSize?: unknown
                pageToken?: string
                projectID?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: {
                vaultIds?: unknown
                pageSize?: unknown
                pageToken?: string
                projectID?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: {
                vaultIds?: unknown
                pageSize?: unknown
                pageToken?: string
                projectID?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: {
                vaultIds?: unknown
                pageSize?: unknown
                pageToken?: string
                projectID?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: {
                vaultIds?: unknown
                pageSize?: unknown
                pageToken?: string
                projectID?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: {
                vaultIds?: unknown
                pageSize?: unknown
                pageToken?: string
                projectID?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: {
                vaultIds?: unknown
                pageSize?: unknown
                pageToken?: string
                projectID?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: {
                vaultIds?: unknown
                pageSize?: unknown
                pageToken?: string
                projectID?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/deposit': {
      $post:
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultDepositRequest }
            output: EoaVaultDepositResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/withdraw': {
      $post:
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultWithdrawRequest }
            output: EoaVaultWithdrawResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: EoaVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/message': {
      $post:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: { signature: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/typed-data': {
      $post:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; typedData: EIP712Message; walletSecretId?: string } }
            output: { signature: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; typedData: EIP712Message; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; typedData: EIP712Message; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; typedData: EIP712Message; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; typedData: EIP712Message; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; typedData: EIP712Message; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; typedData: EIP712Message; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; typedData: EIP712Message; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; typedData: EIP712Message; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; typedData: EIP712Message; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/delegation': {
      $get:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } }
            output: { expiresAt: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $delete:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/delegation/revoke': {
      $post:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation': {
      $post:
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { expiresAt: string; walletSecretId: string }
            }
            output: { expiresAt: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { expiresAt: string; walletSecretId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { expiresAt: string; walletSecretId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { expiresAt: string; walletSecretId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { expiresAt: string; walletSecretId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { expiresAt: string; walletSecretId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { expiresAt: string; walletSecretId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { expiresAt: string; walletSecretId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { expiresAt: string; walletSecretId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { expiresAt: string; walletSecretId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { expiresAt: string; walletSecretId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $get:
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            }
            output: { expiresAt: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $delete:
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation/revoke': {
      $post:
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: BlockchainAddress } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
                'X-Idempotency-Key'?: string
              }
            } & { json: RevokeDelegationRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/eip7702/delegation': {
      $post:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: { delegationOperationId: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: EvmEip7702DelegationNetwork
                enableSpendPermissions?: boolean
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/user-operations/:userOpHash': {
      $get:
        | {
            input: { param: { userId: string; address: string; userOpHash: string } } & {
              query: { projectID?: string }
            }
            output: EvmUserOperation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: string; userOpHash: string } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: string; userOpHash: string } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: string; userOpHash: string } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: string; userOpHash: string } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: string; userOpHash: string } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: string; userOpHash: string } } & {
              query: { projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/send': {
      $post:
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Idempotency-Key'?: string
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                useCdpPaymaster: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
                dataSuffix?: string
              }
            }
            output: EvmUserOperation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Idempotency-Key'?: string
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                useCdpPaymaster: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Idempotency-Key'?: string
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                useCdpPaymaster: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Idempotency-Key'?: string
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                useCdpPaymaster: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Idempotency-Key'?: string
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                useCdpPaymaster: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Idempotency-Key'?: string
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                useCdpPaymaster: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Idempotency-Key'?: string
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                useCdpPaymaster: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Idempotency-Key'?: string
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                useCdpPaymaster: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Idempotency-Key'?: string
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                useCdpPaymaster: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Idempotency-Key'?: string
                'X-Wallet-Auth'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                useCdpPaymaster: boolean
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                walletSecretId?: string
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions': {
      $get:
        | {
            input: { param: { userId: string; address: string } } & {
              query: { pageSize?: unknown; pageToken?: string; projectID?: string }
            }
            output: { borrowPositions: BorrowPosition[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { pageSize?: unknown; pageToken?: string; projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { pageSize?: unknown; pageToken?: string; projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { pageSize?: unknown; pageToken?: string; projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { pageSize?: unknown; pageToken?: string; projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { pageSize?: unknown; pageToken?: string; projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { pageSize?: unknown; pageToken?: string; projectID?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $post:
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CreateBorrowPositionRequest }
            output: EvmUserOperation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CreateBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CreateBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CreateBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CreateBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CreateBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CreateBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CreateBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CreateBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CreateBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/adjust': {
      $post:
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: AdjustBorrowPositionRequest }
            output: EvmUserOperation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: AdjustBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: AdjustBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: AdjustBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: AdjustBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: AdjustBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: AdjustBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: AdjustBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: AdjustBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/close': {
      $post:
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CloseBorrowPositionRequest }
            output: EvmUserOperation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CloseBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CloseBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CloseBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CloseBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CloseBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CloseBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CloseBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: string } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: CloseBorrowPositionRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/deposit': {
      $post:
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultDepositRequest }
            output: SmartAccountVaultDepositResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultDepositRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/withdraw': {
      $post:
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultWithdrawRequest }
            output: SmartAccountVaultWithdrawResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: unknown } } & {
              query: { projectID?: string }
            } & { header: { 'X-Wallet-Auth': string } } & { json: SmartAccountVaultWithdrawRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/message': {
      $post:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: { signature: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & { json: { address: string; message: string; walletSecretId?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/transaction': {
      $post:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network?: 'solana' | 'solana-devnet'
                transaction: string
                walletSecretId?: string
              }
            }
            output: { signedTransaction: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network?: 'solana' | 'solana-devnet'
                transaction: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network?: 'solana' | 'solana-devnet'
                transaction: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network?: 'solana' | 'solana-devnet'
                transaction: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network?: 'solana' | 'solana-devnet'
                transaction: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network?: 'solana' | 'solana-devnet'
                transaction: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network?: 'solana' | 'solana-devnet'
                transaction: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network?: 'solana' | 'solana-devnet'
                transaction: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network?: 'solana' | 'solana-devnet'
                transaction: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network?: 'solana' | 'solana-devnet'
                transaction: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network?: 'solana' | 'solana-devnet'
                transaction: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/x402-payment': {
      $post:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                paymentRequired: X402PaymentRequired
                acceptsIndex: number
                address: string
                walletSecretId?: string
              }
            }
            output: { paymentPayload: X402PaymentPayload }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                paymentRequired: X402PaymentRequired
                acceptsIndex: number
                address: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                paymentRequired: X402PaymentRequired
                acceptsIndex: number
                address: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                paymentRequired: X402PaymentRequired
                acceptsIndex: number
                address: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                paymentRequired: X402PaymentRequired
                acceptsIndex: number
                address: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                paymentRequired: X402PaymentRequired
                acceptsIndex: number
                address: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                paymentRequired: X402PaymentRequired
                acceptsIndex: number
                address: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                paymentRequired: X402PaymentRequired
                acceptsIndex: number
                address: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                paymentRequired: X402PaymentRequired
                acceptsIndex: number
                address: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                paymentRequired: X402PaymentRequired
                acceptsIndex: number
                address: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                paymentRequired: X402PaymentRequired
                acceptsIndex: number
                address: string
                walletSecretId?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/solana/send/transaction': {
      $post:
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: 'solana' | 'solana-devnet'
                walletSecretId?: string
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: { transactionSignature: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: 'solana' | 'solana-devnet'
                walletSecretId?: string
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: 'solana' | 'solana-devnet'
                walletSecretId?: string
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: 'solana' | 'solana-devnet'
                walletSecretId?: string
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: 'solana' | 'solana-devnet'
                walletSecretId?: string
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: 'solana' | 'solana-devnet'
                walletSecretId?: string
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: 'solana' | 'solana-devnet'
                walletSecretId?: string
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: 'solana' | 'solana-devnet'
                walletSecretId?: string
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: 'solana' | 'solana-devnet'
                walletSecretId?: string
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string } } & { query: { projectID?: string } } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                address: string
                network: 'solana' | 'solana-devnet'
                walletSecretId?: string
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/embedded-wallet-api/end-users/:userId/solana/:address/send/:asset': {
      $post:
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network: 'solana' | 'solana-devnet'
                createRecipientAta?: boolean
                walletSecretId?: string
                useCdpSponsor?: boolean
              }
            }
            output: { transactionSignature: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network: 'solana' | 'solana-devnet'
                createRecipientAta?: boolean
                walletSecretId?: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network: 'solana' | 'solana-devnet'
                createRecipientAta?: boolean
                walletSecretId?: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network: 'solana' | 'solana-devnet'
                createRecipientAta?: boolean
                walletSecretId?: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network: 'solana' | 'solana-devnet'
                createRecipientAta?: boolean
                walletSecretId?: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network: 'solana' | 'solana-devnet'
                createRecipientAta?: boolean
                walletSecretId?: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network: 'solana' | 'solana-devnet'
                createRecipientAta?: boolean
                walletSecretId?: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network: 'solana' | 'solana-devnet'
                createRecipientAta?: boolean
                walletSecretId?: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network: 'solana' | 'solana-devnet'
                createRecipientAta?: boolean
                walletSecretId?: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { userId: string; address: unknown; asset: unknown } } & {
              query: { projectID?: string }
            } & {
              header: {
                'X-Wallet-Auth'?: string
                'X-Idempotency-Key'?: string
                'X-Developer-Auth'?: string
              }
            } & {
              json: {
                to: BlockchainAddress
                amount: string
                network: 'solana' | 'solana-devnet'
                createRecipientAta?: boolean
                walletSecretId?: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts': {
      $get:
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: { accounts: EvmAccount[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $post:
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: EvmAccount
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts/:address': {
      $get:
        | {
            input: { param: { address: string } }
            output: EvmAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $put:
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: EvmAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts/by-name/:name': {
      $get:
        | {
            input: { param: { name: string } }
            output: EvmAccount
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 500 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 502 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 503 }
    }
  } & {
    '/v2/evm/accounts/:address/send/transaction': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & {
              json: {
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                transaction: string
              }
            }
            output: { transactionHash: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & {
              json: {
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & {
              json: {
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & {
              json: {
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & {
              json: {
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & {
              json: {
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & {
              json: {
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & {
              json: {
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & {
              json: {
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & {
              json: {
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & {
              json: {
                network:
                  | 'base'
                  | 'base-sepolia'
                  | 'ethereum'
                  | 'ethereum-sepolia'
                  | 'avalanche'
                  | 'polygon'
                  | 'optimism'
                  | 'arbitrum'
                  | 'arbitrum-sepolia'
                  | 'world'
                  | 'world-sepolia'
                transaction: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts/:address/sign/transaction': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { transaction: string } }
            output: { signedTransaction: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts/:address/sign': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { hash: string } }
            output: { signature: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { hash: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { hash: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { hash: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { hash: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { hash: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { hash: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { hash: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { hash: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts/:address/sign/message': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string } }
            output: { signature: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts/:address/sign/typed-data': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EIP712Message }
            output: { signature: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EIP712Message }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EIP712Message }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EIP712Message }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EIP712Message }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EIP712Message }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EIP712Message }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EIP712Message }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EIP712Message }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts/:address/eip7702/delegation': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network: EvmEip7702DelegationNetwork; enableSpendPermissions?: boolean } }
            output: { delegationOperationId: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network: EvmEip7702DelegationNetwork; enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network: EvmEip7702DelegationNetwork; enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network: EvmEip7702DelegationNetwork; enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network: EvmEip7702DelegationNetwork; enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network: EvmEip7702DelegationNetwork; enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network: EvmEip7702DelegationNetwork; enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network: EvmEip7702DelegationNetwork; enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network: EvmEip7702DelegationNetwork; enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network: EvmEip7702DelegationNetwork; enableSpendPermissions?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/eip7702/delegation-operations/:delegationOperationId': {
      $get:
        | {
            input: { param: { delegationOperationId: string } }
            output: EvmEip7702DelegationOperation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { delegationOperationId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { delegationOperationId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { delegationOperationId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { delegationOperationId: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { delegationOperationId: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts': {
      $get:
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: { accounts: EvmSmartAccount[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $post:
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: { owners: string[]; name?: string }
            }
            output: EvmSmartAccount
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: { owners: string[]; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: { owners: string[]; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: { owners: string[]; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: { owners: string[]; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: { owners: string[]; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/by-name/:name': {
      $get:
        | {
            input: { param: { name: string } }
            output: EvmSmartAccount
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 500 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 502 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 503 }
    }
  } & {
    '/v2/evm/accounts/import': {
      $post:
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string; accountPolicy?: string }
            }
            output: EvmAccount
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts/:address/export': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: { encryptedPrivateKey: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts/export/by-name/:name': {
      $post:
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: { encryptedPrivateKey: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/:address': {
      $get:
        | {
            input: { param: { address: string } }
            output: EvmSmartAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $put:
        | {
            input: { param: { address: string } } & { json: { name?: string } }
            output: EvmSmartAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & { json: { name?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & { json: { name?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & { json: { name?: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & { json: { name?: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & { json: { name?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & { json: { name?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & { json: { name?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/:address/user-operations': {
      $post:
        | {
            input: { param: { address: string } } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                dataSuffix?: string
              }
            }
            output: EvmUserOperation
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { address: string } } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string } } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
                dataSuffix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/:address/user-operations/prepare-and-send': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Idempotency-Key'?: string; 'X-Wallet-Auth': string }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
              }
            }
            output: EvmUserOperation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Idempotency-Key'?: string; 'X-Wallet-Auth': string }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Idempotency-Key'?: string; 'X-Wallet-Auth': string }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Idempotency-Key'?: string; 'X-Wallet-Auth': string }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Idempotency-Key'?: string; 'X-Wallet-Auth': string }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Idempotency-Key'?: string; 'X-Wallet-Auth': string }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Idempotency-Key'?: string; 'X-Wallet-Auth': string }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Idempotency-Key'?: string; 'X-Wallet-Auth': string }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Idempotency-Key'?: string; 'X-Wallet-Auth': string }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Idempotency-Key'?: string; 'X-Wallet-Auth': string }
            } & {
              json: {
                network: EvmUserOperationNetwork
                calls: EvmCall[]
                paymasterUrl?: Url
                paymasterContext?: PaymasterContext
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash': {
      $get:
        | {
            input: { param: { address: string; userOpHash: string } }
            output: EvmUserOperation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string; userOpHash: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string; userOpHash: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string; userOpHash: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string; userOpHash: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string; userOpHash: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash/send': {
      $post:
        | {
            input: { param: { address: string; userOpHash: string } } & {
              json: { signature: string }
            }
            output: EvmUserOperation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string; userOpHash: string } } & {
              json: { signature: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string; userOpHash: string } } & {
              json: { signature: string }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string; userOpHash: string } } & {
              json: { signature: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string; userOpHash: string } } & {
              json: { signature: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string; userOpHash: string } } & {
              json: { signature: string }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { address: string; userOpHash: string } } & {
              json: { signature: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string; userOpHash: string } } & {
              json: { signature: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string; userOpHash: string } } & {
              json: { signature: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/:address/spend-permissions': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: CreateSpendPermissionRequest }
            output: EvmUserOperation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: CreateSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: CreateSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: CreateSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: CreateSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: CreateSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: CreateSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/:address/spend-permissions/list': {
      $get:
        | {
            input: { param: { address: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: { spendPermissions: SpendPermissionResponseObject[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/:address/spend-permissions/revoke': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: RevokeSpendPermissionRequest }
            output: EvmUserOperation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: RevokeSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: RevokeSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: RevokeSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: RevokeSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: RevokeSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: RevokeSpendPermissionRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/lend/vaults': {
      $get:
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: { vaults: Vault[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/lend/vaults/:vaultId': {
      $get:
        | {
            input: { param: { vaultId: VaultId } }
            output: Vault
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { vaultId: VaultId } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { vaultId: VaultId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { vaultId: VaultId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { vaultId: VaultId } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/lend/positions': {
      $get:
        | {
            input: {
              query: { address: string; vaultIds?: unknown; pageSize?: unknown; pageToken?: string }
            }
            output: { lendPositions: LendPosition[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { address: string; vaultIds?: unknown; pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { address: string; vaultIds?: unknown; pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { address: string; vaultIds?: unknown; pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { address: string; vaultIds?: unknown; pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { address: string; vaultIds?: unknown; pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: { address: string; vaultIds?: unknown; pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              query: { address: string; vaultIds?: unknown; pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
        | {
            input: {
              query: { address: string; vaultIds?: unknown; pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v2/evm/accounts/:address/lend/redeem-fees': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EoaVaultRedeemFeesRequest }
            output: EoaVaultRedeemFeesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EoaVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EoaVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EoaVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EoaVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EoaVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EoaVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EoaVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EoaVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EoaVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: EoaVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/:address/lend/redeem-fees': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: SmartAccountVaultRedeemFeesRequest }
            output: SmartAccountVaultRedeemFeesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: SmartAccountVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: SmartAccountVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: SmartAccountVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: SmartAccountVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: SmartAccountVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: SmartAccountVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: SmartAccountVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: SmartAccountVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: SmartAccountVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: SmartAccountVaultRedeemFeesRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts/:address/lend/deposit': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmAccountRequest }
            output: EoaVaultDepositResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/:address/lend/deposit': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmSmartAccountRequest }
            output: SmartAccountVaultDepositResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: DepositToVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/accounts/:address/lend/withdraw': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmAccountRequest }
            output: EoaVaultWithdrawResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/smart-accounts/:address/lend/withdraw': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmSmartAccountRequest }
            output: SmartAccountVaultWithdrawResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: WithdrawFromVaultWithEvmSmartAccountRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/swaps/quote': {
      $get:
        | {
            input: {
              query: {
                network: EvmSwapsNetwork
                toToken: ToToken
                fromToken: FromToken
                fromAmount: FromAmount
                taker: Taker
                signerAddress?: SignerAddress
                gasPrice?: GasPrice
                slippageBps?: unknown
              }
            }
            output: GetSwapPriceResponseWrapper
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                network: EvmSwapsNetwork
                toToken: ToToken
                fromToken: FromToken
                fromAmount: FromAmount
                taker: Taker
                signerAddress?: SignerAddress
                gasPrice?: GasPrice
                slippageBps?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                network: EvmSwapsNetwork
                toToken: ToToken
                fromToken: FromToken
                fromAmount: FromAmount
                taker: Taker
                signerAddress?: SignerAddress
                gasPrice?: GasPrice
                slippageBps?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                network: EvmSwapsNetwork
                toToken: ToToken
                fromToken: FromToken
                fromAmount: FromAmount
                taker: Taker
                signerAddress?: SignerAddress
                gasPrice?: GasPrice
                slippageBps?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                network: EvmSwapsNetwork
                toToken: ToToken
                fromToken: FromToken
                fromAmount: FromAmount
                taker: Taker
                signerAddress?: SignerAddress
                gasPrice?: GasPrice
                slippageBps?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              query: {
                network: EvmSwapsNetwork
                toToken: ToToken
                fromToken: FromToken
                fromAmount: FromAmount
                taker: Taker
                signerAddress?: SignerAddress
                gasPrice?: GasPrice
                slippageBps?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/swaps': {
      $post:
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: {
                network: EvmSwapsNetwork
                toToken: string
                fromToken: string
                fromAmount: string
                taker: string
                signerAddress?: string
                gasPrice?: string
                slippageBps?: number
              }
            }
            output: CreateSwapQuoteResponseWrapper
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: {
                network: EvmSwapsNetwork
                toToken: string
                fromToken: string
                fromAmount: string
                taker: string
                signerAddress?: string
                gasPrice?: string
                slippageBps?: number
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: {
                network: EvmSwapsNetwork
                toToken: string
                fromToken: string
                fromAmount: string
                taker: string
                signerAddress?: string
                gasPrice?: string
                slippageBps?: number
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: {
                network: EvmSwapsNetwork
                toToken: string
                fromToken: string
                fromAmount: string
                taker: string
                signerAddress?: string
                gasPrice?: string
                slippageBps?: number
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: {
                network: EvmSwapsNetwork
                toToken: string
                fromToken: string
                fromAmount: string
                taker: string
                signerAddress?: string
                gasPrice?: string
                slippageBps?: number
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: {
                network: EvmSwapsNetwork
                toToken: string
                fromToken: string
                fromAmount: string
                taker: string
                signerAddress?: string
                gasPrice?: string
                slippageBps?: number
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/token-balances/:network/:address': {
      $get:
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: { balances: TokenBalance[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/evm/faucet': {
      $post:
        | {
            input: {
              json: {
                network: 'base-sepolia' | 'ethereum-sepolia' | 'ethereum-hoodi'
                address: string
                token: 'eth' | 'usdc' | 'eurc' | 'cbbtc'
              }
            }
            output: { transactionHash: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                network: 'base-sepolia' | 'ethereum-sepolia' | 'ethereum-hoodi'
                address: string
                token: 'eth' | 'usdc' | 'eurc' | 'cbbtc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                network: 'base-sepolia' | 'ethereum-sepolia' | 'ethereum-hoodi'
                address: string
                token: 'eth' | 'usdc' | 'eurc' | 'cbbtc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                network: 'base-sepolia' | 'ethereum-sepolia' | 'ethereum-hoodi'
                address: string
                token: 'eth' | 'usdc' | 'eurc' | 'cbbtc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              json: {
                network: 'base-sepolia' | 'ethereum-sepolia' | 'ethereum-hoodi'
                address: string
                token: 'eth' | 'usdc' | 'eurc' | 'cbbtc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              json: {
                network: 'base-sepolia' | 'ethereum-sepolia' | 'ethereum-hoodi'
                address: string
                token: 'eth' | 'usdc' | 'eurc' | 'cbbtc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              json: {
                network: 'base-sepolia' | 'ethereum-sepolia' | 'ethereum-hoodi'
                address: string
                token: 'eth' | 'usdc' | 'eurc' | 'cbbtc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/policy-engine/policies': {
      $get:
        | {
            input: {
              query: {
                groupType?: PolicyGroupType
                pageSize?: unknown
                pageToken?: string
                scope?: 'project' | 'account'
              }
            }
            output: { policies: Policy[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                groupType?: PolicyGroupType
                pageSize?: unknown
                pageToken?: string
                scope?: 'project' | 'account'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                groupType?: PolicyGroupType
                pageSize?: unknown
                pageToken?: string
                scope?: 'project' | 'account'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              query: {
                groupType?: PolicyGroupType
                pageSize?: unknown
                pageToken?: string
                scope?: 'project' | 'account'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $post:
        | {
            input: { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { scope: 'project' | 'account'; description?: string; rules: PolicyRules } }
            output: Policy
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { scope: 'project' | 'account'; description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { scope: 'project' | 'account'; description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { scope: 'project' | 'account'; description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { scope: 'project' | 'account'; description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { scope: 'project' | 'account'; description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { scope: 'project' | 'account'; description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/policy-engine/simulate': {
      $post:
        | {
            input: { query: { groupType?: PolicyGroupType } } & { json: SimulatePoliciesRequest }
            output: PolicySimulationResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & { json: SimulatePoliciesRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & { json: SimulatePoliciesRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & { json: SimulatePoliciesRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & { json: SimulatePoliciesRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & { json: SimulatePoliciesRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & { json: SimulatePoliciesRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & { json: SimulatePoliciesRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { query: { groupType?: PolicyGroupType } } & { json: SimulatePoliciesRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/policy-engine/policies/:policyId': {
      $get:
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } }
            output: Policy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $delete:
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $put:
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { description?: string; rules: PolicyRules } }
            output: Policy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: { description?: string; rules: PolicyRules } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/policy-engine/policies/:policyId/pause': {
      $post:
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: PausePolicyRequest }
            output: Policy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: PausePolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: PausePolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: PausePolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: PausePolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: PausePolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: PausePolicyRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/policy-engine/policies/:policyId/resume': {
      $post:
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Policy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { policyId: string } } & { query: { groupType?: PolicyGroupType } } & {
              header: { 'X-Idempotency-Key'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/solana/accounts': {
      $get:
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: { accounts: SolanaAccount[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $post:
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: SolanaAccount
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/solana/accounts/:address': {
      $get:
        | {
            input: { param: { address: string } }
            output: SolanaAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $put:
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: SolanaAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & { header: { 'X-Idempotency-Key'?: string } } & {
              json: { name?: string; accountPolicy?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/solana/accounts/by-name/:name': {
      $get:
        | {
            input: { param: { name: string } }
            output: SolanaAccount
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 500 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 502 }
        | { input: { param: { name: string } }; output: Error; outputFormat: 'json'; status: 503 }
    }
  } & {
    '/v2/solana/accounts/import': {
      $post:
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string }
            }
            output: SolanaAccount
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: { encryptedPrivateKey: string; name?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/solana/accounts/:address/export': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: { encryptedPrivateKey: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/solana/accounts/export/by-name/:name': {
      $post:
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: { encryptedPrivateKey: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { name: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { exportEncryptionKey: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/solana/accounts/:address/sign/transaction': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network?: 'solana' | 'solana-devnet'; transaction: string } }
            output: { signedTransaction: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network?: 'solana' | 'solana-devnet'; transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network?: 'solana' | 'solana-devnet'; transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network?: 'solana' | 'solana-devnet'; transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network?: 'solana' | 'solana-devnet'; transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network?: 'solana' | 'solana-devnet'; transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network?: 'solana' | 'solana-devnet'; transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network?: 'solana' | 'solana-devnet'; transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network?: 'solana' | 'solana-devnet'; transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network?: 'solana' | 'solana-devnet'; transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { network?: 'solana' | 'solana-devnet'; transaction: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/solana/accounts/:address/sign/message': {
      $post:
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string; encoding?: 'utf8' | 'base64' } }
            output: { signature: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string; encoding?: 'utf8' | 'base64' } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string; encoding?: 'utf8' | 'base64' } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string; encoding?: 'utf8' | 'base64' } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string; encoding?: 'utf8' | 'base64' } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string; encoding?: 'utf8' | 'base64' } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string; encoding?: 'utf8' | 'base64' } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string; encoding?: 'utf8' | 'base64' } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string; encoding?: 'utf8' | 'base64' } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string } } & {
              header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string }
            } & { json: { message: string; encoding?: 'utf8' | 'base64' } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/solana/accounts/send/transaction': {
      $post:
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                network: 'solana' | 'solana-devnet'
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: { transactionSignature: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                network: 'solana' | 'solana-devnet'
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                network: 'solana' | 'solana-devnet'
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                network: 'solana' | 'solana-devnet'
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                network: 'solana' | 'solana-devnet'
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                network: 'solana' | 'solana-devnet'
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                network: 'solana' | 'solana-devnet'
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                network: 'solana' | 'solana-devnet'
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                network: 'solana' | 'solana-devnet'
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'X-Wallet-Auth': string; 'X-Idempotency-Key'?: string } } & {
              json: {
                network: 'solana' | 'solana-devnet'
                transaction: string
                useCdpSponsor?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/solana/faucet': {
      $post:
        | {
            input: { json: { address: string; token: 'sol' | 'usdc' | 'cbtusd' } }
            output: { transactionSignature: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { address: string; token: 'sol' | 'usdc' | 'cbtusd' } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { address: string; token: 'sol' | 'usdc' | 'cbtusd' } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { address: string; token: 'sol' | 'usdc' | 'cbtusd' } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: { address: string; token: 'sol' | 'usdc' | 'cbtusd' } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: { address: string; token: 'sol' | 'usdc' | 'cbtusd' } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { json: { address: string; token: 'sol' | 'usdc' | 'cbtusd' } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/solana/token-balances/:network/:address': {
      $get:
        | {
            input: { param: { address: string; network: ListSolanaTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: { balances: SolanaTokenBalance[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string; network: ListSolanaTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string; network: ListSolanaTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string; network: ListSolanaTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string; network: ListSolanaTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string; network: ListSolanaTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/data/query/run': {
      $post:
        | {
            input: { json: OnchainDataQuery }
            output: OnchainDataResult
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: OnchainDataQuery }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: OnchainDataQuery }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { json: OnchainDataQuery }; output: Error; outputFormat: 'json'; status: 402 }
        | { input: { json: OnchainDataQuery }; output: Error; outputFormat: 'json'; status: 408 }
        | { input: { json: OnchainDataQuery }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { json: OnchainDataQuery }; output: Error; outputFormat: 'json'; status: 500 }
        | { input: { json: OnchainDataQuery }; output: Error; outputFormat: 'json'; status: 504 }
    }
  } & {
    '/v2/data/query/grammar': {
      $get:
        | { input: {}; output: string; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 429 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 504 }
    }
  } & {
    '/v2/data/query/schema': {
      $get:
        | {
            input: {
              query: { database?: 'base' | 'base_sepolia' | 'solana' | 'hyperevm'; table?: string }
            }
            output: OnchainDataSchemaResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { database?: 'base' | 'base_sepolia' | 'solana' | 'hyperevm'; table?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { database?: 'base' | 'base_sepolia' | 'solana' | 'hyperevm'; table?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/data/evm/token-ownership/:network/:address': {
      $get:
        | {
            input: { param: { network: 'base' | 'base-sepolia'; address: string } }
            output: AccountTokenAddressesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { network: 'base' | 'base-sepolia'; address: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { network: 'base' | 'base-sepolia'; address: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { network: 'base' | 'base-sepolia'; address: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { network: 'base' | 'base-sepolia'; address: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/data/evm/token-balances/:network/:address': {
      $get:
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: { balances: TokenBalance[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { address: string; network: ListEvmTokenBalancesNetwork } } & {
              query: { pageSize?: unknown; pageToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/data/webhooks/subscriptions': {
      $get:
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: WebhookSubscriptionListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: WebhookSubscriptionRequest }
            output: WebhookSubscriptionResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: WebhookSubscriptionRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: WebhookSubscriptionRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: WebhookSubscriptionRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: WebhookSubscriptionRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/data/webhooks/subscriptions/:subscriptionId': {
      $get:
        | {
            input: { param: { subscriptionId: string } }
            output: WebhookSubscriptionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscriptionId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscriptionId: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { subscriptionId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { subscriptionId: string } } & {
              json: WebhookSubscriptionUpdateRequest
            }
            output: WebhookSubscriptionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string } } & {
              json: WebhookSubscriptionUpdateRequest
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { subscriptionId: string } } & {
              json: WebhookSubscriptionUpdateRequest
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscriptionId: string } } & {
              json: WebhookSubscriptionUpdateRequest
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscriptionId: string } } & {
              json: WebhookSubscriptionUpdateRequest
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { subscriptionId: string } } & {
              json: WebhookSubscriptionUpdateRequest
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { subscriptionId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { subscriptionId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscriptionId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscriptionId: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { subscriptionId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/data/webhooks/subscriptions/:subscriptionId/events': {
      $get:
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypeNames?: string
              }
            }
            output: WebhookEventListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypeNames?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypeNames?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypeNames?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypeNames?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypeNames?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches': {
      $get:
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                pageSize?: unknown
                pageToken?: string
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypes?: string
                status?: WebhookMatchStatus
              }
            }
            output: WebhookMatchListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                pageSize?: unknown
                pageToken?: string
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypes?: string
                status?: WebhookMatchStatus
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                pageSize?: unknown
                pageToken?: string
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypes?: string
                status?: WebhookMatchStatus
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                pageSize?: unknown
                pageToken?: string
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypes?: string
                status?: WebhookMatchStatus
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                pageSize?: unknown
                pageToken?: string
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypes?: string
                status?: WebhookMatchStatus
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: {
                pageSize?: unknown
                pageToken?: string
                eventId?: string
                minCreatedAt?: string
                maxCreatedAt?: string
                eventTypes?: string
                status?: WebhookMatchStatus
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches/:matchId': {
      $get:
        | {
            input: { param: { subscriptionId: string; matchId: string } }
            output: WebhookMatchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string; matchId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { subscriptionId: string; matchId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscriptionId: string; matchId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscriptionId: string; matchId: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { subscriptionId: string; matchId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries': {
      $get:
        | {
            input: { param: { subscriptionId: string } } & {
              query: { pageSize?: unknown; pageToken?: string; matchId?: string }
            }
            output: WebhookDeliveryListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: { pageSize?: unknown; pageToken?: string; matchId?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: { pageSize?: unknown; pageToken?: string; matchId?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: { pageSize?: unknown; pageToken?: string; matchId?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: { pageSize?: unknown; pageToken?: string; matchId?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { subscriptionId: string } } & {
              query: { pageSize?: unknown; pageToken?: string; matchId?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries/:deliveryId': {
      $get:
        | {
            input: { param: { subscriptionId: string; deliveryId: string } }
            output: WebhookDeliveryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string; deliveryId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { subscriptionId: string; deliveryId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscriptionId: string; deliveryId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscriptionId: string; deliveryId: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { subscriptionId: string; deliveryId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/x402/verify': {
      $post:
        | {
            input: {
              json: {
                x402Version: X402Version
                paymentPayload: X402PaymentPayload
                paymentRequirements: X402PaymentRequirements
              }
            }
            output: {
              isValid: boolean
              invalidReason?: X402VerifyInvalidReason
              invalidMessage?: string
              payer: BlockchainAddress
              extra?: { [key: string]: unknown }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                x402Version: X402Version
                paymentPayload: X402PaymentPayload
                paymentRequirements: X402PaymentRequirements
              }
            }
            output: X402VerifyPaymentRejection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                x402Version: X402Version
                paymentPayload: X402PaymentPayload
                paymentRequirements: X402PaymentRequirements
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              json: {
                x402Version: X402Version
                paymentPayload: X402PaymentPayload
                paymentRequirements: X402PaymentRequirements
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              json: {
                x402Version: X402Version
                paymentPayload: X402PaymentPayload
                paymentRequirements: X402PaymentRequirements
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/x402/settle': {
      $post:
        | {
            input: {
              json: {
                x402Version: X402Version
                paymentPayload: X402PaymentPayload
                paymentRequirements: X402PaymentRequirements
              }
            }
            output: {
              success: boolean
              errorReason?: X402SettleErrorReason
              errorMessage?: string
              payer: BlockchainAddress
              transaction: string
              network: string
              amount?: string
              extra?: { [key: string]: unknown }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                x402Version: X402Version
                paymentPayload: X402PaymentPayload
                paymentRequirements: X402PaymentRequirements
              }
            }
            output: X402SettlePaymentRejection
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                x402Version: X402Version
                paymentPayload: X402PaymentPayload
                paymentRequirements: X402PaymentRequirements
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              json: {
                x402Version: X402Version
                paymentPayload: X402PaymentPayload
                paymentRequirements: X402PaymentRequirements
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              json: {
                x402Version: X402Version
                paymentPayload: X402PaymentPayload
                paymentRequirements: X402PaymentRequirements
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              json: {
                x402Version: X402Version
                paymentPayload: X402PaymentPayload
                paymentRequirements: X402PaymentRequirements
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/x402/supported': {
      $get:
        | {
            input: {}
            output: {
              kinds: X402SupportedPaymentKind[]
              extensions: string[]
              signers: { [key: string]: string[] }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 502 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 503 }
    }
  } & {
    '/v2/x402/discovery/resources': {
      $get:
        | {
            input: { query: { type?: string; limit?: unknown; offset?: unknown } }
            output: X402DiscoveryResourcesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { type?: string; limit?: unknown; offset?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { type?: string; limit?: unknown; offset?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { type?: string; limit?: unknown; offset?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { query: { type?: string; limit?: unknown; offset?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/x402/discovery/merchant': {
      $get:
        | {
            input: { query: { payTo: BlockchainAddress; limit?: unknown; offset?: unknown } }
            output: X402DiscoveryMerchantResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { payTo: BlockchainAddress; limit?: unknown; offset?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { payTo: BlockchainAddress; limit?: unknown; offset?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { payTo: BlockchainAddress; limit?: unknown; offset?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { query: { payTo: BlockchainAddress; limit?: unknown; offset?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/x402/discovery/search': {
      $get:
        | {
            input: {
              query: {
                query?: string
                network?: string
                asset?: string
                scheme?: string
                payTo?: BlockchainAddress
                urlSubstring?: string
                maxUsdPrice?: string
                extensions?: unknown
                tags?: unknown
                bundleSlugs?: unknown
                curatedOnly?: string
                limit?: unknown
              }
            }
            output: X402SearchResourcesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                network?: string
                asset?: string
                scheme?: string
                payTo?: BlockchainAddress
                urlSubstring?: string
                maxUsdPrice?: string
                extensions?: unknown
                tags?: unknown
                bundleSlugs?: unknown
                curatedOnly?: string
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                query?: string
                network?: string
                asset?: string
                scheme?: string
                payTo?: BlockchainAddress
                urlSubstring?: string
                maxUsdPrice?: string
                extensions?: unknown
                tags?: unknown
                bundleSlugs?: unknown
                curatedOnly?: string
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                query?: string
                network?: string
                asset?: string
                scheme?: string
                payTo?: BlockchainAddress
                urlSubstring?: string
                maxUsdPrice?: string
                extensions?: unknown
                tags?: unknown
                bundleSlugs?: unknown
                curatedOnly?: string
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: {
              query: {
                query?: string
                network?: string
                asset?: string
                scheme?: string
                payTo?: BlockchainAddress
                urlSubstring?: string
                maxUsdPrice?: string
                extensions?: unknown
                tags?: unknown
                bundleSlugs?: unknown
                curatedOnly?: string
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/x402/discovery/mcp': {
      $post:
        | {
            input: { json: X402McpRequest }
            output: X402McpResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: X402McpRequest }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: X402McpRequest }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/v2/x402/discovery/bundles': {
      $get:
        | { input: {}; output: X402BundlesResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 502 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 503 }
    }
  } & {
    '/v2/x402/discovery/bundles/:bundleSlug': {
      $get:
        | {
            input: { param: { bundleSlug: string } }
            output: X402BundleResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bundleSlug: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { bundleSlug: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { bundleSlug: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { bundleSlug: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { bundleSlug: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/x402/validate': {
      $post:
        | {
            input: { json: X402ValidateRequest }
            output: X402ValidateResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: X402ValidateRequest }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: X402ValidateRequest }; output: Error; outputFormat: 'json'; status: 500 }
        | { input: { json: X402ValidateRequest }; output: Error; outputFormat: 'json'; status: 502 }
        | { input: { json: X402ValidateRequest }; output: Error; outputFormat: 'json'; status: 503 }
    }
  } & {
    '/v2/onramp/verifications': {
      $post:
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: InitiateOnrampVerificationRequest
            }
            output: OnrampVerificationInitiation
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: InitiateOnrampVerificationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: InitiateOnrampVerificationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: InitiateOnrampVerificationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: InitiateOnrampVerificationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: InitiateOnrampVerificationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Idempotency-Key'?: string } } & {
              json: InitiateOnrampVerificationRequest
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/onramp/verifications/:verificationId/submit': {
      $post:
        | {
            input: { param: { verificationId: OnrampVerificationId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: SubmitOnrampVerificationRequest }
            output: OnrampVerificationConfirmation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { verificationId: OnrampVerificationId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: SubmitOnrampVerificationRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { verificationId: OnrampVerificationId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: SubmitOnrampVerificationRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { verificationId: OnrampVerificationId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: SubmitOnrampVerificationRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { verificationId: OnrampVerificationId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: SubmitOnrampVerificationRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { verificationId: OnrampVerificationId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: SubmitOnrampVerificationRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { verificationId: OnrampVerificationId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: SubmitOnrampVerificationRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { verificationId: OnrampVerificationId } } & {
              header: { 'X-Idempotency-Key'?: string }
            } & { json: SubmitOnrampVerificationRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/onramp/orders': {
      $post:
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & {
              json: {
                agreementAcceptedAt?: string
                destinationAddress: BlockchainAddress
                destinationNetwork: string
                email?: string
                isQuote?: boolean
                partnerOrderRef?: string
                partnerUserRef: string
                paymentAmount?: string
                paymentCurrency: string
                paymentMethod: OnrampOrderPaymentMethodTypeId
                phoneNumber?: string
                phoneNumberVerifiedAt?: string
                smsVerificationId?: OnrampVerificationId
                emailVerificationId?: OnrampVerificationId
                purchaseAmount?: string
                purchaseCurrency: string
                clientIp?: string
                domain?: string
                locale?: string
                userAuthToken?: OnrampUserAuthToken
              }
            }
            output: {
              order: OnrampOrder
              paymentLink?: OnrampPaymentLink
              userAuthToken?: OnrampUserAuthToken
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & {
              json: {
                agreementAcceptedAt?: string
                destinationAddress: BlockchainAddress
                destinationNetwork: string
                email?: string
                isQuote?: boolean
                partnerOrderRef?: string
                partnerUserRef: string
                paymentAmount?: string
                paymentCurrency: string
                paymentMethod: OnrampOrderPaymentMethodTypeId
                phoneNumber?: string
                phoneNumberVerifiedAt?: string
                smsVerificationId?: OnrampVerificationId
                emailVerificationId?: OnrampVerificationId
                purchaseAmount?: string
                purchaseCurrency: string
                clientIp?: string
                domain?: string
                locale?: string
                userAuthToken?: OnrampUserAuthToken
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & {
              json: {
                agreementAcceptedAt?: string
                destinationAddress: BlockchainAddress
                destinationNetwork: string
                email?: string
                isQuote?: boolean
                partnerOrderRef?: string
                partnerUserRef: string
                paymentAmount?: string
                paymentCurrency: string
                paymentMethod: OnrampOrderPaymentMethodTypeId
                phoneNumber?: string
                phoneNumberVerifiedAt?: string
                smsVerificationId?: OnrampVerificationId
                emailVerificationId?: OnrampVerificationId
                purchaseAmount?: string
                purchaseCurrency: string
                clientIp?: string
                domain?: string
                locale?: string
                userAuthToken?: OnrampUserAuthToken
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & {
              json: {
                agreementAcceptedAt?: string
                destinationAddress: BlockchainAddress
                destinationNetwork: string
                email?: string
                isQuote?: boolean
                partnerOrderRef?: string
                partnerUserRef: string
                paymentAmount?: string
                paymentCurrency: string
                paymentMethod: OnrampOrderPaymentMethodTypeId
                phoneNumber?: string
                phoneNumberVerifiedAt?: string
                smsVerificationId?: OnrampVerificationId
                emailVerificationId?: OnrampVerificationId
                purchaseAmount?: string
                purchaseCurrency: string
                clientIp?: string
                domain?: string
                locale?: string
                userAuthToken?: OnrampUserAuthToken
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & {
              json: {
                agreementAcceptedAt?: string
                destinationAddress: BlockchainAddress
                destinationNetwork: string
                email?: string
                isQuote?: boolean
                partnerOrderRef?: string
                partnerUserRef: string
                paymentAmount?: string
                paymentCurrency: string
                paymentMethod: OnrampOrderPaymentMethodTypeId
                phoneNumber?: string
                phoneNumberVerifiedAt?: string
                smsVerificationId?: OnrampVerificationId
                emailVerificationId?: OnrampVerificationId
                purchaseAmount?: string
                purchaseCurrency: string
                clientIp?: string
                domain?: string
                locale?: string
                userAuthToken?: OnrampUserAuthToken
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & {
              json: {
                agreementAcceptedAt?: string
                destinationAddress: BlockchainAddress
                destinationNetwork: string
                email?: string
                isQuote?: boolean
                partnerOrderRef?: string
                partnerUserRef: string
                paymentAmount?: string
                paymentCurrency: string
                paymentMethod: OnrampOrderPaymentMethodTypeId
                phoneNumber?: string
                phoneNumberVerifiedAt?: string
                smsVerificationId?: OnrampVerificationId
                emailVerificationId?: OnrampVerificationId
                purchaseAmount?: string
                purchaseCurrency: string
                clientIp?: string
                domain?: string
                locale?: string
                userAuthToken?: OnrampUserAuthToken
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/onramp/orders/:orderId': {
      $get:
        | {
            input: { param: { orderId: string } }
            output: { order: OnrampOrder }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { orderId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { orderId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { orderId: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/v2/onramp/sessions': {
      $post:
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & { json: OnrampSessionRequest }
            output: { session: OnrampSession; quote?: OnrampQuote }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & { json: OnrampSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & { json: OnrampSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & { json: OnrampSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & { json: OnrampSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Onramp-Partner-Id'?: string } } & { json: OnrampSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/onramp/mobile/sessions/challenges': {
      $post:
        | {
            input: { json: OnrampSessionRequest & { [key: string]: unknown } }
            output: OnrampMobileChallenge
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: OnrampSessionRequest & { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: OnrampSessionRequest & { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: OnrampSessionRequest & { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: OnrampSessionRequest & { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: OnrampSessionRequest & { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: OnrampSessionRequest & { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/onramp/mobile/sessions': {
      $post:
        | {
            input: { json: CreateOnrampMobileSessionRequest }
            output: { session: OnrampSession }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateOnrampMobileSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateOnrampMobileSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateOnrampMobileSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: CreateOnrampMobileSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: CreateOnrampMobileSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: CreateOnrampMobileSessionRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/onramp/mobile/attestation/challenges': {
      $post:
        | { input: {}; output: IosAttestationChallenge; outputFormat: 'json'; status: 201 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 403 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 429 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/v2/onramp/mobile/attestation/registrations': {
      $post:
        | {
            input: { json: IosAttestationRegistrationRequest }
            output: IosAttestationRegistrationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: IosAttestationRegistrationRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: IosAttestationRegistrationRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: IosAttestationRegistrationRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/onramp/limits': {
      $post:
        | {
            input: {
              json: {
                paymentMethodType: OnrampOrderPaymentMethodTypeId
                userId: string
                userIdType: OnrampUserIdType
              }
            }
            output: { limits: OnrampUserLimit[]; limitUpgradeOptions?: OnrampLimitUpgradeOption[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                paymentMethodType: OnrampOrderPaymentMethodTypeId
                userId: string
                userIdType: OnrampUserIdType
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                paymentMethodType: OnrampOrderPaymentMethodTypeId
                userId: string
                userIdType: OnrampUserIdType
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                paymentMethodType: OnrampOrderPaymentMethodTypeId
                userId: string
                userIdType: OnrampUserIdType
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              json: {
                paymentMethodType: OnrampOrderPaymentMethodTypeId
                userId: string
                userIdType: OnrampUserIdType
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/onramp/limits/upgrade': {
      $post:
        | {
            input: { json: OnrampLimitUpgradeRequest }
            output: OnrampLimitUpgradeEmbeddedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: OnrampLimitUpgradeRequest }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { json: OnrampLimitUpgradeRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: OnrampLimitUpgradeRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: OnrampLimitUpgradeRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: OnrampLimitUpgradeRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/payment-methods': {
      $get:
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: { paymentMethods: PaymentMethodsPaymentMethod[] } & ListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { pageSize?: unknown; pageToken?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/payment-methods/:paymentMethodId': {
      $get:
        | {
            input: { param: { paymentMethodId: PaymentMethodId } }
            output: PaymentMethodsPaymentMethod
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentMethodId: PaymentMethodId } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentMethodId: PaymentMethodId } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentMethodId: PaymentMethodId } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { paymentMethodId: PaymentMethodId } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
