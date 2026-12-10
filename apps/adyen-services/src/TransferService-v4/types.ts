type Amount = { currency: string; value: bigint }
type CapitalBalance = { currency: string; fee: bigint; principal: bigint; total: bigint }
type GrantCounterparty = {
  accountHolderId?: string
  balanceAccountId?: string
  transferInstrumentId?: string
}
type Fee = { amount: Amount }
type RepaymentTerm = { estimatedDays: number; maximumDays?: number }
type ThresholdRepayment = { amount: Amount }
type Repayment = { basisPoints: number; term?: RepaymentTerm; threshold?: ThresholdRepayment }
type CapitalGrant = {
  amount?: Amount
  balances: CapitalBalance
  counterparty?: GrantCounterparty
  fee?: Fee
  grantAccountId: string
  grantOfferId: string
  id: string
  repayment?: Repayment
  status: 'Pending' | 'Active' | 'Repaid' | 'Failed' | 'WrittenOff' | 'Revoked'
}
type CapitalGrants = { grants: CapitalGrant[] }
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
type GrantInfoCounterparty = { balanceAccountId?: string; transferInstrumentId?: string }
type CapitalGrantInfo = {
  counterparty?: GrantInfoCounterparty
  grantAccountId: string
  grantOfferId: string
}
type Link = { href?: string }
type Links = { next?: Link; prev?: Link }
type ResourceReference = { description?: string; id?: string; reference?: string }
type PaymentInstrument = {
  description?: string
  id?: string
  reference?: string
  tokenType?: string
}
type BankCategoryData = {
  priority?: 'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'
  type?: 'bank'
}
type InternalCategoryData = {
  modificationMerchantReference?: string
  modificationPspReference?: string
  type?: 'internal'
}
type RelayedAuthorisationData = { metadata?: { [key: string]: string }; reference?: string }
type ThreeDSecure = { acsTransactionId?: string }
type TransferNotificationValidationFact = { result?: string; type?: string }
type IssuedCard = {
  authorisationType?: string
  networkVariant?: 'maestro_us' | 'mastercard' | 'visa'
  panEntryMode?: 'chip' | 'cof' | 'contactless' | 'ecommerce' | 'magstripe' | 'manual' | 'token'
  processingType?:
    | 'atmWithdraw'
    | 'balanceInquiry'
    | 'ecommerce'
    | 'moto'
    | 'pos'
    | 'purchaseWithCashback'
    | 'recurring'
    | 'token'
  relayedAuthorisationData?: RelayedAuthorisationData
  schemeTraceId?: string
  schemeUniqueTransactionId?: string
  threeDSecure?: ThreeDSecure
  type?: 'issuedCard'
  validationFacts?: TransferNotificationValidationFact[]
}
type PlatformPayment = {
  modificationMerchantReference?: string
  modificationPspReference?: string
  paymentMerchantReference?: string
  platformPaymentType?:
    | 'AcquiringFees'
    | 'AdyenCommission'
    | 'AdyenFees'
    | 'AdyenMarkup'
    | 'BalanceAccount'
    | 'ChargebackRemainder'
    | 'Commission'
    | 'DCCMarkup'
    | 'DCCPlatformCommission'
    | 'Default'
    | 'Interchange'
    | 'PaymentFee'
    | 'Remainder'
    | 'SchemeFee'
    | 'Surcharge'
    | 'Tip'
    | 'TopUp'
    | 'VAT'
  pspPaymentReference?: string
  type?: 'platformPayment'
}
type TransferView = {
  categoryData?: BankCategoryData | InternalCategoryData | IssuedCard | PlatformPayment
  id?: string
  reference: string
}
type Transaction = {
  accountHolder: ResourceReference
  amount: Amount
  balanceAccount: ResourceReference
  balancePlatform: string
  bookingDate: string
  creationDate?: string
  description?: string
  id: string
  paymentInstrument?: PaymentInstrument
  referenceForBeneficiary?: string
  status: 'booked' | 'pending'
  transfer?: TransferView
  valueDate: string
}
type TransactionSearchResponse = { _links?: Links; data?: Transaction[] }
type BalanceMutation = { balance?: bigint; currency?: string; received?: bigint; reserved?: bigint }
type Address = {
  city?: string
  country: string
  line1?: string
  line2?: string
  postalCode?: string
  stateOrProvince?: string
}
type PartyIdentification = {
  address?: Address
  dateOfBirth?: string
  email?: string
  firstName?: string
  fullName?: string
  lastName?: string
  reference?: string
  type?: 'individual' | 'organization' | 'unknown'
  url?: string
}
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
type IbanAccountIdentification = { bic?: string; iban: string; type: 'iban' }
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
type BankAccountV3 = {
  accountHolder: PartyIdentification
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
  storedPaymentMethodId?: string
}
type CardIdentification = {
  expiryMonth?: string
  expiryYear?: string
  issueNumber?: string
  number?: string
  startMonth?: string
  startYear?: string
  storedPaymentMethodId?: string
}
type Card = { cardHolder: PartyIdentification; cardIdentification: CardIdentification }
type TransferNotificationMerchantData = {
  acquirerId?: string
  city?: string
  country?: string
  countryCode?: string
  mcc?: string
  merchantId?: string
  name?: string
  postalCode?: string
}
type TransferNotificationCounterParty = {
  balanceAccountId?: string
  bankAccount?: BankAccountV3
  card?: Card
  merchant?: TransferNotificationMerchantData
  transferInstrumentId?: string
}
type DirectDebitInformation = {
  dateOfSignature?: string
  dueDate?: string
  mandateId?: string
  sequenceType?: string
}
type AmountAdjustment = {
  amount?: Amount
  amountAdjustmentType?: 'atmMarkup' | 'authHoldReserve' | 'exchange' | 'forexMarkup'
  basepoints?: number
}
type InterchangeData = {
  interchangeAmount?: Amount
  interchangeRateIndicator?: string
  type: 'interchangeData'
}
type IssuingTransactionData = { captureCycleId?: string; type: 'issuingTransactionData' }
type Leg = {
  arrivalAirportCode?: string
  basicFareCode?: string
  carrierCode?: string
  departureAirportCode?: string
  departureDate?: string
  flightNumber?: string
}
type Airline = { legs?: Leg[]; ticketNumber?: string }
type Lodging = { checkInDate?: string; numberOfNights?: number }
type MerchantPurchaseData = { airline?: Airline; lodging?: Lodging[]; type: 'merchantPurchaseData' }
type ExternalReason = { code?: string; description?: string; namespace?: string }
type Modification = {
  direction?: string
  id?: string
  reference?: string
  status?:
    | 'adviceAuthAdjustmentAuthorised'
    | 'adviceAuthAdjustmentRefused'
    | 'adviceAuthorised'
    | 'adviceRefused'
    | 'approvalPending'
    | 'atmWithdrawal'
    | 'atmWithdrawalReversalPending'
    | 'atmWithdrawalReversed'
    | 'authAdjustmentAuthorised'
    | 'authAdjustmentError'
    | 'authAdjustmentRefused'
    | 'authorised'
    | 'bankTransfer'
    | 'bankTransferPending'
    | 'booked'
    | 'bookingPending'
    | 'cancelled'
    | 'capturePending'
    | 'captureReversalPending'
    | 'captureReversed'
    | 'captured'
    | 'capturedExternally'
    | 'chargeback'
    | 'chargebackExternally'
    | 'chargebackPending'
    | 'chargebackReversalPending'
    | 'chargebackReversed'
    | 'credited'
    | 'depositCorrection'
    | 'depositCorrectionPending'
    | 'dispute'
    | 'disputeClosed'
    | 'disputeExpired'
    | 'disputeNeedsReview'
    | 'error'
    | 'expired'
    | 'failed'
    | 'fee'
    | 'feePending'
    | 'interchangeAdjusted'
    | 'internalTransfer'
    | 'internalTransferPending'
    | 'invoiceDeduction'
    | 'invoiceDeductionPending'
    | 'manualCorrectionPending'
    | 'manuallyCorrected'
    | 'matchedStatement'
    | 'matchedStatementPending'
    | 'merchantPayin'
    | 'merchantPayinPending'
    | 'merchantPayinReversed'
    | 'merchantPayinReversedPending'
    | 'miscCost'
    | 'miscCostPending'
    | 'paymentCost'
    | 'paymentCostPending'
    | 'pending'
    | 'pendingApproval'
    | 'pendingExecution'
    | 'received'
    | 'refundPending'
    | 'refundReversalPending'
    | 'refundReversed'
    | 'refunded'
    | 'refundedExternally'
    | 'refused'
    | 'rejected'
    | 'reserveAdjustment'
    | 'reserveAdjustmentPending'
    | 'returned'
    | 'reversalReceived'
    | 'reversed'
    | 'secondChargeback'
    | 'secondChargebackPending'
    | 'undefined'
  type?: string
}
type UKFpsTracingData = { fpid: string; type: 'ukFps' }
type USAchTracingData = { traceNumber: string; type: 'usAch' }
type ConfirmationTrackingData = { status: 'credited' | 'accepted'; type: 'confirmation' }
type EstimationTrackingData = { estimatedArrivalTime: string; type: 'estimation' }
type InternalReviewTrackingData = {
  reason?: 'refusedForRegulatoryReasons'
  status: 'pending' | 'failed'
  type: 'internalReview'
}
type TransferEvent = {
  amount?: Amount
  amountAdjustments?: AmountAdjustment[]
  arn?: string
  bookingDate?: string
  estimatedArrivalTime?: string
  eventsData?: (InterchangeData | IssuingTransactionData | MerchantPurchaseData)[]
  externalReason?: ExternalReason
  id?: string
  modification?: Modification
  mutations?: BalanceMutation[]
  originalAmount?: Amount
  reason?:
    | 'accountHierarchyNotActive'
    | 'amountLimitExceeded'
    | 'approvalExpired'
    | 'approved'
    | 'avsDeclined'
    | 'balanceAccountTemporarilyBlockedByTransactionRule'
    | 'blockCard'
    | 'callReferral'
    | 'cancelled'
    | 'captureCard'
    | 'cardExpired'
    | 'cardholderAuthenticationRequired'
    | 'cashbackAmountExceedsLimit'
    | 'cavvDeclined'
    | 'contactlessFallback'
    | 'contactlessLimitReached'
    | 'counterpartyAccountBlocked'
    | 'counterpartyAccountClosed'
    | 'counterpartyAccountNotFound'
    | 'counterpartyAddressRequired'
    | 'counterpartyBankTimedOut'
    | 'counterpartyBankUnavailable'
    | 'cryptographicFailure'
    | 'cvcDeclined'
    | 'declined'
    | 'declinedByBapValidation'
    | 'declinedByTransactionRule'
    | 'declinedNonGeneric'
    | 'directDebitNotSupported'
    | 'doNotHonor'
    | 'domesticDebitTransactionNotAllowed'
    | 'duplicateTransmissionDetected'
    | 'error'
    | 'formatError'
    | 'fraud'
    | 'fraudCancelled'
    | 'honorWithId'
    | 'internalTimeout'
    | 'invalidAccount'
    | 'invalidAmount'
    | 'invalidAuthorizationLifeCycle'
    | 'invalidCard'
    | 'invalidExpiryDate'
    | 'invalidFromAccount'
    | 'invalidIssuer'
    | 'invalidMerchant'
    | 'invalidPin'
    | 'invalidToAccount'
    | 'invalidTransaction'
    | 'issuerSuspectedFraud'
    | 'lostCard'
    | 'mobilePinRequired'
    | 'noCheckingAccount'
    | 'noSavingsAccount'
    | 'not3dAuthenticated'
    | 'notEnoughBalance'
    | 'notSubmitted'
    | 'notSupported'
    | 'partiallyApproved'
    | 'pending'
    | 'pendingApproval'
    | 'pendingExecution'
    | 'pinNotChanged'
    | 'pinRequired'
    | 'pinTriesExceeded'
    | 'pinValidationNotPossible'
    | 'purchaseAmountOnlyNoCashBack'
    | 'refusedByCounterpartyBank'
    | 'refusedByCustomer'
    | 'restrictedCard'
    | 'revocationOfAuth'
    | 'routeNotFound'
    | 'scaAuthenticationRequired'
    | 'scaFailed'
    | 'schemeAdvice'
    | 'securityViolation'
    | 'shopperCancelled'
    | 'stolenCard'
    | 'threedsDynamicLinkingMismatch'
    | 'transactionNotPermitted'
    | 'transferInstrumentDoesNotExist'
    | 'unableToRouteTransaction'
    | 'unknown'
    | 'withdrawalAmountExceeded'
    | 'withdrawalCountExceeded'
  status?:
    | 'adviceAuthAdjustmentAuthorised'
    | 'adviceAuthAdjustmentRefused'
    | 'adviceAuthorised'
    | 'adviceRefused'
    | 'approvalPending'
    | 'atmWithdrawal'
    | 'atmWithdrawalReversalPending'
    | 'atmWithdrawalReversed'
    | 'authAdjustmentAuthorised'
    | 'authAdjustmentError'
    | 'authAdjustmentRefused'
    | 'authorised'
    | 'bankTransfer'
    | 'bankTransferPending'
    | 'booked'
    | 'bookingPending'
    | 'cancelled'
    | 'capturePending'
    | 'captureReversalPending'
    | 'captureReversed'
    | 'captured'
    | 'capturedExternally'
    | 'chargeback'
    | 'chargebackExternally'
    | 'chargebackPending'
    | 'chargebackReversalPending'
    | 'chargebackReversed'
    | 'credited'
    | 'depositCorrection'
    | 'depositCorrectionPending'
    | 'dispute'
    | 'disputeClosed'
    | 'disputeExpired'
    | 'disputeNeedsReview'
    | 'error'
    | 'expired'
    | 'failed'
    | 'fee'
    | 'feePending'
    | 'interchangeAdjusted'
    | 'internalTransfer'
    | 'internalTransferPending'
    | 'invoiceDeduction'
    | 'invoiceDeductionPending'
    | 'manualCorrectionPending'
    | 'manuallyCorrected'
    | 'matchedStatement'
    | 'matchedStatementPending'
    | 'merchantPayin'
    | 'merchantPayinPending'
    | 'merchantPayinReversed'
    | 'merchantPayinReversedPending'
    | 'miscCost'
    | 'miscCostPending'
    | 'paymentCost'
    | 'paymentCostPending'
    | 'pending'
    | 'pendingApproval'
    | 'pendingExecution'
    | 'received'
    | 'refundPending'
    | 'refundReversalPending'
    | 'refundReversed'
    | 'refunded'
    | 'refundedExternally'
    | 'refused'
    | 'rejected'
    | 'reserveAdjustment'
    | 'reserveAdjustmentPending'
    | 'returned'
    | 'reversalReceived'
    | 'reversed'
    | 'secondChargeback'
    | 'secondChargebackPending'
    | 'undefined'
  tracingData?: UKFpsTracingData | USAchTracingData
  trackingData?: ConfirmationTrackingData | EstimationTrackingData | InternalReviewTrackingData
  transactionId?: string
  type?: 'accounting' | 'tracing' | 'tracking'
  updateDate?: string
  valueDate?: string
}
type ExecutionDate = { date?: string; timezone?: string }
type NetworkReason = {
  code?: string
  description?: string
  namespace?:
    | 'iso8583ResponseCode'
    | 'ukFpsRejectionCode'
    | 'ukFpsReturnReasonCode'
    | 'usAchCorrectionReasonCode'
    | 'usAchReturnReasonCode'
}
type TransferReview = {
  numberOfApprovalsRequired?: number
  scaOnApproval?: 'completed' | 'notApplicable' | 'required'
}
type TransactionRuleReference = {
  description?: string
  id?: string
  outcomeType?: string
  reference?: string
  score?: number
}
type TransactionRuleSource = { id?: string; type?: string }
type TransactionEventViolation = {
  reason?: string
  transactionRule?: TransactionRuleReference
  transactionRuleSource?: TransactionRuleSource
}
type TransactionRulesResult = {
  advice?: string
  allHardBlockRulesPassed?: boolean
  score?: number
  triggeredTransactionRules?: TransactionEventViolation[]
}
type FundingInstrument = {
  cardIdentification?: CardIdentification
  networkPaymentReference?: string
  reference?: string
  sourceOfFunds?: 'DEBIT' | 'DEPOSIT_ACCOUNT'
}
type UltimatePartyIdentification = {
  address?: Address
  dateOfBirth?: string
  email?: string
  firstName?: string
  fullName?: string
  fundingInstrument?: FundingInstrument
  lastName?: string
  reference?: string
  type?: 'individual' | 'organization' | 'unknown'
  url?: string
}
type TransferData = {
  accountHolder?: ResourceReference
  amount: Amount
  balanceAccount?: ResourceReference
  balancePlatform?: string
  balances?: BalanceMutation[]
  category:
    | 'bank'
    | 'card'
    | 'grants'
    | 'interest'
    | 'internal'
    | 'issuedCard'
    | 'platformPayment'
    | 'topUp'
  categoryData?: BankCategoryData | InternalCategoryData | IssuedCard | PlatformPayment
  counterparty?: TransferNotificationCounterParty
  createdAt?: string
  creationDate?: string
  description?: string
  directDebitInformation?: DirectDebitInformation
  direction?: 'incoming' | 'outgoing'
  eventId?: string
  events?: TransferEvent[]
  executionDate?: ExecutionDate
  externalReason?: ExternalReason
  id?: string
  networkReason?: NetworkReason
  paymentInstrument?: PaymentInstrument
  reason?:
    | 'accountHierarchyNotActive'
    | 'amountLimitExceeded'
    | 'approvalExpired'
    | 'approved'
    | 'avsDeclined'
    | 'balanceAccountTemporarilyBlockedByTransactionRule'
    | 'blockCard'
    | 'callReferral'
    | 'cancelled'
    | 'captureCard'
    | 'cardExpired'
    | 'cardholderAuthenticationRequired'
    | 'cashbackAmountExceedsLimit'
    | 'cavvDeclined'
    | 'contactlessFallback'
    | 'contactlessLimitReached'
    | 'counterpartyAccountBlocked'
    | 'counterpartyAccountClosed'
    | 'counterpartyAccountNotFound'
    | 'counterpartyAddressRequired'
    | 'counterpartyBankTimedOut'
    | 'counterpartyBankUnavailable'
    | 'cryptographicFailure'
    | 'cvcDeclined'
    | 'declined'
    | 'declinedByBapValidation'
    | 'declinedByTransactionRule'
    | 'declinedNonGeneric'
    | 'directDebitNotSupported'
    | 'doNotHonor'
    | 'domesticDebitTransactionNotAllowed'
    | 'duplicateTransmissionDetected'
    | 'error'
    | 'formatError'
    | 'fraud'
    | 'fraudCancelled'
    | 'honorWithId'
    | 'internalTimeout'
    | 'invalidAccount'
    | 'invalidAmount'
    | 'invalidAuthorizationLifeCycle'
    | 'invalidCard'
    | 'invalidExpiryDate'
    | 'invalidFromAccount'
    | 'invalidIssuer'
    | 'invalidMerchant'
    | 'invalidPin'
    | 'invalidToAccount'
    | 'invalidTransaction'
    | 'issuerSuspectedFraud'
    | 'lostCard'
    | 'mobilePinRequired'
    | 'noCheckingAccount'
    | 'noSavingsAccount'
    | 'not3dAuthenticated'
    | 'notEnoughBalance'
    | 'notSubmitted'
    | 'notSupported'
    | 'partiallyApproved'
    | 'pending'
    | 'pendingApproval'
    | 'pendingExecution'
    | 'pinNotChanged'
    | 'pinRequired'
    | 'pinTriesExceeded'
    | 'pinValidationNotPossible'
    | 'purchaseAmountOnlyNoCashBack'
    | 'refusedByCounterpartyBank'
    | 'refusedByCustomer'
    | 'restrictedCard'
    | 'revocationOfAuth'
    | 'routeNotFound'
    | 'scaAuthenticationRequired'
    | 'scaFailed'
    | 'schemeAdvice'
    | 'securityViolation'
    | 'shopperCancelled'
    | 'stolenCard'
    | 'threedsDynamicLinkingMismatch'
    | 'transactionNotPermitted'
    | 'transferInstrumentDoesNotExist'
    | 'unableToRouteTransaction'
    | 'unknown'
    | 'withdrawalAmountExceeded'
    | 'withdrawalCountExceeded'
  reference?: string
  referenceForBeneficiary?: string
  review?: TransferReview
  sequenceNumber?: number
  status:
    | 'adviceAuthAdjustmentAuthorised'
    | 'adviceAuthAdjustmentRefused'
    | 'adviceAuthorised'
    | 'adviceRefused'
    | 'approvalPending'
    | 'atmWithdrawal'
    | 'atmWithdrawalReversalPending'
    | 'atmWithdrawalReversed'
    | 'authAdjustmentAuthorised'
    | 'authAdjustmentError'
    | 'authAdjustmentRefused'
    | 'authorised'
    | 'bankTransfer'
    | 'bankTransferPending'
    | 'booked'
    | 'bookingPending'
    | 'cancelled'
    | 'capturePending'
    | 'captureReversalPending'
    | 'captureReversed'
    | 'captured'
    | 'capturedExternally'
    | 'chargeback'
    | 'chargebackExternally'
    | 'chargebackPending'
    | 'chargebackReversalPending'
    | 'chargebackReversed'
    | 'credited'
    | 'depositCorrection'
    | 'depositCorrectionPending'
    | 'dispute'
    | 'disputeClosed'
    | 'disputeExpired'
    | 'disputeNeedsReview'
    | 'error'
    | 'expired'
    | 'failed'
    | 'fee'
    | 'feePending'
    | 'interchangeAdjusted'
    | 'internalTransfer'
    | 'internalTransferPending'
    | 'invoiceDeduction'
    | 'invoiceDeductionPending'
    | 'manualCorrectionPending'
    | 'manuallyCorrected'
    | 'matchedStatement'
    | 'matchedStatementPending'
    | 'merchantPayin'
    | 'merchantPayinPending'
    | 'merchantPayinReversed'
    | 'merchantPayinReversedPending'
    | 'miscCost'
    | 'miscCostPending'
    | 'paymentCost'
    | 'paymentCostPending'
    | 'pending'
    | 'pendingApproval'
    | 'pendingExecution'
    | 'received'
    | 'refundPending'
    | 'refundReversalPending'
    | 'refundReversed'
    | 'refunded'
    | 'refundedExternally'
    | 'refused'
    | 'rejected'
    | 'reserveAdjustment'
    | 'reserveAdjustmentPending'
    | 'returned'
    | 'reversalReceived'
    | 'reversed'
    | 'secondChargeback'
    | 'secondChargebackPending'
    | 'undefined'
  tracing?: UKFpsTracingData | USAchTracingData
  tracking?: ConfirmationTrackingData | EstimationTrackingData | InternalReviewTrackingData
  transactionRulesResult?: TransactionRulesResult
  type?:
    | 'payment'
    | 'capture'
    | 'captureReversal'
    | 'refund'
    | 'refundReversal'
    | 'chargeback'
    | 'chargebackCorrection'
    | 'chargebackReversal'
    | 'chargebackReversalCorrection'
    | 'secondChargeback'
    | 'secondChargebackCorrection'
    | 'atmWithdrawal'
    | 'atmWithdrawalReversal'
    | 'internalTransfer'
    | 'internalDirectDebit'
    | 'manualCorrection'
    | 'invoiceDeduction'
    | 'depositCorrection'
    | 'reserveAdjustment'
    | 'bankTransfer'
    | 'bankDirectDebit'
    | 'cardTransfer'
    | 'miscCost'
    | 'paymentCost'
    | 'fee'
    | 'leftover'
    | 'grant'
    | 'capitalFundsCollection'
    | 'cashOutInstruction'
    | 'cashoutFee'
    | 'cashoutRepayment'
    | 'cashoutFunding'
    | 'repayment'
    | 'installment'
    | 'installmentReversal'
    | 'balanceAdjustment'
    | 'balanceRollover'
    | 'balanceMigration'
    | 'interestPayout'
    | 'fxSell'
    | 'fxBuy'
  ultimateParty?: UltimatePartyIdentification
  updatedAt?: string
}
type FindTransfersResponse = { _links?: Links; data?: TransferData[] }
type RoutingDetails = {
  detail?: string
  errorCode?: string
  priority?: 'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'
  title?: string
}
type TransferServiceRestServiceError = {
  detail: string
  errorCode: string
  instance?: string
  invalidFields?: InvalidField[]
  requestId?: string
  response?: JSONObject
  routingDetails?: RoutingDetails[]
  status: number
  title: string
  type: string
}
type CounterpartyInfoV3 = {
  balanceAccountId?: string
  bankAccount?: BankAccountV3
  card?: Card
  transferInstrumentId?: string
}
type TransferRequestReview = { numberOfApprovalsRequired?: number; scaOnApproval?: boolean }
type TransferInfo = {
  amount: Amount
  balanceAccountId?: string
  category: 'bank' | 'card' | 'internal' | 'issuedCard' | 'platformPayment' | 'topUp'
  counterparty: CounterpartyInfoV3
  description?: string
  executionDate?: ExecutionDate
  paymentInstrumentId?: string
  priorities?: ('crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire')[]
  priority?: 'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'
  reference?: string
  referenceForBeneficiary?: string
  review?: TransferRequestReview
  type?: 'bankTransfer' | 'internalTransfer' | 'internalDirectDebit'
  ultimateParty?: UltimatePartyIdentification
}
type NameLocation = {
  city?: string
  country?: string
  countryOfOrigin?: string
  name?: string
  rawData?: string
  state?: string
}
type MerchantData = {
  acquirerId?: string
  mcc?: string
  merchantId?: string
  nameLocation?: NameLocation
  postalCode?: string
}
type CounterpartyV3 = {
  balanceAccountId?: string
  bankAccount?: BankAccountV3
  card?: Card
  merchant?: MerchantData
  transferInstrumentId?: string
}
type Transfer = {
  accountHolder?: ResourceReference
  amount: Amount
  balanceAccount?: ResourceReference
  category:
    | 'bank'
    | 'card'
    | 'grants'
    | 'interest'
    | 'internal'
    | 'issuedCard'
    | 'platformPayment'
    | 'topUp'
  categoryData?: BankCategoryData | InternalCategoryData | IssuedCard | PlatformPayment
  counterparty: CounterpartyV3
  createdAt?: string
  creationDate?: string
  description?: string
  directDebitInformation?: DirectDebitInformation
  direction?: 'incoming' | 'outgoing'
  executionDate?: ExecutionDate
  id?: string
  paymentInstrument?: PaymentInstrument
  reason?:
    | 'accountHierarchyNotActive'
    | 'amountLimitExceeded'
    | 'approvalExpired'
    | 'approved'
    | 'avsDeclined'
    | 'balanceAccountTemporarilyBlockedByTransactionRule'
    | 'blockCard'
    | 'callReferral'
    | 'cancelled'
    | 'captureCard'
    | 'cardExpired'
    | 'cardholderAuthenticationRequired'
    | 'cashbackAmountExceedsLimit'
    | 'cavvDeclined'
    | 'contactlessFallback'
    | 'contactlessLimitReached'
    | 'counterpartyAccountBlocked'
    | 'counterpartyAccountClosed'
    | 'counterpartyAccountNotFound'
    | 'counterpartyAddressRequired'
    | 'counterpartyBankTimedOut'
    | 'counterpartyBankUnavailable'
    | 'cryptographicFailure'
    | 'cvcDeclined'
    | 'declined'
    | 'declinedByBapValidation'
    | 'declinedByTransactionRule'
    | 'declinedNonGeneric'
    | 'directDebitNotSupported'
    | 'doNotHonor'
    | 'domesticDebitTransactionNotAllowed'
    | 'duplicateTransmissionDetected'
    | 'error'
    | 'formatError'
    | 'fraud'
    | 'fraudCancelled'
    | 'honorWithId'
    | 'internalTimeout'
    | 'invalidAccount'
    | 'invalidAmount'
    | 'invalidAuthorizationLifeCycle'
    | 'invalidCard'
    | 'invalidExpiryDate'
    | 'invalidFromAccount'
    | 'invalidIssuer'
    | 'invalidMerchant'
    | 'invalidPin'
    | 'invalidToAccount'
    | 'invalidTransaction'
    | 'issuerSuspectedFraud'
    | 'lostCard'
    | 'mobilePinRequired'
    | 'noCheckingAccount'
    | 'noSavingsAccount'
    | 'not3dAuthenticated'
    | 'notEnoughBalance'
    | 'notSubmitted'
    | 'notSupported'
    | 'partiallyApproved'
    | 'pending'
    | 'pendingApproval'
    | 'pendingExecution'
    | 'pinNotChanged'
    | 'pinRequired'
    | 'pinTriesExceeded'
    | 'pinValidationNotPossible'
    | 'purchaseAmountOnlyNoCashBack'
    | 'refusedByCounterpartyBank'
    | 'refusedByCustomer'
    | 'restrictedCard'
    | 'revocationOfAuth'
    | 'routeNotFound'
    | 'scaAuthenticationRequired'
    | 'scaFailed'
    | 'schemeAdvice'
    | 'securityViolation'
    | 'shopperCancelled'
    | 'stolenCard'
    | 'threedsDynamicLinkingMismatch'
    | 'transactionNotPermitted'
    | 'transferInstrumentDoesNotExist'
    | 'unableToRouteTransaction'
    | 'unknown'
    | 'withdrawalAmountExceeded'
    | 'withdrawalCountExceeded'
  reference?: string
  referenceForBeneficiary?: string
  review?: TransferReview
  status:
    | 'adviceAuthAdjustmentAuthorised'
    | 'adviceAuthAdjustmentRefused'
    | 'adviceAuthorised'
    | 'adviceRefused'
    | 'approvalPending'
    | 'atmWithdrawal'
    | 'atmWithdrawalReversalPending'
    | 'atmWithdrawalReversed'
    | 'authAdjustmentAuthorised'
    | 'authAdjustmentError'
    | 'authAdjustmentRefused'
    | 'authorised'
    | 'bankTransfer'
    | 'bankTransferPending'
    | 'booked'
    | 'bookingPending'
    | 'cancelled'
    | 'capturePending'
    | 'captureReversalPending'
    | 'captureReversed'
    | 'captured'
    | 'capturedExternally'
    | 'chargeback'
    | 'chargebackExternally'
    | 'chargebackPending'
    | 'chargebackReversalPending'
    | 'chargebackReversed'
    | 'credited'
    | 'depositCorrection'
    | 'depositCorrectionPending'
    | 'dispute'
    | 'disputeClosed'
    | 'disputeExpired'
    | 'disputeNeedsReview'
    | 'error'
    | 'expired'
    | 'failed'
    | 'fee'
    | 'feePending'
    | 'interchangeAdjusted'
    | 'internalTransfer'
    | 'internalTransferPending'
    | 'invoiceDeduction'
    | 'invoiceDeductionPending'
    | 'manualCorrectionPending'
    | 'manuallyCorrected'
    | 'matchedStatement'
    | 'matchedStatementPending'
    | 'merchantPayin'
    | 'merchantPayinPending'
    | 'merchantPayinReversed'
    | 'merchantPayinReversedPending'
    | 'miscCost'
    | 'miscCostPending'
    | 'paymentCost'
    | 'paymentCostPending'
    | 'pending'
    | 'pendingApproval'
    | 'pendingExecution'
    | 'received'
    | 'refundPending'
    | 'refundReversalPending'
    | 'refundReversed'
    | 'refunded'
    | 'refundedExternally'
    | 'refused'
    | 'rejected'
    | 'reserveAdjustment'
    | 'reserveAdjustmentPending'
    | 'returned'
    | 'reversalReceived'
    | 'reversed'
    | 'secondChargeback'
    | 'secondChargebackPending'
    | 'undefined'
  type?:
    | 'payment'
    | 'capture'
    | 'captureReversal'
    | 'refund'
    | 'refundReversal'
    | 'chargeback'
    | 'chargebackCorrection'
    | 'chargebackReversal'
    | 'chargebackReversalCorrection'
    | 'secondChargeback'
    | 'secondChargebackCorrection'
    | 'atmWithdrawal'
    | 'atmWithdrawalReversal'
    | 'internalTransfer'
    | 'internalDirectDebit'
    | 'manualCorrection'
    | 'invoiceDeduction'
    | 'depositCorrection'
    | 'reserveAdjustment'
    | 'bankTransfer'
    | 'bankDirectDebit'
    | 'cardTransfer'
    | 'miscCost'
    | 'paymentCost'
    | 'fee'
    | 'leftover'
    | 'grant'
    | 'capitalFundsCollection'
    | 'cashOutInstruction'
    | 'cashoutFee'
    | 'cashoutRepayment'
    | 'cashoutFunding'
    | 'repayment'
    | 'installment'
    | 'installmentReversal'
    | 'balanceAdjustment'
    | 'balanceRollover'
    | 'balanceMigration'
    | 'interestPayout'
    | 'fxSell'
    | 'fxBuy'
  ultimateParty?: UltimatePartyIdentification
}
type ServiceError = {
  errorCode?: string
  errorType?: string
  message?: string
  pspReference?: string
  status?: number
}
type ApproveTransfersRequest = { transferIds?: string[] }
type CancelTransfersRequest = { transferIds?: string[] }
type ReturnTransferRequest = { amount: Amount; reference?: string }
type ReturnTransferResponse = {
  id?: string
  reference?: string
  status?: 'Authorised' | 'Declined'
  transferId?: string
}
type CashOutInfoCounterparty = { transferInstrumentId?: string }
type CashOutInfo = {
  amount: Amount
  counterparty?: CashOutInfoCounterparty
  description?: string
  fee?: Fee
  id?: string
  instructingBalanceAccountId: string
  referenceForBeneficiary?: string
  transferInstrumentId?: string
}
type CashOutTransfer = { amount: Amount; id: string; type: 'cashoutRepayment' | 'cashoutFee' }
type CashOut = {
  amount: Amount
  counterparty?: CashOutInfoCounterparty
  description?: string
  fee?: Fee
  id: string
  instructingBalanceAccountId: string
  referenceForBeneficiary?: string
  transferInstrumentId?: string
  transfers: CashOutTransfer[]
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
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/grants': {
      $get:
        | {
            input: { query: { counterpartyAccountHolderId?: string } }
            output: CapitalGrants
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { counterpartyAccountHolderId?: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { counterpartyAccountHolderId?: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { counterpartyAccountHolderId?: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { counterpartyAccountHolderId?: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { counterpartyAccountHolderId?: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { counterpartyAccountHolderId?: string } }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CapitalGrantInfo }
            output: CapitalGrant
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CapitalGrantInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CapitalGrantInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CapitalGrantInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CapitalGrantInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CapitalGrantInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CapitalGrantInfo }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/grants/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: CapitalGrant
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
            status: 404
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
    '/transactions': {
      $get:
        | {
            input: {
              query: {
                balancePlatform?: string
                paymentInstrumentId?: string
                accountHolderId?: string
                balanceAccountId?: string
                cursor?: string
                createdSince: string
                createdUntil: string
                sortOrder?: 'asc' | 'desc'
                limit?: unknown
              }
            }
            output: TransactionSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                balancePlatform?: string
                paymentInstrumentId?: string
                accountHolderId?: string
                balanceAccountId?: string
                cursor?: string
                createdSince: string
                createdUntil: string
                sortOrder?: 'asc' | 'desc'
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
                balancePlatform?: string
                paymentInstrumentId?: string
                accountHolderId?: string
                balanceAccountId?: string
                cursor?: string
                createdSince: string
                createdUntil: string
                sortOrder?: 'asc' | 'desc'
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
                balancePlatform?: string
                paymentInstrumentId?: string
                accountHolderId?: string
                balanceAccountId?: string
                cursor?: string
                createdSince: string
                createdUntil: string
                sortOrder?: 'asc' | 'desc'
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
                balancePlatform?: string
                paymentInstrumentId?: string
                accountHolderId?: string
                balanceAccountId?: string
                cursor?: string
                createdSince: string
                createdUntil: string
                sortOrder?: 'asc' | 'desc'
                limit?: unknown
              }
            }
            output: RestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transactions/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: Transaction
            outputFormat: 'json'
            status: 200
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
    '/transfers': {
      $get:
        | {
            input: {
              query: {
                balancePlatform?: string
                accountHolderId?: string
                balanceAccountId?: string
                paymentInstrumentId?: string
                reference?: string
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
                createdSince: string
                createdUntil: string
                sortOrder?: 'asc' | 'desc'
                cursor?: string
                limit?: unknown
              }
            }
            output: FindTransfersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                balancePlatform?: string
                accountHolderId?: string
                balanceAccountId?: string
                paymentInstrumentId?: string
                reference?: string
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
                createdSince: string
                createdUntil: string
                sortOrder?: 'asc' | 'desc'
                cursor?: string
                limit?: unknown
              }
            }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                balancePlatform?: string
                accountHolderId?: string
                balanceAccountId?: string
                paymentInstrumentId?: string
                reference?: string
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
                createdSince: string
                createdUntil: string
                sortOrder?: 'asc' | 'desc'
                cursor?: string
                limit?: unknown
              }
            }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                balancePlatform?: string
                accountHolderId?: string
                balanceAccountId?: string
                paymentInstrumentId?: string
                reference?: string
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
                createdSince: string
                createdUntil: string
                sortOrder?: 'asc' | 'desc'
                cursor?: string
                limit?: unknown
              }
            }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                balancePlatform?: string
                accountHolderId?: string
                balanceAccountId?: string
                paymentInstrumentId?: string
                reference?: string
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
                createdSince: string
                createdUntil: string
                sortOrder?: 'asc' | 'desc'
                cursor?: string
                limit?: unknown
              }
            }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string; 'WWW-Authenticate'?: string } } & {
              json: TransferInfo
            }
            output: Transfer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string; 'WWW-Authenticate'?: string } } & {
              json: TransferInfo
            }
            output: Transfer
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { header: { 'Idempotency-Key'?: string; 'WWW-Authenticate'?: string } } & {
              json: TransferInfo
            }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string; 'WWW-Authenticate'?: string } } & {
              json: TransferInfo
            }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string; 'WWW-Authenticate'?: string } } & {
              json: TransferInfo
            }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string; 'WWW-Authenticate'?: string } } & {
              json: TransferInfo
            }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transfers/approve': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string; 'WWW-Authenticate'?: string } } & {
              json: ApproveTransfersRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string; 'WWW-Authenticate'?: string } } & {
              json: ApproveTransfersRequest
            }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string; 'WWW-Authenticate'?: string } } & {
              json: ApproveTransfersRequest
            }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string; 'WWW-Authenticate'?: string } } & {
              json: ApproveTransfersRequest
            }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string; 'WWW-Authenticate'?: string } } & {
              json: ApproveTransfersRequest
            }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transfers/cancel': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CancelTransfersRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CancelTransfersRequest }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CancelTransfersRequest }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CancelTransfersRequest }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CancelTransfersRequest }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transfers/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: TransferData
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transfers/:transferId/returns': {
      $post:
        | {
            input: { param: { transferId: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: ReturnTransferRequest }
            output: ReturnTransferResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { transferId: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: ReturnTransferRequest }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { transferId: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: ReturnTransferRequest }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { transferId: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: ReturnTransferRequest }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { transferId: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: ReturnTransferRequest }
            output: TransferServiceRestServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/cashouts': {
      $post:
        | { input: { json: CashOutInfo }; output: CashOut; outputFormat: 'json'; status: 200 }
        | {
            input: { json: CashOutInfo }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CashOutInfo }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CashOutInfo }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CashOutInfo }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: CashOutInfo }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: CashOutInfo }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: CashOutInfo }
            output: DefaultErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
