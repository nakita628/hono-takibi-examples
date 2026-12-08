type AuthenticationData = {
  clientId?: string
  refreshToken?: string
  nonce?: bigint
  grantType?: 'AccessToken'
  clientSecret?: string
}
type AccessToken = {
  businessId?: bigint
  apiApplicationId?: bigint
  expiry?: string
  permissions?: string[]
  accessToken?: string
}
type ApiError = { code?: bigint; message?: string }
type Currency = { code?: string; description?: string }
type Account = {
  ican?: bigint
  name?: string
  colour?: string
  currency?: Currency
  balance?: bigint
  status?: 'LIVE' | 'BREXIT_MIGRATED'
  cbic?: string
  ciban?: string
  cnsc?: string
  ccan?: string
  defaultAccount?: boolean
  directDebitsAllowed?: boolean
  fopOnly?: boolean
}
type NewAccount = { accountName?: string; currency?: 'EUR' | 'GBP'; acceptFeesAndCharges?: boolean }
type LocalDetails = { nsc?: string; accountNumber?: string; bic?: string; iban?: string }
type InternationalDetails = {
  status?: 'NONE' | 'REQUESTED' | 'LIVE'
  swiftCode?: string
  iban?: string
}
type AccountDetails = { localDetails?: LocalDetails; internationalDetails?: InternationalDetails }
type AccountV2 = {
  ican?: bigint
  name?: string
  currency?: string
  balance?: bigint
  status?: 'LIVE' | 'BREXIT_MIGRATED'
  accountDetails?: AccountDetails
  defaultAccount?: boolean
  directDebitsAllowed?: boolean
  fopOnly?: boolean
}
type ApiErrorV2 = { code?: bigint; message?: string }
type AccountConfiguration = { accountName?: string }
type Activity = {
  id?: bigint
  userId?: bigint
  type?:
    | 'PAYMENT_MADE'
    | 'PAYMENT_RECEIVED'
    | 'MANUAL_WITHDRAWAL'
    | 'EDIT_CARAPIN'
    | 'EDIT_PASSWORD'
    | 'USER_CREATED'
    | 'FUNDING_SOURCE_ADDED'
    | 'FUNDING_SOURCE_VALIDATED'
    | 'LODGEMENT_RECEIVED'
    | 'RESET_PASSWORD'
    | 'RESET_CARAPIN'
    | 'LOGIN_FAILED'
    | 'LOGIN_SUCCESS'
    | 'ACCOUNT_CREATED'
    | 'INTERNAL_TRANSFER_MADE'
    | 'PAYMENT_REQUEST_SENT'
    | 'PAYMENT_REQUEST_RECEIVED'
    | 'EDIT_ACCOUNT_NAME'
    | 'SETTING_ENABLED'
    | 'SETTING_DISABLED'
    | 'PASSWORD_LOCKED'
    | 'CARAPIN_LOCKED'
    | 'NATIVE_APPLICATION_REGISTRATION_LOCKED'
    | 'NATIVE_APPLICATION_USER_STATUS_CHANGED'
    | 'PAYMENT_ACKNOWLEDGED'
    | 'WITHDRAWAL_RETURNED'
    | 'LODGEMENT_REVERSED'
    | 'LODGEMENT_SUSPENDED_INCF_MAX_CPL'
    | 'VERIFICATION_EVIDENCE_SUBMITTED'
    | 'ANONYMOUS_PAYMENT_RECEIVED'
    | 'INCREASE_CVL'
    | 'PENDING_PAYMENT_RETURNED'
    | 'PAYMENT_FAILED_BASIC_USER_CP_LIMIT_EXCEEDED'
    | 'ANONYMOUS_PAYMENT_FAILED_BASIC_USER_CP_LIMIT_EXCEEDED'
    | 'UPLOAD_PROFILE_PICTURE'
    | 'EDIT_USER_EMAIL_ADDRESS'
    | 'TOTP_AUTHENTICATOR_TOKEN_LOCKED'
    | 'FX_INTERNAL_TRANSFER_MADE'
    | 'PAYMENT_REQUEST_SAVED'
    | 'CARD_TOP_UP'
    | 'ACCOUNT_CREATED_BY_PAYMENT'
    | 'PAYMENT_REQUEST_PAYMENT_RECEIVED'
    | 'LODGEMENT_SUSPENDED_BASIC_EXPIRY_REACHED'
    | 'LODGEMENT_SUSPENDED_USER_SANCTIONED'
    | 'PERSONAL_EMAIL_VERIFIED'
    | 'ACCOUNT_CREATED_BY_CARD'
    | 'CARD_PAYMENT_POS_CONTACT_DEBIT'
    | 'CARD_PAYMENT_POS_CONTACTLESS_DEBIT'
    | 'CARD_PAYMENT_ECOMMERCE_DEBIT'
    | 'CARD_PAYMENT_ATM_DEBIT'
    | 'CARD_PAYMENT_DECLINED'
    | 'CARD_PAYMENT_CARD_BLOCKED'
    | 'CARD_PAYMENT_CARD_NOT_ACTIVATED'
    | 'CARD_PAYMENT_REFUND'
    | 'CARD_PAYMENT_AUTH_REVERSAL'
    | 'CARD_PAYMENT_FINANCIAL_REVERSAL'
    | 'CARD_PAYMENT_FINANCIAL_DIFFERENT_AMOUNT'
    | 'CARD_MESSAGE_CHANGE_PIN'
    | 'CARD_CREATED'
    | 'CARD_ACTIVATED'
    | 'CARD_BLOCKED'
    | 'CARD_UNBLOCKED'
    | 'ARCHIVE_FUNDING_SOURCE'
    | 'INTERACTION_MESSAGE_RECEIVED'
    | 'BUSINESS_API_APPLICATION_CREATED'
    | 'BUSINESS_API_APPLICATION_DELETED'
    | 'BUSINESS_MOBILE_APPLICATION_CREATED'
    | 'BUSINESS_USER_DISABLED'
    | 'BUSINESS_MOBILE_APPLICATION_DELETED'
    | 'ANONYMOUS_PAYMENT_REQUEST_PAYMENT_RECEIVED'
    | 'SCAAA_PING'
    | 'BUSINESS_ADDITIONAL_USER_CREATED'
    | 'BUSINESS_BATCH_REQUEST_CANCELLED'
    | 'BUSINESS_BATCH_REQUEST_SUBMITTED'
    | 'BUSINESS_BATCH_REQUEST_COMPLETED'
    | 'BUSINESS_BATCH_REQUEST_SCAAA_SENT'
    | 'BUSINESS_BATCH_REQUEST_APPROVED'
    | 'BUSINESS_BATCH_REQUEST_REJECTED'
    | 'CARD_LINKED_ACCOUNTS_UPDATED'
    | 'DIRECT_DEBIT_MANDATE_CREATED'
    | 'DIRECT_DEBIT_MANDATE_COMPLETE'
    | 'DIRECT_DEBIT_MANDATE_DISALLOWED_BY_ACCOUNT'
    | 'DIRECT_DEBIT_CREATED'
    | 'DIRECT_DEBIT_CREATED_INSUFFICIENT_FUNDS_AT_PRESENT'
    | 'DIRECT_DEBIT_COLLECTED'
    | 'DIRECT_DEBIT_UNPAID_INSUFFICIENT_FUNDS'
    | 'STAFF_DIRECT_DEBIT_MANDATE_CANCELLED'
    | 'STAFF_DIRECT_DEBIT_MANDATE_REJECTED'
    | 'STAFF_DIRECT_DEBIT_REJECTED'
    | 'BUSINESS_CREATED'
    | 'ACCOUNT_DIRECT_DEBITS_ENABLED'
    | 'ACCOUNT_DIRECT_DEBITS_DISABLED'
    | 'DIRECT_DEBIT_MANDATE_CANCELLED'
    | 'DIRECT_DEBIT_MANDATE_UPDATED'
    | 'DIRECT_DEBIT_REJECTED'
    | 'DIRECT_DEBIT_REFUND'
    | 'LOGIN_APPROVAL_REQUESTED'
    | 'NEW_PAYEE_APPROVAL_REQUESTED'
    | 'APPROVAL_REQUEST_REJECTED'
    | 'NEW_USER_APPROVAL_REQUESTED'
    | 'PAYMENT_REQUEST_PAYMENT_AUTHORISED'
    | 'PAYMENT_REQUEST_PAYMENT_PAID'
    | 'BUSINESS_API_APPLICATION_UPDATED'
    | 'CARD_PAYMENT_OOB_3DS2_AUTHORISATION_REQUEST'
    | 'CARD_PAYMENT_OOB_3DS2_DECLINED'
    | 'EDIT_USER_ROLE_APPROVAL_REQUESTED'
    | 'BUSINESS_USER_ROLE_CHANGED'
    | 'EXCHANGE_RATE_MONTHLY_REPORT_AVAILABLE'
    | 'DIRECT_DEBIT_CANCELLED'
    | 'DIRECT_DEBIT_REVERSED'
    | 'DIRECT_DEBIT_DISALLOWED_BY_ACCOUNT'
    | 'CARD_REISSUED'
    | 'FX_INTERNATIONAL_WITHDRAWAL_CREATED'
    | 'FX_INTERNATIONAL_WITHDRAWAL_FAILED'
    | 'FUNDING_SOURCE_FAILED'
    | 'STAFF_FUNDING_SOURCE_REJECTED'
    | 'STAFF_BUSINESS_USER_LIVE'
    | 'NEW_BANK_TRANSFER_APPROVAL_REQUESTED'
    | 'EDIT_AUTHORISATION_RULE_APPROVAL_REQUESTED'
    | 'CREATE_AUTHORISATION_RULE_APPROVAL_REQUESTED'
    | 'BUSINESS_SERVICE_FEE'
    | 'BUSINESS_UNCOLLECTED_SERVICE_FEE'
  description?: string
  relatedIp?: string
  dateCreated?: string
}
type RelatedCard = {
  cardId?: bigint
  provider?: string
  alias?: string
  maskedPan?: string
  embossCardName?: string
  embossBusinessName?: string
  expiryDate?: string
}
type FxTrade = {
  buyCurrency?: string
  sellCurrency?: string
  fixedSide?: string
  buyAmount?: bigint
  sellAmount?: bigint
  rate4d?: bigint
  provider?: string
}
type BatchItemDetails = {
  batchPublicUuid?: string
  batchItemPublicUuid?: string
  batchName?: string
  jobNumber?: string
}
type DirectDebitDetails = {
  directDebitUuid?: string
  mandateUUid?: string
  originatorReference?: string
  originatorName?: string
  originatorAlias?: string
  directDebitReference?: string
  originatorLogoUrlSmall?: string
  originatorLogoUrlLarge?: string
  mandateReference?: string
  mandateUuid?: string
}
type ProprietarySchemeDetails = { type?: string; data?: string }[]
type RelatedPartyFireAccount = {
  type?: 'FIRE_ACCOUNT'
  account?: {
    id?: bigint
    alias?: string
    bic?: string
    iban?: string
    nsc?: string
    accountNumber?: string
  }
}
type RelatedPartyExternalAccount = {
  type?: 'EXTERNAL_ACCOUNT'
  account?: {
    id?: bigint
    alias?: string
    nsc?: string
    accountNumber?: string
    bic?: string
    iban?: string
  }
}
type RelatedPartyPayee = {
  type?: 'WITHDRAWAL_ACCOUNT'
  account?: {
    id?: bigint
    alias?: string
    nsc?: string
    accountNumber?: string
    bic?: string
    iban?: string
  }
}
type RelatedPartyCardPayment = {
  type?: 'CARD_MERCHANT' | 'CARD_ATM'
  cardMerchant?: {
    acquirerIdDe32?: string
    additionalAmtDe54?: string
    authCodeDe38?: string
    billAmt?: bigint
    billCcy?: string
    expiryDate?: string
    mccCode?: string
    merchIdDe42?: string
    merchNameDe43?: string
    posDataDe61?: string
    posTermnlDe41?: string
    posDataDe22?: string
    procCode?: string
    respCodeDe39?: string
    retRefNoDe37?: string
    statusCode?: string
    token?: string
    txnAmt4d?: bigint
    txnCcy?: string
    txnCtry?: string
    txnDesc?: string
    txnStatCode?: string
    txnType?: string
    additionalDataDe48?: string
    authorisedByGps?: string
    avsResult?: string
    mtId?: string
    recordDataDe120?: string
    additionalDataDe124?: string
  }
}
type RelatedParty =
  | RelatedPartyFireAccount
  | RelatedPartyExternalAccount
  | RelatedPartyPayee
  | RelatedPartyCardPayment
type Transaction = {
  txnId?: bigint
  refId?: bigint
  ican?: bigint
  currency?: Currency
  amountBeforeCharges?: bigint
  feeAmount?: bigint
  taxAmount?: bigint
  amountAfterCharges?: bigint
  balance?: bigint
  myRef?: string
  yourRef?: string
  date?: string
  paymentRequestPublicCode?: string
  card?: RelatedCard
  type?: string
  dateAcknowledged?: string
  fxTradeDetails?: FxTrade
  batchItemDetails?: BatchItemDetails
  directDebitDetails?: DirectDebitDetails
  proprietarySchemeDetails?: ProprietarySchemeDetails
  relatedParty?: RelatedParty
  eventUuid?: string
}
type ApiErrorV3 = { code?: bigint; message?: string }
type Card = {
  blocked?: boolean
  cardId?: bigint
  dateCreated?: string
  emailAddress?: string
  expiryDate?: string
  firstName?: string
  lastName?: string
  eurIcan?: bigint
  gbpIcan?: bigint
  maskedPan?: string
  provider?: 'MASTERCARD'
  status?: 'LIVE' | 'CREATED_ACTIVE' | 'CREATED_INACTIVE' | 'DEACTIVATED'
  statusReason?: 'LOST_CARD' | 'STOLEN_CARD' | 'CARD_DESTROYED'
  userId?: bigint
}
type NewCard = {
  userId?: bigint
  cardPin?: string
  eurIcan?: bigint
  gbpIcan?: bigint
  addressType?: 'HOME' | 'BUSINESS'
  acceptFeesAndCharges?: boolean
}
type NewCardResponse = {
  cardId?: bigint
  maskedPan?: string
  expiryDate?: string
  status?: 'CREATED_ACTIVE' | 'CREATED_INACTIVE'
}
type OrderDetails = {
  merchantNumber?: string
  orderId?: string
  productId?: string
  customerNumber?: string
  variableReference?: string
  comment1?: string
  comment2?: string
  merchantCustomerIdentification?: string
  deliveryAddressLine1?: string
  deliveryAddressLine2?: string
  deliveryCity?: string
  deliveryPostCode?: string
  deliveryCountry?: string
}
type NewPaymentRequest = {
  currency: 'EUR' | 'GBP'
  type: 'OTHER'
  icanTo: bigint
  amount?: bigint
  myRef: string
  description: string
  maxNumberPayments?: number
  expiry?: string
  returnUrl?: string
  orderDetails?: OrderDetails
  collectFields?: string
  mandatoryFields?: string
  additionalFields?: string
}
type PaymentRequestResponse = { code?: string; type?: 'OTHER' }
type PaymentRequest = {
  code?: string
  type?: string
  direction?: string
  status?: string
  currency?: string
  accountName?: string
  amount?: bigint
  description?: string
  myRef?: string
  dateCreated?: string
  icanTo?: bigint
  orderDetails?: OrderDetails
  countTimesViewedPaymentDetailsPage?: bigint
  countTimesViewedSelectBankPage?: bigint
  countTimesViewedConsentPage?: bigint
  countTimesViewedResponsePage?: bigint
  countTimesConsented?: bigint
  countTimesAuthorised?: bigint
  totalAmountAuthorised?: bigint
  countTimesPaid?: bigint
  totalAmountPaid?: bigint
}
type To = { type?: 'FIRE_ACCOUNT' | 'WITHDRAWAL_ACCOUNT'; account?: RelatedPartyFireAccount }
type Aspsp = {
  aspspUuid?: string
  alias?: string
  logoUrl?: string
  country?: { code?: string; description?: string }
  currency?: { code?: string; description?: string }
  dateCreated?: string
  lastUpdated?: string
}
type PaymentRequestPayment = {
  type?: 'OTHER'
  paymentRequestCode?: string
  transactionType?: 'REFUND_REQUEST' | 'PAYMENT'
  endToEndId?: string
  paymentUuid?: string
  relatedPaymentUuid?: string
  status?:
    | 'AWAITING_AUTHORISATION'
    | 'AUTHORISED'
    | 'AWAITING_MULTI_AUTHORISATION'
    | 'NOT_AUTHORISED'
    | 'SETTLED'
    | 'REJECTED'
    | 'ACCEPTED'
    | 'RECEIVED'
    | 'FUNDS_CONFIRMED'
  reason?: string
  amountBeforeCharges?: bigint
  feeAmount?: bigint
  amountAfterCharges?: bigint
  currency?: Currency
  myRef?: string
  description?: string
  returnUrl?: string
  webhookUrl?: string
  relatedAccountTxnId?: bigint
  relatedPayeeId?: bigint
  dateFundsReceived?: string
  dateCreated?: string
  lastUpdated?: string
  orderDetails?: OrderDetails
  to?: To
  bank?: Aspsp
  domesticPaymentId?: string
  allowFopReceipt?: boolean
}
type PaymentRequestReport = { currency?: string; amount?: bigint; numberOfTimes?: bigint }
type PaymentRequestSummary = {
  accountName?: string
  amount?: bigint
  code?: string
  currency?: string
  dateCreated?: string
  description?: string
  direction?: string
  icanTo?: bigint
  maxNumberPayments?: bigint
  myRef?: string
  orderDetails?: OrderDetails
  status?:
    | 'AWAITING_AUTHORISATION'
    | 'AUTHORISED'
    | 'AWAITING_MULTI_AUTHORISATION'
    | 'NOT_AUTHORISED'
    | 'SETTLED'
    | 'REJECTED'
    | 'ACCEPTED'
    | 'RECEIVED'
    | 'FUNDS_CONFIRMED'
  type?:
    | 'OTHER'
    | 'DIRECT'
    | 'SHAREABLE'
    | 'PARTY_TO_PARTY'
    | 'BILL_PAYMENT'
    | 'ECOMMERCE_GOODS'
    | 'ECOMMERCE_SERVICES'
}
type PaymentRequestsSent = {
  total?: bigint
  dateRangeTo?: bigint
  paymentRequests?: PaymentRequestSummary[]
}
type Country = { code?: string; description?: string }
type BusinessAddress = { type?: string; address1?: string; city?: string; country?: Country }
type Sender = { type?: string; name?: string; businessAddress?: BusinessAddress }
type PublicPaymentRequest = {
  code?: string
  pisp?: string
  status?: string
  currency?: Currency
  amount?: bigint
  description?: string
  dateCreated?: string
  mandatoryFields?: string
  sender?: Sender
}
type FxRate = {
  provider?: string
  buyCurrency?: string
  sellCurrency?: string
  fixedSide?: string
  buyAmount?: bigint
  sellAmount?: bigint
  rate4d?: bigint
}
type Service = { type?: string; service?: string }
type ServiceGroup = { type?: string; description?: string }
type Level = Service | ServiceGroup
type Limit = {
  limitType?:
    | 'STATIC_MONETARY'
    | 'STATIC_COUNT'
    | 'DAILY_MONETARY'
    | 'DAILY_COUNT'
    | 'TOTAL_MONETARY'
    | 'TOTAL_COUNT'
  level?: Level
  country?: Country
  currency?: Currency
  value?: bigint
  remainingValue?: bigint
}
type Item = {
  batchItemUuid?: string
  status?: 'SUBMITTED' | 'REMOVED' | 'SUCCEEDED' | 'FAILED'
  result?: { code?: bigint; message?: string }
  dateCreated?: string
  lastUpdated?: string
  iban?: string
  accountName?: string
  accountHolderName?: string
}
type NewPayeesBatch = { total?: bigint; items?: Item[] }
type MobileApplication = {
  businessUserId?: bigint
  mobileApplicationId?: bigint
  clientID?: string
  status?: 'LIVE' | 'CLOSED' | 'LOCKED' | 'SMS_SENT'
  deviceName?: 'iPhone' | 'Android' | 'Other'
  OS?: 'Android' | 'IOS' | 'OTHER'
  deviceOSVersion?: string
}
type User = {
  id?: bigint
  emailAddress?: string
  firstName?: string
  lastName?: string
  mobileNumber?: string
  role?:
    | 'ADMIN'
    | 'FULL_USER'
    | 'PAYMENT_ONLY_USER'
    | 'PAYEE_MANAGEMENT'
    | 'READ_ONLY'
    | 'CARD_ONLY'
  status?: 'LIVE' | 'CLOSED' | 'FROZEN' | 'INVITE_SENT' | 'SMS_CODE_SENT'
  lastlogin?: string
  userCvl?: string
  mobileApplicationDetails?: MobileApplication
}
type Application = {
  applicationId?: bigint
  name?: string
  clientId?: string
  refreshToken?: string
  enabled?: boolean
  numberOfApprovalsRequired?: bigint
  numberOfPaymentApprovalsRequired?: bigint
  numberOfPayeeApprovalsRequired?: bigint
  isPayeeCheckEnabled?: boolean
}
type NewApiApplication = {
  applicationName?: string
  numberOfPaymentApprovalsRequired?: number
  numberOfPayeeApprovalsRequired?: number
  isPayeeCheckEnabled?: boolean
  permissions?: string[]
}
type AppCreated = { clientId?: string; refreshToken?: string; clientKey?: string }
type Permission = {
  name?:
    | 'PERM_BUSINESS_GET_ACCOUNT'
    | 'PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS'
    | 'PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS_FILTERED'
    | 'PERM_BUSINESS_GET_ACCOUNTS'
    | 'PERM_BUSINESS_GET_ACTIVITIES'
    | 'PERM_BUSINESS_GET_APP_PERMISSIONS'
    | 'PERM_BUSINESS_GET_APPS'
    | 'PERM_BUSINESS_GET_CARDS'
    | 'PERM_BUSINESS_GET_CONNECTION'
    | 'PERM_BUSINESS_GET_CONNECTIONS'
    | 'PERM_BUSINESS_GET_FUNDING_SOURCE'
    | 'PERM_BUSINESS_GET_FUNDING_SOURCE_TRANSACTIONS'
    | 'PERM_BUSINESS_GET_FUNDING_SOURCES'
    | 'PERM_BUSINESS_GET_FX_RATE'
    | 'PERM_BUSINESS_GET_IDENTITY_DOCUMENTS'
    | 'PERM_BUSINESS_GET_LIMITS'
    | 'PERM_BUSINESS_GET_ME'
    | 'PERM_BUSINESS_GET_MY_AUTHENTICATORSECRET'
    | 'PERM_BUSINESS_GET_MY_CARD_PIN'
    | 'PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS'
    | 'PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS_FILTERED'
    | 'PERM_BUSINESS_GET_MY_PINGRID'
    | 'PERM_BUSINESS_GET_OPERATING_COUNTRIES'
    | 'PERM_BUSINESS_GET_MY_CARDS'
    | 'PERM_BUSINESS_GET_PAYMENT_REQUEST_REPORTS'
    | 'PERM_BUSINESS_GET_PAYMENT_REQUEST_TRANSACTIONS'
    | 'PERM_BUSINESS_GET_PAYMENT_REQUESTS'
    | 'PERM_BUSINESS_GET_PAYMENT_REQUEST_PAYMENTS'
    | 'PERM_BUSINESS_GET_PUBLIC_PAYMENT_REQUEST'
    | 'PERM_BUSINESS_GET_PAYMENT_REQUEST'
    | 'PERM_BUSINESS_GET_RATES'
    | 'PERM_BUSINESS_GET_SERVICES'
    | 'PERM_BUSINESS_GET_USER'
    | 'PERM_BUSINESS_GET_USER_ADDRESS'
    | 'PERM_BUSINESS_GET_USERS'
    | 'PERM_BUSINESS_GET_WEBHOOK_EVENT_TEST'
    | 'PERM_BUSINESS_GET_WEBHOOK_TOKENS'
    | 'PERM_BUSINESS_GET_WEBHOOKS'
    | 'PERM_BUSINESS_GET_MY_NOTIFICATIONS_PUSH'
    | 'PERM_BUSINESS_GET_MY_SCAAA'
    | 'PERM_BUSINESS_GET_MY_SCAAAS'
    | 'PERM_BUSINESS_GET_BATCHES'
    | 'PERM_BUSINESS_GET_BATCH'
    | 'PERM_BUSINESS_GET_BATCH_INTERNALTRANSFERS'
    | 'PERM_BUSINESS_GET_BATCH_BANKTRANSFERS'
    | 'PERM_BUSINESS_GET_BATCH_NEWPAYEES'
    | 'PERM_BUSINESS_GET_BATCH_APPROVALS'
    | 'PERM_BUSINESS_GET_MANDATE'
    | 'PERM_BUSINESS_GET_MANDATES'
    | 'PERM_BUSINESS_GET_DIRECT_DEBIT'
    | 'PERM_BUSINESS_GET_DIRECT_DEBITS'
    | 'PERM_BUSINESS_POST_ACCOUNT_WITHDRAWAL'
    | 'PERM_BUSINESS_POST_ACCOUNTS'
    | 'PERM_BUSINESS_POST_ACCOUNTS_TRANSFER'
    | 'PERM_BUSINESS_POST_APPS'
    | 'PERM_BUSINESS_POST_CARDS'
    | 'PERM_BUSINESS_POST_CONNECTION_EXTERNAL_ACCOUNT_PAY'
    | 'PERM_BUSINESS_POST_CONNECTION_PAY'
    | 'PERM_BUSINESS_POST_CONNECTION_PAYMENT_REQUESTS'
    | 'PERM_BUSINESS_POST_CONNECTIONS'
    | 'PERM_BUSINESS_POST_FUNDING_SOURCES'
    | 'PERM_BUSINESS_POST_FX_TRANSFER'
    | 'PERM_BUSINESS_POST_IDENTITY_DOCUMENTS_POLICY'
    | 'PERM_BUSINESS_POST_MY_CARD_ACTIVATE'
    | 'PERM_BUSINESS_POST_MY_CARD_BLOCK'
    | 'PERM_BUSINESS_POST_MY_CARD_UNBLOCK'
    | 'PERM_BUSINESS_POST_MY_PIN_RESET'
    | 'PERM_BUSINESS_POST_MY_PIN_RESET_INITIATE'
    | 'PERM_BUSINESS_POST_PAYMENT_REQUEST'
    | 'PERM_BUSINESS_POST_PIN'
    | 'PERM_BUSINESS_POST_USERS'
    | 'PERM_BUSINESS_POST_WEBHOOKS'
    | 'PERM_BUSINESS_POST_BATCHES'
    | 'PERM_BUSINESS_POST_BATCH_INTERNALTRANSFERS'
    | 'PERM_BUSINESS_POST_BATCH_BANKTRANSFERS'
    | 'PERM_BUSINESS_PUT_ACCOUNT'
    | 'PERM_BUSINESS_PUT_APP'
    | 'PERM_BUSINESS_PUT_CONNECTION'
    | 'PERM_BUSINESS_PUT_FUNDING_SOURCE_ARCHIVE'
    | 'PERM_BUSINESS_PUT_IDENTITY'
    | 'PERM_BUSINESS_PUT_MY_AUTHENTICATORSECRET'
    | 'PERM_BUSINESS_PUT_PAYMENT_REQUEST_STATUS'
    | 'PERM_BUSINESS_PUT_REGISTRATION_DETAILS'
    | 'PERM_BUSINESS_PUT_USER_DISABLE'
    | 'PERM_BUSINESS_PUT_USER_RESEND_EMAIL'
    | 'PERM_BUSINESS_PUT_MY_NOTIFICATION_PUSH'
    | 'PERM_BUSINESS_PUT_OTHERS_NOTIFICATION_PUSH'
    | 'PERM_BUSINESS_PUT_MY_SCAAA'
    | 'PERM_BUSINESS_PUT_BATCH'
    | 'PERM_BUSINESS_DELETE_CONNECTION'
    | 'PERM_BUSINESS_DELETE_IDENTITY_DOCUMENT'
    | 'PERM_BUSINESS_DELETE_WEBHOOK'
    | 'PERM_BUSINESS_DELETE_BATCH'
    | 'PERM_BUSINESS_DELETE_BATCH_INTERNALTRANSFERS'
    | 'PERM_BUSINESS_DELETE_BATCH_BANKTRANSFERS'
    | 'PERM_BUSINESS_GET_TERMINAL_PAYMENT_REQUEST'
    | 'PERM_BUSINESS_GET_TERMINAL_PAYMENT_REQUEST_PAYMENTS'
    | 'PERM_BUSINESS_GET_TERMINAL_ACCOUNTS'
  requiresElevatedPrivilege?: boolean
}
type Payee = {
  id?: bigint
  currency?: Currency
  status?: 'CREATED' | 'LIVE' | 'CLOSED' | 'ARCHIVED'
  accountName?: string
  accountHolderName?: string
  bic?: string
  iban?: string
  nsc?: string
  accountNumber?: string
  combinedAccountNumbers?: string
  createdBy?:
    | 'CUSTOMER'
    | 'LODGEMENT'
    | 'DIRECT_DEBIT'
    | 'OPEN_BANKING'
    | 'FIRE_OPEN_PAYMENT'
    | 'FIRE_DIRECT'
    | 'PAYMENT_ORIGINATING_OVERSEAS'
  dateCreated?: string
  sepaInstReachable?: boolean
}
type DirectDebit = {
  directDebitUuid?: string
  currency?: Currency
  status?:
    | 'RECEIVED'
    | 'REJECT_REQUESTED'
    | 'REJECT_READY_FOR_PROCESSING'
    | 'REJECT_RECORD_IN_PROGRESS'
    | 'REJECT_RECORDED'
    | 'REJECT_FILE_CREATED'
    | 'REJECT_FILE_SENT'
    | 'COLLECTED'
    | 'REFUND_REQUESTED'
    | 'REFUND_RECORD_IN_PROGRESS'
    | 'REFUND_RECORDED'
    | 'REFUND_FILE_CREATED'
    | 'REFUND_FILE_SENT'
  type?: 'FIRST_COLLECTION' | 'ONGOING_COLLECTION' | 'REPRESENTED_COLLECTION' | 'FINAL_COLLECTION'
  mandateUUid?: string
  originatorReference?: string
  originatorName?: string
  originatorAlias?: string
  directDebitReference?: string
  targetIcan?: bigint
  targetPayeeId?: bigint
  isDDIC?: boolean
  amount?: bigint
  schemeRejectReason?: string
  schemeRejectReasonCode?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'A' | 'B'
  lastUpdated?: string
  dateCreated?: string
}
type Mandate = {
  mandateUuid?: string
  currency?: Currency
  status?:
    | 'CREATED'
    | 'LIVE'
    | 'REJECT_REQUESTED'
    | 'REJECT_RECORD_IN_PROGRESS'
    | 'REJECT_RECORDED'
    | 'REJECT_FILE_CREATED'
    | 'REJECT_FILE_SENT'
    | 'CANCEL_REQUESTED'
    | 'CANCEL_RECORD_IN_PROGRESS'
    | 'CANCEL_RECORDED'
    | 'CANCEL_FILE_CREATED'
    | 'CANCEL_FILE_SENT'
    | 'COMPLETE'
    | 'DORMANT'
  originatorReference?: string
  originatorName?: string
  originatorAlias?: string
  originatorLogoUrlSmall?: string
  originatorLogoUrlLarge?: string
  mandateReference?: string
  alias?: string
  targetIcan?: bigint
  numberOfDirectDebitCollected?: bigint
  valueOfDirectDebitCollected?: bigint
  latestDirectDebitAmount?: bigint
  latestDirectDebitDate?: string
  fireRejectionReason?:
    | 'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'
    | 'DDIC'
    | 'ACCOUNT_NOT_FOUND'
    | 'ACCOUNT_NOT_LIVE'
    | 'CUSTOMER_NOT_FOUND'
    | 'BUSINESS_NOT_LIVE'
    | 'BUSINESS_NOT_FULL'
    | 'PERSONAL_USER_NOT_LIVE'
    | 'PERSONAL_USER_NOT_FULL'
    | 'MANDATE_ALREADY_EXISTS'
    | 'MANDATE_WITH_DIFERENT_ACCOUNT'
    | 'NULL_MANDATE_REFERENCE'
    | 'INVALID_ACCOUNT_CURRENCY'
    | 'INVALID_MANDATE_REFERENCE'
    | 'REQUESTED_BY_CUSTOMER_VIA_SUPPORT'
    | 'CUSTOMER_ACCOUNT_CLOSED'
    | 'CUSTOMER_DECEASED'
    | 'ACCOUNT_TRANSFERRED'
    | 'MANDATE_NOT_FOUND'
    | 'ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT'
    | 'INVALID_ACCOUNT_TYPE'
    | 'MANDATE_EXPIRED'
    | 'MANDATE_CANCELLED'
    | 'REQUESTED_BY_CUSTOMER'
  schemeCancelReason?: string
  schemeCancelReasonCode?: string
  lastUpdated?: string
  dateCreated?: string
  dateCompleted?: string
  dateCancelled?: string
}
type Alias = { alias?: string }
type NewBatch = {
  type?: 'BANK_TRANSFER' | 'INTERNAL_TRANSFER' | 'INTERNATIONAL_TRANSFER'
  currency?: string
  batchName?: string
  jobNumber?: string
  callbackUrl?: string
  isInstant?: boolean
}
type NewBatchResponse = { batchUuid?: string }
type BatchRequest = {
  batchItemUuid?: string
  type?:
    | 'INTERNAL_TRANSFER'
    | 'BANK_TRANSFER'
    | 'NEW_PAYEE'
    | 'DEPRECATED_LOGIN'
    | 'DEPRECATED_MANUALLY_ADDED_NEW_PAYEE'
    | 'DEPRECATED_NEW_USER'
    | 'INTERNATIONAL_TRANSFER'
  status?:
    | 'PENDING_APPROVAL'
    | 'REJECTED'
    | 'COMPLETE'
    | 'OPEN'
    | 'CANCELLED'
    | 'PENDING_PARENT_BATCH_APPROVAL'
    | 'READY_FOR_PROCESSING'
  sourceName?: string
  batchName?: string
  jobNumber?: string
  currency?: string
  numberOfItemsSubmitted?: bigint
  valueOfItemsSubmitted?: bigint
  numberOfItemsFailed?: bigint
  valueOfItemsFailed?: bigint
  numberOfItemsSucceeded?: bigint
  valueOfItemsSucceeded?: bigint
  lastUpdated?: string
  dateCreated?: string
}
type NewBatchItemResponse = { batchItemUuid?: string }
type BatchItemInternalTransfer = {
  batchItemUuid?: string
  status?: 'SUBMITTED' | 'REMOVED' | 'SUCCEEDED' | 'FAILED'
  result?: { code?: bigint; message?: string }
  dateCreated?: string
  lastUpdated?: string
  feeAmount?: bigint
  taxAmount?: bigint
  amountAfterCharges?: bigint
  icanFrom?: bigint
  icanTo?: bigint
  amount?: bigint
  ref?: string
  refId?: bigint
}
type BatchItemBankTransferMode1 = {
  icanFrom?: bigint
  payeeId?: bigint
  payeeType?: 'PAYEE_ID'
  amount?: bigint
  myRef?: string
  yourRef?: string
}
type BatchItemBankTransferMode2 = {
  icanFrom?: bigint
  payeeType?: 'ACCOUNT_DETAILS'
  destIban?: string
  destNsc?: string
  destAccountNumber?: string
  destAccountHolderName?: string
  amount?: bigint
  myRef?: string
  yourRef?: string
}
type BatchItemBankTransfer = {
  batchItemUuid?: string
  status?: 'Submitted' | 'Removed' | 'Suceeded' | 'Failed'
  result?: { code?: bigint; message?: string }
  dateCreated?: string
  lastUpdated?: string
  icanFrom?: bigint
  amount?: bigint
  myRef?: string
  yourRef?: string
  refId?: bigint
  payeeType?: 'ACCOUNT_DETAILS' | 'PAYEE_ID'
  payeeId?: bigint
  destIban?: string
  destAccountHolderName?: string
  payeeCheckStatus?: 'FULL_MATCH' | 'PARTIAL_MATCH' | 'NO_MATCH' | 'UNABLE_TO_MATCH'
  payeeCheckPartialMatchName?: string
}
type BatchItemInternationalTransfer = {
  batchItemUuid?: string
  status?: 'SUBMITTED' | 'REMOVED' | 'SUCCEEDED' | 'FAILED'
  result?: { code?: bigint; message?: string }
  dateCreated?: string
  lastUpdated?: string
  feeAmount?: bigint
  taxAmount?: bigint
  amountAfterCharges?: bigint
  icanFrom?: bigint
  payeeId?: bigint
  amount?: bigint
  paymentReason?: string
  myRef?: string
  yourRef?: string
}
type PayeeCheck = {
  countFullMatch?: bigint
  countPartialMatch?: bigint
  countNoMatch?: bigint
  countUnableToMatch?: bigint
  countPending?: bigint
}
type Batch = {
  batchUuid?: string
  type?: 'INTERNAL_TRANSFER' | 'BANK_TRANSFER' | 'INTERNATIONAL_TRANSFER' | 'NEW_PAYEE'
  status?:
    | 'PENDING_APPROVAL'
    | 'REJECTED'
    | 'COMPLETE'
    | 'OPEN'
    | 'CANCELLED'
    | 'PENDING_PARENT_BATCH_APPROVAL'
    | 'READY_FOR_PROCESSING'
    | 'PROCESSING'
  sourceName?: string
  batchName?: string
  jobNumber?: string
  callbackUrl?: string
  currency?: string
  numberOfItemsSubmitted?: bigint
  valueOfItemsSubmitted?: bigint
  numberOfItemsFailed?: bigint
  valueOfItemsFailed?: bigint
  numberOfItemsSucceeded?: bigint
  valueOfItemsSucceeded?: bigint
  lastUpdated?: string
  dateCreated?: string
  payeeChecks?: PayeeCheck
}
type BatchApprover = {
  approvals?: {
    userId?: bigint
    emailAddress?: string
    firstName?: string
    lastName?: string
    mobileNumber?: string
    status?: string
    lastUpdated?: string
  }[]
}
type Address = {
  type?: 'HOME' | 'BUSINESS'
  address1?: string
  city?: string
  country?: Country
  postcode?: string
}
type FeeRuleFixedAmount = { feeRuleId?: bigint; fixedAmount?: bigint }
type FeeRuleMaxMin = {
  feeRuleId?: bigint
  minimumAmount?: bigint
  maximumAmount?: bigint
  fixedPercentage4d?: bigint
}
type FeeRule = FeeRuleFixedAmount | FeeRuleMaxMin
type BusinessService = {
  service?:
    | 'PAYMENT'
    | 'WITHDRAWAL'
    | 'LODGEMENT'
    | 'ADD_ACCOUNT'
    | 'INTERNAL_TRANSFER'
    | 'PAYMENT_REQUEST'
    | 'FX_INT_TRANS_FROM'
    | 'FX_INT_TRANS_TO'
    | 'CARD_TOP_UP'
    | 'CREATE_CARD'
    | 'NB2P_TO'
    | 'NP2B_FROM'
    | 'NP2P_TO'
    | 'NP2P_FROM'
    | 'CARAPAY_TRANSFER_FROM'
    | 'CARAPAY_TRANSFER_TO'
    | 'CARD_POS_CONTACT_DEBIT'
    | 'CARD_POS_CONTACT_CREDIT'
    | 'CARD_POS_CONTACTLESS_DEBIT'
    | 'CARD_POS_CONTACTLESS_CREDIT'
    | 'CARD_ECOMMERCE_DEBIT'
    | 'CARD_ECOMMERCE_CREDIT'
    | 'CARD_ATM_DEBIT'
    | 'CARD_ATM_CREDIT'
    | 'CARD_INTERNATIONAL_POS_CONTACT_DEBIT'
    | 'CARD_INTERNATIONAL_POS_CONTACT_CREDIT'
    | 'CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT'
    | 'CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT'
    | 'CARD_INTERNATIONAL_ECOMMERCE_DEBIT'
    | 'CARD_INTERNATIONAL_ECOMMERCE_CREDIT'
    | 'CARD_INTERNATIONAL_ATM_DEBIT'
    | 'CARD_INTERNATIONAL_ATM_CREDIT'
    | 'CARD_POS_CONTACT_DEBIT_REVERSAL'
    | 'CARD_POS_CONTACT_CREDIT_REVERSAL'
    | 'CARD_POS_CONTACTLESS_DEBIT_REVERSAL'
    | 'CARD_POS_CONTACTLESS_CREDIT_REVERSAL'
    | 'CARD_ECOMMERCE_DEBIT_REVERSAL'
    | 'CARD_ECOMMERCE_CREDIT_REVERSAL'
    | 'CARD_ATM_DEBIT_REVERSAL'
    | 'CARD_ATM_CREDIT_REVERSAL'
    | 'CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL'
    | 'CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL'
    | 'CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL'
    | 'CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL'
    | 'CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL'
    | 'CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL'
    | 'CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL'
    | 'CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL'
    | 'INSTANT_LODGEMENT'
    | 'INSTANT_WITHDRAWAL'
    | 'INSTANT_WITHDRAWAL_REVERSAL'
    | 'INSTANT_WITHDRAWAL_RETURNED'
    | 'INSTANT_LODGEMENT_REVERSAL'
    | 'INSTANT_LODGEMENT_RETURNED'
  currency?: Currency
  feeRule?: FeeRule
}
type Status = { status?: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v1/apps/accesstokens': {
      $post:
        | {
            input: { json: AuthenticationData }
            output: AccessToken
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: AuthenticationData }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AuthenticationData }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AuthenticationData }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/accounts': {
      $get:
        | { input: {}; output: { accounts?: Account[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 403 }
      $post:
        | { input: { json: NewAccount }; output: Account; outputFormat: 'json'; status: 201 }
        | {
            input: { json: NewAccount }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: NewAccount }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: NewAccount }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/accounts': {
      $get:
        | { input: {}; output: { activities?: AccountV2[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/v2/accounts/:ican': {
      $get:
        | {
            input: { param: { ican: unknown } }
            output: AccountV2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ican: unknown } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ican: unknown } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ican: unknown } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 403
          }
      $put:
        | {
            input: { param: { ican: string } } & { json: AccountConfiguration }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { ican: string } } & { json: AccountConfiguration }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ican: string } } & { json: AccountConfiguration }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ican: string } } & { json: AccountConfiguration }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/accounts/:ican/internationaldetails': {
      $put:
        | { input: { param: { ican: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { ican: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ican: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ican: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/activities': {
      $get:
        | { input: {}; output: { activities?: Activity[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/v1/accounts/:ican': {
      $get:
        | {
            input: { param: { ican: unknown } }
            output: Account
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ican: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ican: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ican: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v3/accounts/:ican/transactions': {
      $get:
        | {
            input: { param: { ican: unknown } } & {
              query: {
                limit?: unknown
                dateRangeFrom?: unknown
                dateRangeTo?: unknown
                startAfter?: string
              }
            }
            output: { links?: { rel?: string; href?: string }[]; content?: Transaction[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ican: unknown } } & {
              query: {
                limit?: unknown
                dateRangeFrom?: unknown
                dateRangeTo?: unknown
                startAfter?: string
              }
            }
            output: { errors?: ApiErrorV3[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ican: unknown } } & {
              query: {
                limit?: unknown
                dateRangeFrom?: unknown
                dateRangeTo?: unknown
                startAfter?: string
              }
            }
            output: { errors?: ApiErrorV3[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ican: unknown } } & {
              query: {
                limit?: unknown
                dateRangeFrom?: unknown
                dateRangeTo?: unknown
                startAfter?: string
              }
            }
            output: { errors?: ApiErrorV3[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/cards': {
      $get:
        | { input: {}; output: { cards?: Card[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 403 }
      $post:
        | { input: { json: NewCard }; output: NewCardResponse; outputFormat: 'json'; status: 200 }
        | {
            input: { json: NewCard }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: NewCard }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: NewCard }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/me/cards/:cardId/transactions': {
      $get:
        | {
            input: { param: { cardId: unknown } } & { query: { limit?: unknown; offset?: unknown } }
            output: { total?: bigint; dateRangeTo?: bigint; transactions?: Transaction[] }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { cardId: unknown } } & { query: { limit?: unknown; offset?: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { cardId: unknown } } & { query: { limit?: unknown; offset?: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { cardId: unknown } } & { query: { limit?: unknown; offset?: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/me/cards/:cardId/block': {
      $post:
        | { input: { param: { cardId: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { cardId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { cardId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { cardId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/me/cards/:cardId/unblock': {
      $post:
        | { input: { param: { cardId: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { cardId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { cardId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { cardId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/paymentrequests': {
      $post:
        | {
            input: { json: NewPaymentRequest }
            output: PaymentRequestResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: NewPaymentRequest }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: NewPaymentRequest }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: NewPaymentRequest }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/paymentrequests/:paymentRequestCode': {
      $get:
        | {
            input: { param: { paymentRequestCode: string } }
            output: PaymentRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/paymentrequests/:paymentRequestCode/payments': {
      $get:
        | {
            input: { param: { paymentRequestCode: string } }
            output: PaymentRequestPayment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/paymentrequests/:paymentRequestCode/reports': {
      $get:
        | {
            input: { param: { paymentRequestCode: string } }
            output: PaymentRequestReport
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/paymentrequests/sent': {
      $get:
        | { input: {}; output: PaymentRequestsSent; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/v2/paymentrequests/:paymentRequestCode/public': {
      $get:
        | {
            input: { param: { paymentRequestCode: string } }
            output: PublicPaymentRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentRequestCode: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/fx/rate': {
      $get:
        | {
            input: { query: { sellCurrency: string; buyCurrency: string } }
            output: FxRate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { sellCurrency: string; buyCurrency: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { sellCurrency: string; buyCurrency: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { sellCurrency: string; buyCurrency: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/limits': {
      $get:
        | { input: {}; output: Limit; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/v2/webhooks/:webhookId/events/:event/test': {
      $get:
        | {
            input: {
              param: {
                webhookId: unknown
                event:
                  | 'LODGEMENT_RECEIVED'
                  | 'PAYMENT_RECEIVED'
                  | 'PAYMENT_REQUEST_PAYMENT_RECEIVED'
                  | 'ACCOUNT_CREATED'
                  | 'CARD_CREATED'
                  | 'CARD_AUTHORISATION'
                  | 'CARD_SETTLEMENT'
                  | 'PAYMENT_REQUEST_PAYMENT_AUTHORISED'
                  | 'PIS_LODGEMENT_RECEIVED'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                webhookId: unknown
                event:
                  | 'LODGEMENT_RECEIVED'
                  | 'PAYMENT_RECEIVED'
                  | 'PAYMENT_REQUEST_PAYMENT_RECEIVED'
                  | 'ACCOUNT_CREATED'
                  | 'CARD_CREATED'
                  | 'CARD_AUTHORISATION'
                  | 'CARD_SETTLEMENT'
                  | 'PAYMENT_REQUEST_PAYMENT_AUTHORISED'
                  | 'PIS_LODGEMENT_RECEIVED'
              }
            }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                webhookId: unknown
                event:
                  | 'LODGEMENT_RECEIVED'
                  | 'PAYMENT_RECEIVED'
                  | 'PAYMENT_REQUEST_PAYMENT_RECEIVED'
                  | 'ACCOUNT_CREATED'
                  | 'CARD_CREATED'
                  | 'CARD_AUTHORISATION'
                  | 'CARD_SETTLEMENT'
                  | 'PAYMENT_REQUEST_PAYMENT_AUTHORISED'
                  | 'PIS_LODGEMENT_RECEIVED'
              }
            }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                webhookId: unknown
                event:
                  | 'LODGEMENT_RECEIVED'
                  | 'PAYMENT_RECEIVED'
                  | 'PAYMENT_REQUEST_PAYMENT_RECEIVED'
                  | 'ACCOUNT_CREATED'
                  | 'CARD_CREATED'
                  | 'CARD_AUTHORISATION'
                  | 'CARD_SETTLEMENT'
                  | 'PAYMENT_REQUEST_PAYMENT_AUTHORISED'
                  | 'PIS_LODGEMENT_RECEIVED'
              }
            }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/webhooks': {
      $get:
        | { input: {}; output: unknown; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/v2/batches/:batchUuid/newpayees': {
      $get:
        | {
            input: { param: { batchUuid: string } }
            output: NewPayeesBatch
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/payments/:paymentUuid': {
      $get:
        | {
            input: { param: { paymentUuid: string } }
            output: PaymentRequestPayment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { paymentUuid: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentUuid: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentUuid: string } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/aspsps': {
      $get:
        | {
            input: { query: { currency?: string } }
            output: { total?: number; aspsps?: Aspsp[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { currency?: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { currency?: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { currency?: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/users': {
      $get:
        | { input: {}; output: User[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/v1/users/:userId': {
      $get:
        | { input: { param: { userId: unknown } }; output: User; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { userId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/apps': {
      $get:
        | { input: {}; output: { applications?: Application[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 403 }
      $post:
        | {
            input: { json: NewApiApplication }
            output: AppCreated
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: NewApiApplication }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: NewApiApplication }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: NewApiApplication }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/apps/:applicationId/permissions': {
      $get:
        | {
            input: { param: { applicationId: unknown } }
            output: { permissions?: Permission[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { applicationId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { applicationId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { applicationId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/apps/permissions': {
      $get:
        | { input: {}; output: { permissions?: Permission[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/v1/payees': {
      $get:
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: { total?: number; fundingSources?: Payee[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/payees/:payeeId': {
      $get:
        | {
            input: { param: { payeeId: unknown } }
            output: Payee
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { payeeId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { payeeId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { payeeId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/payees/:payeeId/transactions': {
      $get:
        | {
            input: { param: { payeeId: unknown } }
            output: { total?: bigint; dateRangeTo?: bigint; transactions?: Transaction[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { payeeId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { payeeId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { payeeId: unknown } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/directdebits': {
      $get:
        | {
            input: { query: { mandateUuid: string } }
            output: { total?: bigint; directdebits?: DirectDebit[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/directdebits/:directDebitUuid': {
      $get:
        | {
            input: { param: { directDebitUuid: string } }
            output: DirectDebit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { directDebitUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { directDebitUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { directDebitUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/directdebits/:directDebitUuid/reject': {
      $post:
        | {
            input: { param: { directDebitUuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { directDebitUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { directDebitUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { directDebitUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/mandates': {
      $get:
        | {
            input: {}
            output: { total?: bigint; mandates?: Mandate[] }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiError[] }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/v1/mandates/:mandateUuid': {
      $get:
        | {
            input: { param: { mandateUuid: string } }
            output: Mandate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
      $put:
        | {
            input: { param: { mandateUuid: string } } & { json: Alias }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { mandateUuid: string } } & { json: Alias }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { mandateUuid: string } } & { json: Alias }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { mandateUuid: string } } & { json: Alias }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/mandates/:mandateUuid/cancel': {
      $post:
        | {
            input: { param: { mandateUuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/mandates/:mandateUuid/activate': {
      $post:
        | {
            input: { param: { mandateUuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { mandateUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/batches': {
      $post:
        | { input: { json: NewBatch }; output: NewBatchResponse; outputFormat: 'json'; status: 200 }
        | {
            input: { json: NewBatch }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: NewBatch }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: NewBatch }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: {
              query: {
                batchTypes?:
                  | 'INTERNAL_TRANSFER'
                  | 'BANK_TRANSFER'
                  | 'INTERNATIONAL_TRANSFER'
                  | 'NEW_PAYEE'
                orderBy?: 'DATE'
                order?: 'DESC' | 'ASC'
                offset?: unknown
                limit?: unknown
              }
            }
            output: { total?: bigint; batchRequests?: BatchRequest[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                batchTypes?:
                  | 'INTERNAL_TRANSFER'
                  | 'BANK_TRANSFER'
                  | 'INTERNATIONAL_TRANSFER'
                  | 'NEW_PAYEE'
                orderBy?: 'DATE'
                order?: 'DESC' | 'ASC'
                offset?: unknown
                limit?: unknown
              }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                batchTypes?:
                  | 'INTERNAL_TRANSFER'
                  | 'BANK_TRANSFER'
                  | 'INTERNATIONAL_TRANSFER'
                  | 'NEW_PAYEE'
                orderBy?: 'DATE'
                order?: 'DESC' | 'ASC'
                offset?: unknown
                limit?: unknown
              }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                batchTypes?:
                  | 'INTERNAL_TRANSFER'
                  | 'BANK_TRANSFER'
                  | 'INTERNATIONAL_TRANSFER'
                  | 'NEW_PAYEE'
                orderBy?: 'DATE'
                order?: 'DESC' | 'ASC'
                offset?: unknown
                limit?: unknown
              }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/batches/:batchUuid/internaltransfers': {
      $post:
        | {
            input: { param: { batchUuid: string } } & {
              json: { icanFrom?: bigint; icanTo?: bigint; amount?: bigint; ref?: string }
            }
            output: NewBatchItemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batchUuid: string } } & {
              json: { icanFrom?: bigint; icanTo?: bigint; amount?: bigint; ref?: string }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string } } & {
              json: { icanFrom?: bigint; icanTo?: bigint; amount?: bigint; ref?: string }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string } } & {
              json: { icanFrom?: bigint; icanTo?: bigint; amount?: bigint; ref?: string }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { total?: bigint; items?: BatchItemInternalTransfer[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/batches/:batchUuid/banktransfers': {
      $post:
        | {
            input: { param: { batchUuid: string } } & {
              json: BatchItemBankTransferMode1 | BatchItemBankTransferMode2
            }
            output: NewBatchItemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batchUuid: string } } & {
              json: BatchItemBankTransferMode1 | BatchItemBankTransferMode2
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string } } & {
              json: BatchItemBankTransferMode1 | BatchItemBankTransferMode2
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string } } & {
              json: BatchItemBankTransferMode1 | BatchItemBankTransferMode2
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { total?: bigint; items?: BatchItemBankTransfer[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/batches/:batchUuid/internationaltransfers': {
      $post:
        | {
            input: { param: { batchUuid: string } } & {
              json: {
                icanFrom?: bigint
                payeeId?: bigint
                amount?: bigint
                myRef?: string
                yourRef?: string
                paymentReason?: string
              }
            }
            output: NewBatchItemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batchUuid: string } } & {
              json: {
                icanFrom?: bigint
                payeeId?: bigint
                amount?: bigint
                myRef?: string
                yourRef?: string
                paymentReason?: string
              }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string } } & {
              json: {
                icanFrom?: bigint
                payeeId?: bigint
                amount?: bigint
                myRef?: string
                yourRef?: string
                paymentReason?: string
              }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string } } & {
              json: {
                icanFrom?: bigint
                payeeId?: bigint
                amount?: bigint
                myRef?: string
                yourRef?: string
                paymentReason?: string
              }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { total?: bigint; items?: BatchItemInternationalTransfer[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string } } & {
              query: { offset?: unknown; limit?: unknown }
            }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/batches/:batchUuid/internaltransfers/:itemUuid': {
      $delete:
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/batches/:batchUuid/banktransfers/:itemUuid': {
      $delete:
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/batches/:batchUuid/internationaltransfers/:itemUuid': {
      $delete:
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string; itemUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/batches/:batchUuid': {
      $delete:
        | { input: { param: { batchUuid: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { param: { batchUuid: string } }
            output: Batch
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
      $put:
        | { input: { param: { batchUuid: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/batches/:batchUuid/approvals': {
      $get:
        | {
            input: { param: { batchUuid: string } }
            output: BatchApprover
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchUuid: string } }
            output: { errors?: ApiError[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/users/:userId/address': {
      $get:
        | {
            input: { param: { userId: unknown } }
            output: Address
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: unknown } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: unknown } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: unknown } }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v2/services': {
      $get:
        | { input: {}; output: BusinessService[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 400 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 401 }
        | { input: {}; output: { errors?: ApiErrorV2[] }; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/v2/paymentrequests/:paymentRequestCode/status': {
      $put:
        | {
            input: { param: { paymentRequestCode: string } } & { json: Status }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { paymentRequestCode: string } } & { json: Status }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentRequestCode: string } } & { json: Status }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentRequestCode: string } } & { json: Status }
            output: { errors?: ApiErrorV2[] }
            outputFormat: 'json'
            status: 403
          }
    }
  },
  '/'
>
export default routes
