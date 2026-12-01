type ApplePaySessionRequest = {
  displayName: string
  domainName: string
  merchantIdentifier: string
}
type ApplePaySessionResponse = { data: string }
type CommonField = { name?: string; version?: string }
type ExternalPlatform = { integrator?: string; name?: string; version?: string }
type MerchantDevice = { os?: string; osVersion?: string; reference?: string }
type ShopperInteractionDevice = { locale?: string; os?: string; osVersion?: string }
type ApplicationInfo = {
  adyenLibrary?: CommonField
  adyenPaymentSource?: CommonField
  externalPlatform?: ExternalPlatform
  merchantApplication?: CommonField
  merchantDevice?: MerchantDevice
  shopperInteractionDevice?: ShopperInteractionDevice
}
type StandalonePaymentCancelRequest = {
  applicationInfo?: ApplicationInfo
  merchantAccount: string
  paymentReference: string
  reference?: string
}
type StandalonePaymentCancelResponse = {
  merchantAccount: string
  paymentReference: string
  pspReference: string
  reference?: string
  status: 'received'
}
type ServiceError = {
  additionalData?: { [key: string]: string }
  errorCode?: string
  errorType?: string
  message?: string
  pspReference?: string
  status?: number
}
type CardDetailsRequest = {
  cardNumber?: string
  countryCode?: string
  encryptedCardNumber?: string
  merchantAccount: string
  shopperReference?: string
  storedPaymentMethodId?: string
  supportedBrands?: string[]
}
type CardBrandDetails = { healthcare?: boolean; supported?: boolean; type?: string }
type CardDetailsResponse = {
  brands?: CardBrandDetails[]
  fundingSource?: string
  isCardCommercial?: boolean
  issuingCountryCode?: string
}
type DonationCampaignsRequest = {
  currency: string
  label?: string
  locale?: string
  merchantAccount: string
  store?: string
}
type Amounts = { currency: string; values: bigint[] }
type Donation = {
  currency: string
  donationType?: string
  maxRoundupAmount?: bigint
  type: string
  values?: bigint[]
}
type DonationCampaign = {
  amounts?: Amounts
  bannerUrl?: string
  campaignName?: string
  causeName?: string
  donation?: Donation
  id?: string
  logoUrl?: string
  nonprofitDescription?: string
  nonprofitName?: string
  nonprofitUrl?: string
  termsAndConditionsUrl?: string
}
type DonationCampaignsResponse = { donationCampaigns?: DonationCampaign[] }
type AccountInfo = {
  accountAgeIndicator?:
    | 'notApplicable'
    | 'thisTransaction'
    | 'lessThan30Days'
    | 'from30To60Days'
    | 'moreThan60Days'
  accountChangeDate?: string
  accountChangeIndicator?:
    | 'thisTransaction'
    | 'lessThan30Days'
    | 'from30To60Days'
    | 'moreThan60Days'
  accountCreationDate?: string
  accountType?: 'notApplicable' | 'credit' | 'debit'
  addCardAttemptsDay?: number
  deliveryAddressUsageDate?: string
  deliveryAddressUsageIndicator?:
    | 'thisTransaction'
    | 'lessThan30Days'
    | 'from30To60Days'
    | 'moreThan60Days'
  homePhone?: string
  mobilePhone?: string
  passwordChangeDate?: string
  passwordChangeIndicator?:
    | 'notApplicable'
    | 'thisTransaction'
    | 'lessThan30Days'
    | 'from30To60Days'
    | 'moreThan60Days'
  pastTransactionsDay?: number
  pastTransactionsYear?: number
  paymentAccountAge?: string
  paymentAccountIndicator?:
    | 'notApplicable'
    | 'thisTransaction'
    | 'lessThan30Days'
    | 'from30To60Days'
    | 'moreThan60Days'
  purchasesLast6Months?: number
  suspiciousActivity?: boolean
  workPhone?: string
}
type Amount = { currency: string; value: bigint }
type ThreeDSRequestData = {
  challengeWindowSize?: '01' | '02' | '03' | '04' | '05'
  dataOnly?: 'false' | 'true'
  nativeThreeDS?: 'preferred' | 'disabled'
  threeDSVersion?: '2.1.0' | '2.2.0'
}
type AuthenticationData = {
  attemptAuthentication?: 'always' | 'never'
  authenticationOnly?: boolean
  threeDSRequestData?: ThreeDSRequestData
}
type BillingAddress = {
  city: string
  country: string
  houseNumberOrName: string
  postalCode: string
  stateOrProvince?: string
  street: string
}
type BrowserInfo = {
  acceptHeader: string
  colorDepth: number
  javaEnabled: boolean
  javaScriptEnabled?: boolean
  language: string
  screenHeight: number
  screenWidth: number
  timeZoneOffset: number
  userAgent: string
}
type DeliveryAddress = {
  city: string
  country: string
  firstName?: string
  houseNumberOrName: string
  lastName?: string
  postalCode: string
  stateOrProvince?: string
  street: string
}
type LineItem = {
  amountExcludingTax?: bigint
  amountIncludingTax?: bigint
  brand?: string
  color?: string
  description?: string
  id?: string
  imageUrl?: string
  itemCategory?: string
  manufacturer?: string
  marketplaceSellerId?: string
  productUrl?: string
  quantity?: bigint
  receiverEmail?: string
  returnShippingCompany?: string
  returnTrackingNumber?: string
  returnTrackingUri?: string
  riskCategory?: string
  shippingCompany?: string
  shippingMethod?: string
  size?: string
  sku?: string
  taxAmount?: bigint
  taxPercentage?: bigint
  trackingNumber?: string
  trackingUri?: string
  upc?: string
}
type MerchantRiskIndicator = {
  addressMatch?: boolean
  deliveryAddressIndicator?:
    | 'shipToBillingAddress'
    | 'shipToVerifiedAddress'
    | 'shipToNewAddress'
    | 'shipToStore'
    | 'digitalGoods'
    | 'goodsNotShipped'
    | 'other'
  deliveryEmail?: string
  deliveryEmailAddress?: string
  deliveryTimeframe?:
    | 'electronicDelivery'
    | 'sameDayShipping'
    | 'overnightShipping'
    | 'twoOrMoreDaysShipping'
  giftCardAmount?: Amount
  giftCardCount?: number
  giftCardCurr?: string
  preOrderDate?: string
  preOrderPurchase?: boolean
  preOrderPurchaseInd?: string
  reorderItems?: boolean
  reorderItemsInd?: string
  shipIndicator?: string
}
type ThreeDSecureData = {
  authenticationResponse?: 'Y' | 'N' | 'U' | 'A'
  cavv?: string
  cavvAlgorithm?: string
  challengeCancel?: '01' | '02' | '03' | '04' | '05' | '06' | '07'
  directoryResponse?: 'A' | 'C' | 'D' | 'I' | 'N' | 'R' | 'U' | 'Y'
  dsTransID?: string
  eci?: string
  riskScore?: string
  threeDSVersion?: string
  tokenAuthenticationVerificationValue?: string
  transStatusReason?: string
  xid?: string
}
type ApplePayDonations = {
  applePayToken: string
  checkoutAttemptId?: string
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'applepay'
}
type CardDonations = {
  billingSequenceNumber?: string
  brand?: string
  checkoutAttemptId?: string
  'cupsecureplus.smscode'?: string
  cvc?: string
  encryptedCard?: string
  encryptedCardNumber?: string
  encryptedExpiryMonth?: string
  encryptedExpiryYear?: string
  encryptedPassword?: string
  encryptedSecurityCode?: string
  expiryMonth?: string
  expiryYear?: string
  fastlaneData?: string
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  holderName?: string
  networkPaymentReference?: string
  number?: string
  recurringDetailReference?: string
  sdkData?: string
  shopperNotificationReference?: string
  srcCorrelationId?: string
  srcDigitalCardId?: string
  srcScheme?: string
  srcTokenReference?: string
  storeClickToPayProfile?: boolean
  storedPaymentMethodId?: string
  threeDS2SdkVersion?: string
  type?: 'bcmc' | 'scheme' | 'networkToken' | 'giftcard' | 'card' | 'clicktopay'
}
type GooglePayDonations = {
  checkoutAttemptId?: string
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  googlePayCardNetwork?: string
  googlePayToken: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  threeDS2SdkVersion?: string
  type?: 'googlepay'
}
type IdealDonations = {
  checkoutAttemptId?: string
  issuer?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'ideal'
}
type PayWithGoogleDonations = {
  checkoutAttemptId?: string
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  googlePayToken: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  threeDS2SdkVersion?: string
  type?: 'paywithgoogle'
}
type SepaDirectDebitDonations = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'sepadirectdebit'
}
type ShopperName = { firstName: string; lastName: string }
type AcctInfo = {
  chAccAgeInd?: '01' | '02' | '03' | '04' | '05'
  chAccChange?: string
  chAccChangeInd?: '01' | '02' | '03' | '04'
  chAccPwChange?: string
  chAccPwChangeInd?: '01' | '02' | '03' | '04' | '05'
  chAccString?: string
  nbPurchaseAccount?: string
  paymentAccAge?: string
  paymentAccInd?: '01' | '02' | '03' | '04' | '05'
  provisionAttemptsDay?: string
  shipAddressUsage?: string
  shipAddressUsageInd?: '01' | '02' | '03' | '04'
  shipNameIndicator?: '01' | '02'
  suspiciousAccActivity?: '01' | '02'
  txnActivityDay?: string
  txnActivityYear?: string
}
type DeviceRenderOptions = {
  sdkInterface?: 'native' | 'html' | 'both'
  sdkUiType?: ('multiSelect' | 'otherHtml' | 'outOfBand' | 'singleSelect' | 'text')[]
}
type Phone = { cc?: string; subscriber?: string }
type SDKEphemPubKey = { crv?: string; kty?: string; x?: string; y?: string }
type ThreeDSRequestorAuthenticationInfo = {
  threeDSReqAuthData?: string
  threeDSReqAuthMethod?: '01' | '02' | '03' | '04' | '05' | '06'
  threeDSReqAuthTimestamp?: string
}
type ThreeDSRequestorPriorAuthenticationInfo = {
  threeDSReqPriorAuthData?: string
  threeDSReqPriorAuthMethod?: '01' | '02' | '03' | '04'
  threeDSReqPriorAuthTimestamp?: string
  threeDSReqPriorRef?: string
}
type ThreeDS2RequestFields = {
  acctInfo?: AcctInfo
  acctType?: '01' | '02' | '03'
  acquirerBIN?: string
  acquirerMerchantID?: string
  addrMatch?: 'Y' | 'N'
  authenticationOnly?: boolean
  challengeIndicator?:
    | 'noPreference'
    | 'requestNoChallenge'
    | 'requestChallenge'
    | 'requestChallengeAsMandate'
  deviceRenderOptions?: DeviceRenderOptions
  homePhone?: Phone
  mcc?: string
  merchantName?: string
  messageVersion?: string
  mobilePhone?: Phone
  notificationURL?: string
  payTokenInd?: boolean
  paymentAuthenticationUseCase?: string
  purchaseInstalData?: string
  recurringExpiry?: string
  recurringFrequency?: string
  sdkAppID?: string
  sdkEphemPubKey?: SDKEphemPubKey
  sdkMaxTimeout?: number
  sdkReferenceNumber?: string
  sdkTransID?: string
  threeDSCompInd?: string
  threeDSRequestorAuthenticationInd?: string
  threeDSRequestorAuthenticationInfo?: ThreeDSRequestorAuthenticationInfo
  threeDSRequestorChallengeInd?: '01' | '02' | '03' | '04' | '05' | '06'
  threeDSRequestorID?: string
  threeDSRequestorName?: string
  threeDSRequestorPriorAuthenticationInfo?: ThreeDSRequestorPriorAuthenticationInfo
  threeDSRequestorURL?: string
  transType?: '01' | '03' | '10' | '11' | '28'
  transactionType?:
    | 'goodsOrServicePurchase'
    | 'checkAcceptance'
    | 'accountFunding'
    | 'quasiCashTransaction'
    | 'prepaidActivationAndLoad'
  whiteListStatus?: string
  workPhone?: Phone
}
type DonationPaymentRequest = {
  accountInfo?: AccountInfo
  amount: Amount
  applicationInfo?: ApplicationInfo
  authenticationData?: AuthenticationData
  billingAddress?: BillingAddress
  browserInfo?: BrowserInfo
  channel?: 'iOS' | 'Android' | 'Web'
  checkoutAttemptId?: string
  countryCode?: string
  dateOfBirth?: string
  deliveryAddress?: DeliveryAddress
  deviceFingerprint?: string
  donationAccount?: string
  donationCampaignId?: string
  donationOriginalPspReference?: string
  donationToken?: string
  lineItems?: LineItem[]
  merchantAccount: string
  merchantRiskIndicator?: MerchantRiskIndicator
  metadata?: { [key: string]: string }
  mpiData?: ThreeDSecureData
  origin?: string
  paymentMethod?:
    | ApplePayDonations
    | CardDonations
    | GooglePayDonations
    | IdealDonations
    | PayWithGoogleDonations
    | SepaDirectDebitDonations
  recurringProcessingModel?: 'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'
  redirectFromIssuerMethod?: string
  redirectToIssuerMethod?: string
  reference: string
  returnUrl: string
  sessionValidity?: string
  shopperEmail?: string
  shopperIP?: string
  shopperInteraction?: 'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'
  shopperLocale?: string
  shopperName?: ShopperName
  shopperReference?: string
  socialSecurityNumber?: string
  store?: string
  telephoneNumber?: string
  threeDS2RequestData?: ThreeDS2RequestFields
}
type CheckoutAwaitAction = {
  paymentData?: string
  paymentMethodType?: string
  type: 'await'
  url?: string
}
type CheckoutBankTransferAction = {
  accountNumber?: string
  bankCode?: string
  beneficiary?: string
  bic?: string
  branchCode?: string
  downloadUrl?: string
  iban?: string
  paymentMethodType?: string
  reference?: string
  routingNumber?: string
  shopperEmail?: string
  sortCode?: string
  totalAmount?: Amount
  type: 'bankTransfer'
  url?: string
}
type CheckoutDelegatedAuthenticationAction = {
  authorisationToken?: string
  paymentData?: string
  paymentMethodType?: string
  token?: string
  type: 'delegatedAuthentication'
  url?: string
}
type CheckoutNativeRedirectAction = {
  data?: { [key: string]: string }
  method?: string
  nativeRedirectData?: string
  paymentMethodType?: string
  type: 'nativeRedirect'
  url?: string
}
type CheckoutQrCodeAction = {
  expiresAt?: string
  paymentData?: string
  paymentMethodType?: string
  qrCodeData?: string
  type: 'qrCode'
  url?: string
}
type CheckoutRedirectAction = {
  data?: { [key: string]: string }
  method?: string
  paymentMethodType?: string
  type: 'redirect'
  url?: string
}
type CheckoutSDKAction = {
  paymentData?: string
  paymentMethodType?: string
  sdkData?: { [key: string]: string }
  type: 'sdk' | 'wechatpaySDK'
  url?: string
}
type CheckoutThreeDS2Action = {
  authorisationToken?: string
  paymentData?: string
  paymentMethodType?: string
  subtype?: string
  token?: string
  type: 'threeDS2'
  url?: string
}
type CheckoutVoucherAction = {
  alternativeReference?: string
  collectionInstitutionNumber?: string
  downloadUrl?: string
  entity?: string
  expiresAt?: string
  initialAmount?: Amount
  instructionsUrl?: string
  issuer?: string
  maskedTelephoneNumber?: string
  merchantName?: string
  merchantReference?: string
  passCreationToken?: string
  paymentData?: string
  paymentMethodType?: string
  reference?: string
  shopperEmail?: string
  shopperName?: string
  surcharge?: Amount
  totalAmount?: Amount
  type: 'voucher'
  url?: string
}
type FraudCheckResult = { accountScore: number; checkId: number; name: string }
type FraudResult = { accountScore: number; results?: FraudCheckResult[] }
type OpiResponse = { issuerId?: string; transToken?: string }
type CheckoutOrderResponse = {
  amount?: Amount
  expiresAt?: string
  orderData?: string
  pspReference: string
  reference?: string
  remainingAmount?: Amount
}
type ResponsePaymentMethod = { brand?: string; type?: string }
type PaymentValidationsNameResultRawResponse = {
  firstName?: string
  fullName?: string
  lastName?: string
  middleName?: string
  status?: string
}
type PaymentValidationsNameResultResponse = {
  firstName?: string
  fullName?: string
  lastName?: string
  middleName?: string
}
type PaymentValidationsNameResponse = {
  rawResponse?: PaymentValidationsNameResultRawResponse
  result?: PaymentValidationsNameResultResponse
  status?: 'notPerformed' | 'notSupported' | 'performed'
}
type PaymentValidationsResponse = { name?: PaymentValidationsNameResponse }
type ThreeDS2ResponseData = {
  acsChallengeMandated?: string
  acsOperatorID?: string
  acsReferenceNumber?: string
  acsSignedContent?: string
  acsTransID?: string
  acsURL?: string
  authenticationType?: string
  cardHolderInfo?: string
  cavvAlgorithm?: string
  challengeIndicator?: string
  dsReferenceNumber?: string
  dsTransID?: string
  exemptionIndicator?: string
  messageVersion?: string
  riskScore?: string
  sdkEphemPubKey?: string
  threeDSServerTransID?: string
  transStatus?: string
  transStatusReason?: string
}
type ThreeDS2Result = {
  authenticationValue?: string
  cavvAlgorithm?: string
  challengeCancel?: '01' | '02' | '03' | '04' | '05' | '06' | '07'
  dsTransID?: string
  eci?: string
  exemptionIndicator?:
    | 'lowValue'
    | 'secureCorporate'
    | 'trustedBeneficiary'
    | 'transactionRiskAnalysis'
  messageVersion?: string
  riskScore?: string
  threeDSRequestorChallengeInd?: '01' | '02' | '03' | '04' | '05' | '06'
  threeDSServerTransID?: string
  timestamp?: string
  transStatus?: string
  transStatusReason?: string
  whiteListStatus?: string
}
type PaymentResponse = {
  action?:
    | CheckoutAwaitAction
    | CheckoutBankTransferAction
    | CheckoutDelegatedAuthenticationAction
    | CheckoutNativeRedirectAction
    | CheckoutQrCodeAction
    | CheckoutRedirectAction
    | CheckoutSDKAction
    | CheckoutThreeDS2Action
    | CheckoutVoucherAction
  additionalData?: { [key: string]: string }
  amount?: Amount
  donationToken?: string
  fraudResult?: FraudResult
  merchantReference?: string
  opi?: OpiResponse
  order?: CheckoutOrderResponse
  paymentMethod?: ResponsePaymentMethod
  paymentValidations?: PaymentValidationsResponse
  pspReference?: string
  refusalReason?: string
  refusalReasonCode?: string
  resultCode?:
    | 'AuthenticationFinished'
    | 'AuthenticationNotRequired'
    | 'Authorised'
    | 'Cancelled'
    | 'ChallengeShopper'
    | 'Error'
    | 'IdentifyShopper'
    | 'PartiallyAuthorised'
    | 'Pending'
    | 'PresentToShopper'
    | 'Received'
    | 'RedirectShopper'
    | 'Refused'
    | 'Success'
  threeDS2ResponseData?: ThreeDS2ResponseData
  threeDS2Result?: ThreeDS2Result
  threeDSPaymentData?: string
}
type DonationPaymentResponse = {
  amount?: Amount
  donationAccount?: string
  id?: string
  merchantAccount?: string
  payment?: PaymentResponse
  reference?: string
  status?: 'completed' | 'pending' | 'refused'
}
type CheckoutNetworkTokenOption = { includeCryptogram?: boolean; useNetworkToken?: boolean }
type CheckoutForwardRequestOptions = {
  accountUpdate?: boolean
  dryRun?: boolean
  networkToken?: CheckoutNetworkTokenOption
  networkTxReferencePaths?: string[]
  tokenize?: boolean
  transactionLinkIdPaths?: string[]
}
type CheckoutForwardRequestCard = {
  cvc?: string
  encryptedCardNumber?: string
  encryptedExpiryMonth?: string
  encryptedExpiryYear?: string
  encryptedSecurityCode?: string
  expiryMonth?: string
  expiryYear?: string
  holderName?: string
  number?: string
  type?: 'scheme'
}
type CheckoutOutgoingForwardRequest = {
  body: string
  credentials?: string
  headers?: { [key: string]: string }
  httpMethod: 'post' | 'put' | 'patch'
  urlSuffix?: string
}
type CheckoutForwardRequest = {
  amount?: Amount
  baseUrl: string
  merchantAccount: string
  merchantReference?: string
  options?: CheckoutForwardRequestOptions
  paymentMethod?: CheckoutForwardRequestCard
  request: CheckoutOutgoingForwardRequest
  shopperReference?: string
  storedPaymentMethodId?: string
}
type CheckoutForwardAccountUpdateResult = {
  result?:
    | 'CardChanged'
    | 'CardExpiryChanged'
    | 'CloseAccount'
    | 'ContactCardAccountHolder'
    | 'Error'
    | 'NoChange'
}
type CheckoutForwardNetworkTokenResult = { swapped?: boolean }
type CheckoutForwardResponseFromUrl = {
  body?: string
  headers?: { [key: string]: string }
  status?: number
}
type CheckoutForwardResponse = {
  accountUpdate?: CheckoutForwardAccountUpdateResult
  merchantReference?: string
  networkToken?: CheckoutForwardNetworkTokenResult
  pspReference?: string
  response: CheckoutForwardResponseFromUrl
  storedPaymentMethodId?: string
}
type CreateOrderRequest = {
  amount: Amount
  expiresAt?: string
  merchantAccount: string
  reference: string
}
type CreateOrderResponse = {
  additionalData?: { [key: string]: string }
  amount: Amount
  expiresAt: string
  fraudResult?: FraudResult
  orderData: string
  pspReference?: string
  reference?: string
  refusalReason?: string
  remainingAmount: Amount
  resultCode: 'Success'
}
type EncryptedOrderData = { orderData: string; pspReference: string }
type CancelOrderRequest = { merchantAccount: string; order: EncryptedOrderData }
type CancelOrderResponse = { pspReference: string; resultCode: 'Received' }
type UtilityRequest = { originDomains: string[] }
type UtilityResponse = { originKeys?: { [key: string]: string } }
type Address = {
  city: string
  country: string
  houseNumberOrName: string
  postalCode: string
  stateOrProvince?: string
  street: string
}
type Name = { firstName: string; lastName: string }
type FundOrigin = {
  billingAddress?: Address
  shopperEmail?: string
  shopperName?: Name
  telephoneNumber?: string
  walletIdentifier?: string
}
type CardDetails = {
  billingSequenceNumber?: string
  brand?: string
  checkoutAttemptId?: string
  'cupsecureplus.smscode'?: string
  cvc?: string
  encryptedCard?: string
  encryptedCardNumber?: string
  encryptedExpiryMonth?: string
  encryptedExpiryYear?: string
  encryptedPassword?: string
  encryptedSecurityCode?: string
  expiryMonth?: string
  expiryYear?: string
  fastlaneData?: string
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  holderName?: string
  networkPaymentReference?: string
  number?: string
  recurringDetailReference?: string
  sdkData?: string
  shopperNotificationReference?: string
  srcCorrelationId?: string
  srcDigitalCardId?: string
  srcScheme?: string
  srcTokenReference?: string
  storeClickToPayProfile?: boolean
  storedPaymentMethodId?: string
  threeDS2SdkVersion?: string
  type?: 'bcmc' | 'scheme' | 'networkToken' | 'giftcard' | 'card' | 'clicktopay'
}
type SubMerchant = { city?: string; country?: string; mcc?: string; name?: string; taxId?: string }
type FundRecipient = {
  IBAN?: string
  billingAddress?: Address
  paymentMethod?: CardDetails
  shopperEmail?: string
  shopperName?: Name
  shopperReference?: string
  storedPaymentMethodId?: string
  subMerchant?: SubMerchant
  telephoneNumber?: string
  walletIdentifier?: string
  walletOwnerTaxId?: string
  walletPurpose?:
    | 'identifiedBoleto'
    | 'transferDifferentWallet'
    | 'transferOwnWallet'
    | 'transferSameWallet'
    | 'unidentifiedBoleto'
}
type InstallmentOption = {
  maxValue?: number
  plans?: (
    | 'bonus'
    | 'buynow_paylater'
    | 'interes_refund_prctg'
    | 'interest_bonus'
    | 'nointeres_refund_prctg'
    | 'nointerest_bonus'
    | 'refund_prctg'
    | 'regular'
    | 'revolving'
    | 'with_interest'
  )[]
  preselectedValue?: number
  values?: number[]
}
type PlatformChargebackLogic = {
  behavior?:
    | 'deductFromOneBalanceAccount'
    | 'deductAccordingToSplitRatio'
    | 'deductFromLiableAccount'
  costAllocationAccount?: string
  targetAccount?: string
}
type RiskData = {
  clientData?: string
  customFields?: { [key: string]: string }
  fraudOffset?: number
  profileReference?: string
}
type SplitAmount = { currency?: string; value: bigint }
type Split = {
  account?: string
  amount?: SplitAmount
  description?: string
  reference?: string
  type:
    | 'AcquiringFees'
    | 'AdyenCommission'
    | 'AdyenFees'
    | 'AdyenMarkup'
    | 'BalanceAccount'
    | 'Commission'
    | 'Default'
    | 'Interchange'
    | 'MarketPlace'
    | 'PaymentFee'
    | 'Remainder'
    | 'SchemeFee'
    | 'Surcharge'
    | 'Tip'
    | 'TopUp'
    | 'VAT'
}
type CheckoutSessionThreeDS2RequestData = {
  homePhone?: Phone
  mobilePhone?: Phone
  threeDSRequestorChallengeInd?: '01' | '02' | '03' | '04' | '05' | '06'
  workPhone?: Phone
}
type PaymentLinkRequest = {
  allowedPaymentMethods?: string[]
  amount: Amount
  applicationInfo?: ApplicationInfo
  billingAddress?: Address
  blockedPaymentMethods?: string[]
  captureDelayHours?: number
  countryCode?: string
  dateOfBirth?: string
  deliverAt?: string
  deliveryAddress?: Address
  description?: string
  expiresAt?: string
  fundOrigin?: FundOrigin
  fundRecipient?: FundRecipient
  installmentOptions?: { [key: string]: InstallmentOption }
  lineItems?: LineItem[]
  manualCapture?: boolean
  mcc?: string
  merchantAccount: string
  merchantOrderReference?: string
  metadata?: { [key: string]: string }
  platformChargebackLogic?: PlatformChargebackLogic
  recurringProcessingModel?: 'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'
  reference: string
  requiredShopperFields?: (
    | 'billingAddress'
    | 'deliveryAddress'
    | 'shopperEmail'
    | 'shopperName'
    | 'telephoneNumber'
  )[]
  returnUrl?: string
  reusable?: boolean
  riskData?: RiskData
  shopperEmail?: string
  shopperLocale?: string
  shopperName?: Name
  shopperReference?: string
  shopperStatement?: string
  showRemovePaymentMethodButton?: boolean
  socialSecurityNumber?: string
  splitCardFundingSources?: boolean
  splits?: Split[]
  store?: string
  storePaymentMethodMode?: 'askForConsent' | 'disabled' | 'enabled'
  telephoneNumber?: string
  themeId?: string
  threeDS2RequestData?: CheckoutSessionThreeDS2RequestData
}
type PaymentLinkResponse = {
  allowedPaymentMethods?: string[]
  amount: Amount
  applicationInfo?: ApplicationInfo
  billingAddress?: Address
  blockedPaymentMethods?: string[]
  captureDelayHours?: number
  countryCode?: string
  dateOfBirth?: string
  deliverAt?: string
  deliveryAddress?: Address
  description?: string
  expiresAt?: string
  fundOrigin?: FundOrigin
  fundRecipient?: FundRecipient
  id: string
  installmentOptions?: { [key: string]: InstallmentOption }
  lineItems?: LineItem[]
  manualCapture?: boolean
  mcc?: string
  merchantAccount: string
  merchantOrderReference?: string
  metadata?: { [key: string]: string }
  platformChargebackLogic?: PlatformChargebackLogic
  recurringProcessingModel?: 'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'
  reference: string
  requiredShopperFields?: (
    | 'billingAddress'
    | 'deliveryAddress'
    | 'shopperEmail'
    | 'shopperName'
    | 'telephoneNumber'
  )[]
  returnUrl?: string
  reusable?: boolean
  riskData?: RiskData
  shopperEmail?: string
  shopperLocale?: string
  shopperName?: Name
  shopperReference?: string
  shopperStatement?: string
  showRemovePaymentMethodButton?: boolean
  socialSecurityNumber?: string
  splitCardFundingSources?: boolean
  splits?: Split[]
  status: 'active' | 'completed' | 'expired' | 'paid' | 'paymentPending'
  store?: string
  storePaymentMethodMode?: 'askForConsent' | 'disabled' | 'enabled'
  telephoneNumber?: string
  themeId?: string
  threeDS2RequestData?: CheckoutSessionThreeDS2RequestData
  updatedAt?: string
  url: string
}
type UpdatePaymentLinkRequest = { status: 'expired' }
type PaymentMethodsRequest = {
  additionalData?: { [key: string]: string }
  allowedPaymentMethods?: string[]
  amount?: Amount
  blockedPaymentMethods?: string[]
  browserInfo?: BrowserInfo
  channel?: 'iOS' | 'Android' | 'Web'
  countryCode?: string
  merchantAccount: string
  order?: EncryptedOrderData
  shopperConversionId?: string
  shopperEmail?: string
  shopperIP?: string
  shopperLocale?: string
  shopperReference?: string
  splitCardFundingSources?: boolean
  store?: string
  storeFiltrationMode?: 'exclusive' | 'inclusive' | 'skipFilter'
  telephoneNumber?: string
}
type AppIdentifierInfo = { androidPackageId?: string; iosScheme?: string }
type PaymentMethodUPIApps = { appIdentifierInfo?: AppIdentifierInfo; id: string; name: string }
type PaymentMethodGroup = { name?: string; paymentMethodData?: string; type?: string }
type Item = { id?: string; name?: string }
type SubInputDetail = {
  configuration?: { [key: string]: string }
  items?: Item[]
  key?: string
  optional?: boolean
  type?: string
  value?: string
}
type InputDetail = {
  configuration?: { [key: string]: string }
  details?: SubInputDetail[]
  inputDetails?: SubInputDetail[]
  itemSearchUrl?: string
  items?: Item[]
  key?: string
  optional?: boolean
  type?: string
  value?: string
}
type PaymentMethodIssuer = { disabled?: boolean; id: string; name: string }
type PaymentMethod = {
  apps?: PaymentMethodUPIApps[]
  brand?: string
  brands?: string[]
  configuration?: { [key: string]: string }
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  group?: PaymentMethodGroup
  inputDetails?: InputDetail[]
  issuers?: PaymentMethodIssuer[]
  name?: string
  promoted?: boolean
  type?: string
}
type StoredPaymentMethod = {
  bankAccountNumber?: string
  bankLocationId?: string
  brand?: string
  cashtag?: string
  expiryMonth?: string
  expiryYear?: string
  externalToken?: string
  holderName?: string
  iban?: string
  id?: string
  label?: string
  lastFour?: string
  name?: string
  networkTxReference?: string
  ownerName?: string
  shopperEmail?: string
  supportedRecurringProcessingModels?: string[]
  supportedShopperInteractions?: string[]
  type?: string
}
type PaymentMethodsResponse = {
  paymentMethods?: PaymentMethod[]
  storedPaymentMethods?: StoredPaymentMethod[]
}
type ForexQuote = {
  account?: string
  accountType?: string
  baseAmount?: Amount
  basePoints: number
  buy?: Amount
  interbank?: Amount
  reference?: string
  sell?: Amount
  signature?: string
  source?: string
  type?: string
  validTill: string
}
type Installments = {
  extra?: number
  plan?:
    | 'bonus'
    | 'buynow_paylater'
    | 'interes_refund_prctg'
    | 'interest_bonus'
    | 'nointeres_refund_prctg'
    | 'nointerest_bonus'
    | 'refund_prctg'
    | 'regular'
    | 'revolving'
    | 'with_interest'
  value: number
}
type Recurring = {
  contract?: 'ONECLICK' | 'ONECLICK,RECURRING' | 'RECURRING' | 'PAYOUT' | 'EXTERNAL'
  recurringDetailName?: string
  recurringExpiry?: string
  recurringFrequency?: string
  tokenService?: 'VISATOKENSERVICE' | 'MCTOKENSERVICE' | 'AMEXTOKENSERVICE' | 'TOKEN_SHARING'
}
type ThreeDS2RequestData = {
  acctInfo?: AcctInfo
  acctType?: '01' | '02' | '03'
  acquirerBIN?: string
  acquirerMerchantID?: string
  addrMatch?: 'Y' | 'N'
  authenticationOnly?: boolean
  challengeIndicator?:
    | 'noPreference'
    | 'requestNoChallenge'
    | 'requestChallenge'
    | 'requestChallengeAsMandate'
  deviceChannel: string
  deviceRenderOptions?: DeviceRenderOptions
  homePhone?: Phone
  mcc?: string
  merchantName?: string
  messageVersion?: string
  mobilePhone?: Phone
  notificationURL?: string
  payTokenInd?: boolean
  paymentAuthenticationUseCase?: string
  purchaseInstalData?: string
  recurringExpiry?: string
  recurringFrequency?: string
  sdkAppID?: string
  sdkEncData?: string
  sdkEphemPubKey?: SDKEphemPubKey
  sdkMaxTimeout?: number
  sdkReferenceNumber?: string
  sdkTransID?: string
  sdkVersion?: string
  threeDSCompInd?: string
  threeDSRequestorAuthenticationInd?: string
  threeDSRequestorAuthenticationInfo?: ThreeDSRequestorAuthenticationInfo
  threeDSRequestorChallengeInd?: '01' | '02' | '03' | '04' | '05' | '06'
  threeDSRequestorID?: string
  threeDSRequestorName?: string
  threeDSRequestorPriorAuthenticationInfo?: ThreeDSRequestorPriorAuthenticationInfo
  threeDSRequestorURL?: string
  transType?: '01' | '03' | '10' | '11' | '28'
  transactionType?:
    | 'goodsOrServicePurchase'
    | 'checkAcceptance'
    | 'accountFunding'
    | 'quasiCashTransaction'
    | 'prepaidActivationAndLoad'
  whiteListStatus?: string
  workPhone?: Phone
}
type BalanceCheckRequest = {
  accountInfo?: AccountInfo
  additionalAmount?: Amount
  additionalData?: { [key: string]: string }
  amount: Amount
  applicationInfo?: ApplicationInfo
  billingAddress?: Address
  browserInfo?: BrowserInfo
  captureDelayHours?: number
  dateOfBirth?: string
  dccQuote?: ForexQuote
  deliveryAddress?: Address
  deliveryDate?: string
  deviceFingerprint?: string
  fraudOffset?: number
  installments?: Installments
  localizedShopperStatement?: { [key: string]: string }
  mcc?: string
  merchantAccount: string
  merchantOrderReference?: string
  merchantRiskIndicator?: MerchantRiskIndicator
  metadata?: { [key: string]: string }
  orderReference?: string
  paymentMethod: { [key: string]: string }
  recurring?: Recurring
  recurringProcessingModel?: 'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'
  reference?: string
  selectedBrand?: string
  selectedRecurringDetailReference?: string
  sessionId?: string
  shopperEmail?: string
  shopperIP?: string
  shopperInteraction?: 'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'
  shopperLocale?: string
  shopperName?: Name
  shopperReference?: string
  shopperStatement?: string
  socialSecurityNumber?: string
  splits?: Split[]
  store?: string
  telephoneNumber?: string
  threeDS2RequestData?: ThreeDS2RequestData
  threeDSAuthenticationOnly?: boolean
  totalsGroup?: string
  trustedShopper?: boolean
}
type BalanceCheckResponse = {
  additionalData?: { [key: string]: string }
  balance: Amount
  fraudResult?: FraudResult
  pspReference?: string
  refusalReason?: string
  resultCode: 'Success' | 'NotEnoughBalance' | 'Failed'
  transactionLimit?: Amount
}
type CheckoutBankAccount = {
  accountType?: 'balance' | 'checking' | 'deposit' | 'general' | 'other' | 'payment' | 'savings'
  bankAccountNumber?: string
  bankCity?: string
  bankLocationId?: string
  bankName?: string
  bic?: string
  countryCode?: string
  iban?: string
  ownerName?: string
  taxId?: string
}
type Company = {
  homepage?: string
  name?: string
  registrationNumber?: string
  registryLocation?: string
  taxId?: string
  type?: string
}
type Agency = { invoiceNumber?: string; planName?: string }
type Leg = {
  carrierCode?: string
  classOfTravel?: string
  dateOfTravel?: string
  departureAirportCode?: string
  departureTax?: bigint
  destinationAirportCode?: string
  fareBasisCode?: string
  flightNumber?: string
  stopOverCode?: string
}
type Passenger = {
  dateOfBirth?: string
  firstName?: string
  lastName?: string
  phoneNumber?: string
  travellerType?: string
}
type Ticket = { issueAddress?: string; issueDate?: string; number?: string }
type TravelAgency = { code?: string; name?: string }
type Airline = {
  agency?: Agency
  boardingFee?: bigint
  code?: string
  computerizedReservationSystem?: string
  customerReferenceNumber?: string
  designatorCode?: string
  documentType?: string
  flightDate?: string
  legs?: Leg[]
  passengerName: string
  passengers?: Passenger[]
  ticket?: Ticket
  travelAgency?: TravelAgency
}
type PickupInfo = { city?: string; countryCode?: string; date?: string; stateOrProvince?: string }
type RentalSurcharges = { fuel?: bigint; insurance?: bigint; oneWayDropOff?: bigint }
type ReturnInfo = {
  city?: string
  countryCode?: string
  date?: string
  locationId?: string
  stateOrProvince?: string
}
type CarRental = {
  customerServicePhoneNumber?: string
  noShow?: boolean
  pickupInfo?: PickupInfo
  rateType?: 'daily' | 'weekly'
  rentalAgreementNumber?: string
  rentalClassId?: string
  rentalDays?: number
  rentalRate?: bigint
  rentalSurcharges?: RentalSurcharges
  renterName: string
  returnInfo?: ReturnInfo
  taxExempt?: boolean
}
type Healthcare = {
  dentalValue?: bigint
  otherMedicalValue?: bigint
  prescriptionValue?: bigint
  totalHealthcareValue: bigint
  visionPrescriptionValue?: bigint
}
type Destination = { countryCode?: string; postalCode?: string; stateOrProvince?: string }
type ItemDetailLine = {
  commodityCode?: string
  description?: string
  discountAmount?: bigint
  productCode?: string
  quantity?: bigint
  totalAmount?: bigint
  unitOfMeasure?: string
  unitPrice?: bigint
}
type LevelTwoThree = {
  customerReferenceNumber?: string
  destination?: Destination
  dutyAmount?: bigint
  freightAmount?: bigint
  itemDetailLines?: ItemDetailLine[]
  orderDate?: string
  shipFromPostalCode?: string
  totalTaxAmount?: bigint
}
type Folio = { cashAdvances?: bigint; number?: string }
type Room = { numberOfNights?: number; rate?: bigint }
type Lodging = {
  checkInDate?: string
  checkOutDate?: string
  customerServicePhoneNumber?: string
  fireSafetyCompliance?: boolean
  folio?: Folio
  foodBeverageCharges?: bigint
  lodgingChargeType?: 'advanceDeposit' | 'noShow' | 'stay'
  noShow?: boolean
  prepaidExpenses?: bigint
  propertyPhoneNumber?: string
  renterName?: string
  rooms?: Room[]
  totalRoomTax?: bigint
  totalTax?: bigint
}
type TemporaryServices = {
  employeeName?: string
  endDate?: string
  hourRate?: number
  hoursWorked?: number
  jobDescription?: string
  serviceRequestor?: string
  startDate?: string
}
type EnhancedSchemeData = {
  airline?: Airline
  carRental?: CarRental
  healthcare?: Healthcare
  levelTwoThree?: LevelTwoThree
  lodging?: Lodging
  temporaryServices?: TemporaryServices
}
type Mandate = {
  amount: string
  amountRule?: 'max' | 'exact'
  billingAttemptsRule?: 'on' | 'before' | 'after'
  billingDay?: string
  count?: string
  endsAt: string
  frequency:
    | 'adhoc'
    | 'daily'
    | 'weekly'
    | 'biWeekly'
    | 'monthly'
    | 'quarterly'
    | 'halfYearly'
    | 'yearly'
  remarks?: string
  startsAt?: string
}
type OpiRequest = { includeIssuerId?: boolean; includeTransToken?: boolean }
type AchDetails = {
  accountHolderType?: 'business' | 'personal'
  bankAccountNumber?: string
  bankAccountType?: 'balance' | 'checking' | 'deposit' | 'general' | 'other' | 'payment' | 'savings'
  bankLocationId?: string
  checkoutAttemptId?: string
  encryptedBankAccountNumber?: string
  encryptedBankLocationId?: string
  ownerName?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  transferInstrumentId?: string
  type?: 'ach' | 'ach_plaid'
}
type AffirmDetails = {
  checkoutAttemptId?: string
  financingProgram?: string
  sdkData?: string
  type?: 'affirm'
}
type AfterpayDetails = {
  billingAddress?: string
  checkoutAttemptId?: string
  deliveryAddress?: string
  personalDetails?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type: 'afterpay_default' | 'afterpaytouch' | 'afterpaytouch_US' | 'afterpay_b2b' | 'clearpay'
}
type AlmaDetails = {
  checkoutAttemptId?: string
  feeType?: 'merchantPays' | 'shopperPays'
  sdkData?: string
  type?: 'alma'
}
type AmazonPayDetails = {
  amazonPayToken?: string
  checkoutAttemptId?: string
  checkoutSessionId?: string
  sdkData?: string
  type?: 'amazonpay'
}
type AncvDetails = {
  beneficiaryId?: string
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'ancv'
}
type AndroidPayDetails = { checkoutAttemptId?: string; sdkData?: string; type?: 'androidpay' }
type ApplePayDetails = {
  applePayToken: string
  checkoutAttemptId?: string
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'applepay'
}
type AuPayDetails = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'aupay'
}
type BacsDirectDebitDetails = {
  bankAccountNumber?: string
  bankLocationId?: string
  checkoutAttemptId?: string
  holderName?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  transferInstrumentId?: string
  type?: 'directdebit_GB'
}
type BillDeskDetails = {
  checkoutAttemptId?: string
  issuer: string
  sdkData?: string
  type: 'billdesk_online' | 'billdesk_wallet'
}
type BlikDetails = {
  blikCode?: string
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'blik'
}
type CashAppDetails = {
  cashtag?: string
  checkoutAttemptId?: string
  customerId?: string
  grantId?: string
  onFileGrantId?: string
  recurringDetailReference?: string
  requestId?: string
  sdkData?: string
  storedPaymentMethodId?: string
  subtype?: string
  type?: 'cashapp'
}
type CellulantDetails = {
  checkoutAttemptId?: string
  issuer?: string
  sdkData?: string
  type?: 'cellulant'
}
type DBaraiDetails = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'dbarai'
}
type DirectDebitAuDetails = {
  bankAccountNumber?: string
  bankBranchCode?: string
  checkoutAttemptId?: string
  holderName: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'directdebit_AU'
}
type DokuDetails = {
  checkoutAttemptId?: string
  firstName: string
  lastName: string
  sdkData?: string
  shopperEmail: string
  type:
    | 'doku_mandiri_va'
    | 'doku_cimb_va'
    | 'doku_danamon_va'
    | 'doku_bni_va'
    | 'doku_permata_lite_atm'
    | 'doku_bri_va'
    | 'doku_bca_va'
    | 'doku_alfamart'
    | 'doku_indomaret'
    | 'doku_wallet'
    | 'doku_ovo'
}
type DragonpayDetails = {
  checkoutAttemptId?: string
  issuer: string
  sdkData?: string
  shopperEmail?: string
  type:
    | 'dragonpay_ebanking'
    | 'dragonpay_otc_banking'
    | 'dragonpay_otc_non_banking'
    | 'dragonpay_otc_philippines'
}
type EBankingFinlandDetails = {
  checkoutAttemptId?: string
  issuer?: string
  sdkData?: string
  type: 'ebanking_FI'
}
type EcontextVoucherDetails = {
  checkoutAttemptId?: string
  firstName: string
  lastName: string
  sdkData?: string
  shopperEmail: string
  telephoneNumber: string
  type:
    | 'econtext_seven_eleven'
    | 'econtext_online'
    | 'econtext'
    | 'econtext_stores'
    | 'econtext_atm'
}
type EftDetails = {
  bankAccountNumber?: string
  bankCode?: string
  bankLocationId?: string
  checkoutAttemptId?: string
  ownerName?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'eft_directdebit_CA'
}
type ExternalTokenDetails = {
  checkoutAttemptId?: string
  expiryMonth?: string
  expiryYear?: string
  holderName?: string
  number?: string
  storeClickToPayProfile?: boolean
  storedPaymentMethodId: string
  subtype: 'hilton'
  type: 'externalToken'
}
type FastlaneDetails = {
  checkoutAttemptId?: string
  fastlaneData: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type: 'fastlane'
}
type GenericIssuerPaymentMethodDetails = {
  checkoutAttemptId?: string
  issuer: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type: 'onlineBanking_PL' | 'eps' | 'onlineBanking_SK' | 'onlineBanking_CZ' | 'onlinebanking_IN'
}
type GooglePayDetails = {
  checkoutAttemptId?: string
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  googlePayCardNetwork?: string
  googlePayToken: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  threeDS2SdkVersion?: string
  type?: 'googlepay'
}
type IdealDetails = {
  checkoutAttemptId?: string
  issuer?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'ideal'
}
type KlarnaDetails = {
  billingAddress?: string
  checkoutAttemptId?: string
  deliveryAddress?: string
  merchantData?: string
  personalDetails?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  subtype?: string
  type:
    | 'klarna'
    | 'klarnapayments'
    | 'klarnapayments_account'
    | 'klarnapayments_b2b'
    | 'klarna_paynow'
    | 'klarna_account'
    | 'klarna_b2b'
}
type KlarnaNetworkDetails = {
  checkoutAttemptId?: string
  klarnaNetworkData?: string
  klarnaNetworkPaymentAccountId?: string
  klarnaNetworkSessionToken?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  subtype?: 'redirect' | 'sdk'
  type: 'klarna_network'
}
type MasterpassDetails = {
  checkoutAttemptId?: string
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  masterpassTransactionId: string
  sdkData?: string
  type?: 'masterpass'
}
type MbwayDetails = {
  checkoutAttemptId?: string
  sdkData?: string
  shopperEmail: string
  telephoneNumber: string
  type?: 'mbway'
}
type MobilePayDetails = { checkoutAttemptId?: string; sdkData?: string; type?: 'mobilepay' }
type MolPayDetails = {
  checkoutAttemptId?: string
  issuer: string
  sdkData?: string
  type: 'molpay_ebanking_fpx_MY' | 'molpay_ebanking_TH'
}
type OpenInvoiceDetails = {
  billingAddress?: string
  checkoutAttemptId?: string
  deliveryAddress?: string
  personalDetails?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'openinvoice' | 'afterpay_directdebit' | 'atome_pos'
}
type PayByBankAISDirectDebitDetails = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type: 'paybybank_AIS_DD'
}
type PayByBankCADirectDebitDetails = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type: 'paybybank_ca'
}
type PayByBankDetails = {
  checkoutAttemptId?: string
  issuer?: string
  sdkData?: string
  type: 'paybybank'
}
type PayPalDetails = {
  checkoutAttemptId?: string
  orderID?: string
  payeePreferred?: string
  payerID?: string
  payerSelected?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  subtype?: 'express' | 'redirect' | 'sdk'
  type: 'paypal'
}
type PayPayDetails = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'paypay'
}
type PayToDetails = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  shopperAccountIdentifier?: string
  storedPaymentMethodId?: string
  type?: 'payto'
}
type PayUUpiDetails = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  shopperNotificationReference?: string
  storedPaymentMethodId?: string
  type: 'payu_IN_upi'
  virtualPaymentAddress?: string
}
type PayWithGoogleDetails = {
  checkoutAttemptId?: string
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  googlePayToken: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  threeDS2SdkVersion?: string
  type?: 'paywithgoogle'
}
type PaymentDetails = {
  checkoutAttemptId?: string
  sdkData?: string
  type?:
    | 'alipay'
    | 'multibanco'
    | 'bankTransfer'
    | 'bankTransfer_IBAN'
    | 'paynow'
    | 'affirm_pos'
    | 'iris'
    | 'wero'
    | 'trustly'
    | 'trustlyvector'
    | 'oney'
    | 'facilypay'
    | 'facilypay_3x'
    | 'facilypay_4x'
    | 'facilypay_6x'
    | 'facilypay_10x'
    | 'facilypay_12x'
    | 'unionpay'
    | 'kcp_banktransfer'
    | 'kcp_payco'
    | 'kcp_creditcard'
    | 'wechatpaySDK'
    | 'wechatpayQR'
    | 'wechatpayWeb'
    | 'molpay_boost'
    | 'wallet_IN'
    | 'payu_IN_cashcard'
    | 'payu_IN_nb'
    | 'paytm'
    | 'molpay_ebanking_VN'
    | 'molpay_ebanking_MY'
    | 'molpay_ebanking_direct_MY'
    | 'swish'
    | 'bizum'
    | 'walley'
    | 'walley_b2b'
    | 'paypo'
    | 'satispay'
    | 'scalapay'
    | 'scalapay_3x'
    | 'scalapay_4x'
    | 'molpay_fpx'
    | 'payme'
    | 'payme_pos'
    | 'konbini'
    | 'directEbanking'
    | 'boletobancario'
    | 'cashticket'
    | 'ikano'
    | 'karenmillen'
    | 'oasis'
    | 'warehouse'
    | 'primeiropay_boleto'
    | 'mada'
    | 'benefit'
    | 'knet'
    | 'omannet'
    | 'kcp_naverpay'
    | 'fawry'
    | 'atome'
    | 'naps'
    | 'nordea'
    | 'boletobancario_bradesco'
    | 'boletobancario_itau'
    | 'boletobancario_santander'
    | 'boletobancario_bancodobrasil'
    | 'boletobancario_hsbc'
    | 'molpay_maybank2u'
    | 'molpay_cimb'
    | 'molpay_rhb'
    | 'molpay_amb'
    | 'molpay_hlb'
    | 'molpay_affin_epg'
    | 'molpay_bankislam'
    | 'molpay_publicbank'
    | 'fpx_agrobank'
    | 'touchngo'
    | 'maybank2u_mae'
    | 'duitnow'
    | 'promptpay'
    | 'twint_pos'
    | 'alipay_hk'
    | 'alipay_hk_web'
    | 'alipay_hk_wap'
    | 'alipay_wap'
    | 'balanceplatform'
}
type PixRecurring = {
  billingDate?: string
  businessDayOnly?: boolean
  endsAt?: string
  frequency?: 'weekly' | 'monthly' | 'quarterly' | 'half-yearly' | 'yearly'
  minAmount?: Amount
  originalPspReference?: string
  recurringAmount?: Amount
  recurringStatement?: string
  retryPolicy?: boolean
  startsAt?: string
}
type PixDetails = {
  checkoutAttemptId?: string
  pixRecurring?: PixRecurring
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'pix'
}
type ConfidenceScore = { errors?: string[]; score?: number }
type ScreenDimensions = { height?: number; width?: number }
type PixPayByBankRiskSignals = {
  confidenceScore?: ConfidenceScore
  elapsedTimeSinceBoot?: bigint
  isRootedDevice?: boolean
  language?: string
  osVersion?: string
  screenBrightness?: number
  screenDimensions?: ScreenDimensions
  userTimeZoneOffset?: number
}
type PixPayByBankDetails = {
  checkoutAttemptId?: string
  deviceId?: string
  issuer?: string
  recurringDetailReference?: string
  riskSignals?: PixPayByBankRiskSignals
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'paybybank_pix'
}
type PseDetails = {
  bank: string
  checkoutAttemptId?: string
  clientType: string
  identification: string
  identificationType: string
  sdkData?: string
  type?: 'pse_payulatam'
}
type RakutenPayDetails = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'rakutenpay'
}
type RatepayDetails = {
  billingAddress?: string
  checkoutAttemptId?: string
  deliveryAddress?: string
  personalDetails?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type: 'ratepay' | 'ratepay_directdebit'
}
type RivertyDetails = {
  billingAddress?: string
  checkoutAttemptId?: string
  deliveryAddress?: string
  deviceFingerprint?: string
  iban?: string
  merchantData?: string
  personalDetails?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  subtype?: string
  type: 'riverty' | 'riverty_account' | 'riverty_installments' | 'sepadirectdebit_riverty'
}
type SamsungPayDetails = {
  checkoutAttemptId?: string
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  recurringDetailReference?: string
  samsungPayToken: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'samsungpay'
}
type SepaDirectDebitDetails = {
  checkoutAttemptId?: string
  dueDate?: string
  iban?: string
  ownerName?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  transferInstrumentId?: string
  type?: 'sepadirectdebit' | 'sepadirectdebit_amazonpay'
}
type StoredPaymentMethodDetails = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?:
    | 'alipay_plus'
    | 'alipay_plus_alipay_cn'
    | 'alipay_plus_alipay_hk'
    | 'alipay_plus_dana'
    | 'alipay_plus_gcash'
    | 'alipay_plus_kakaopay'
    | 'alipay_plus_kplus'
    | 'alipay_plus_naverpay'
    | 'alipay_plus_rabbitlinepay'
    | 'alipay_plus_tosspay'
    | 'alipay_plus_touchngo'
    | 'alipay_plus_truemoney'
    | 'bcmc_mobile'
    | 'bcmc_mobile_QR'
    | 'bcmc_mobile_app'
    | 'momo_wallet'
    | 'momo_wallet_app'
    | 'revolutpay'
    | 'paymaya_wallet'
    | 'grabpay_SG'
    | 'grabpay_MY'
    | 'grabpay_TH'
    | 'grabpay_ID'
    | 'grabpay_VN'
    | 'grabpay_PH'
    | 'oxxo'
    | 'gcash'
    | 'dana'
    | 'kakaopay'
    | 'truemoney'
    | 'paysafecard'
    | 'gopay_wallet'
}
type TwintDetails = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  subtype?: string
  type?: 'twint'
}
type UpiCollectDetails = {
  billingSequenceNumber?: string
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  shopperNotificationReference?: string
  storedPaymentMethodId?: string
  type: 'upi_collect'
  virtualPaymentAddress?: string
}
type UpiIntentDetails = {
  appId?: string
  billingSequenceNumber?: string
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  shopperNotificationReference?: string
  storedPaymentMethodId?: string
  type: 'upi_intent'
}
type UpiQrDetails = {
  billingSequenceNumber?: string
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  shopperNotificationReference?: string
  storedPaymentMethodId?: string
  type: 'upi_qr'
}
type VippsDetails = {
  checkoutAttemptId?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  telephoneNumber: string
  type?: 'vipps'
}
type VisaCheckoutDetails = {
  checkoutAttemptId?: string
  fundingSource?: 'credit' | 'debit' | 'prepaid'
  sdkData?: string
  type?: 'visacheckout'
  visaCheckoutCallId: string
}
type WeChatPayDetails = {
  checkoutAttemptId?: string
  sdkData?: string
  type?: 'wechatpay' | 'wechatpay_pos'
}
type WeChatPayMiniProgramDetails = {
  appId?: string
  checkoutAttemptId?: string
  openid?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'wechatpayMiniProgram'
}
type ZipDetails = {
  checkoutAttemptId?: string
  clickAndCollect?: string
  recurringDetailReference?: string
  sdkData?: string
  storedPaymentMethodId?: string
  type?: 'zip' | 'zip_pos'
}
type PaymentValidationsNameRequest = { status: string }
type PaymentValidations = { name?: PaymentValidationsNameRequest }
type TokenizedShopperTaxIdentification = { verifiedShopperTaxIdentificationToken: string }
type ShopperTaxInfo = { taxCountryCode: string; taxIdentificationNumber: string }
type SubMerchantInfo = {
  address?: BillingAddress
  amount?: Amount
  email?: string
  id?: string
  mcc?: string
  name?: string
  phoneNumber?: string
  registeredSince?: string
  taxId?: string
  url?: string
}
type Surcharge = { value: bigint }
type TokenizedTaxCalculation = { taxCalculationToken: string }
type ThirdPartyTokenRedundancyInfo = {
  requestParameters?: { [key: string]: string }
  requestTemplateCode: string
}
type PaymentRequest = {
  accountInfo?: AccountInfo
  additionalAmount?: Amount
  additionalData?: { [key: string]: string }
  amount: Amount
  applicationInfo?: ApplicationInfo
  authenticationData?: AuthenticationData
  bankAccount?: CheckoutBankAccount
  billingAddress?: BillingAddress
  browserInfo?: BrowserInfo
  captureDelayHours?: number
  channel?: 'iOS' | 'Android' | 'Web'
  checkoutAttemptId?: string
  company?: Company
  countryCode?: string
  dateOfBirth?: string
  dccQuote?: ForexQuote
  deliverAt?: string
  deliveryAddress?: DeliveryAddress
  deliveryDate?: string
  deviceFingerprint?: string
  enableOneClick?: boolean
  enablePayOut?: boolean
  enableRecurring?: boolean
  enhancedSchemeData?: EnhancedSchemeData
  entityType?: 'NaturalPerson' | 'CompanyName'
  fraudOffset?: number
  fundOrigin?: FundOrigin
  fundRecipient?: FundRecipient
  industryUsage?: 'delayedCharge' | 'installment' | 'noShow'
  installments?: Installments
  lineItems?: LineItem[]
  localizedShopperStatement?: { [key: string]: string }
  mandate?: Mandate
  mcc?: string
  merchantAccount: string
  merchantOrderReference?: string
  merchantRiskIndicator?: MerchantRiskIndicator
  metadata?: { [key: string]: string }
  mpiData?: ThreeDSecureData
  opi?: OpiRequest
  order?: EncryptedOrderData
  orderReference?: string
  origin?: string
  paymentMethod:
    | AchDetails
    | AffirmDetails
    | AfterpayDetails
    | AlmaDetails
    | AmazonPayDetails
    | AncvDetails
    | AndroidPayDetails
    | ApplePayDetails
    | AuPayDetails
    | BacsDirectDebitDetails
    | BillDeskDetails
    | BlikDetails
    | CardDetails
    | CashAppDetails
    | CellulantDetails
    | DBaraiDetails
    | DirectDebitAuDetails
    | DokuDetails
    | DragonpayDetails
    | EBankingFinlandDetails
    | EcontextVoucherDetails
    | EftDetails
    | ExternalTokenDetails
    | FastlaneDetails
    | GenericIssuerPaymentMethodDetails
    | GooglePayDetails
    | IdealDetails
    | KlarnaDetails
    | KlarnaNetworkDetails
    | MasterpassDetails
    | MbwayDetails
    | MobilePayDetails
    | MolPayDetails
    | OpenInvoiceDetails
    | PayByBankAISDirectDebitDetails
    | PayByBankCADirectDebitDetails
    | PayByBankDetails
    | PayPalDetails
    | PayPayDetails
    | PayToDetails
    | PayUUpiDetails
    | PayWithGoogleDetails
    | PaymentDetails
    | PixDetails
    | PixPayByBankDetails
    | PseDetails
    | RakutenPayDetails
    | RatepayDetails
    | RivertyDetails
    | SamsungPayDetails
    | SepaDirectDebitDetails
    | StoredPaymentMethodDetails
    | TwintDetails
    | UpiCollectDetails
    | UpiIntentDetails
    | UpiQrDetails
    | VippsDetails
    | VisaCheckoutDetails
    | WeChatPayDetails
    | WeChatPayMiniProgramDetails
    | ZipDetails
  paymentValidations?: PaymentValidations
  platformChargebackLogic?: PlatformChargebackLogic
  recurringExpiry?: string
  recurringFrequency?: string
  recurringProcessingModel?: 'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'
  redirectFromIssuerMethod?: string
  redirectToIssuerMethod?: string
  reference: string
  returnUrl: string
  riskData?: RiskData
  sessionValidity?: string
  shopperConversionId?: string
  shopperEmail?: string
  shopperIP?: string
  shopperInteraction?: 'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'
  shopperLocale?: string
  shopperName?: ShopperName
  shopperReference?: string
  shopperStatement?: string
  shopperTaxIdentification?: TokenizedShopperTaxIdentification
  shopperTaxInfo?: ShopperTaxInfo
  socialSecurityNumber?: string
  splits?: Split[]
  store?: string
  storePaymentMethod?: boolean
  subMerchants?: SubMerchantInfo[]
  surcharge?: Surcharge
  taxCalculation?: TokenizedTaxCalculation
  telephoneNumber?: string
  thirdPartyTokenRedundancyInfo?: ThirdPartyTokenRedundancyInfo
  threeDS2RequestData?: ThreeDS2RequestFields
  threeDSAuthenticationOnly?: boolean
  trustedShopper?: boolean
}
type DetailsRequestAuthenticationData = { authenticationOnly?: boolean }
type PaymentCompletionDetails = {
  MD?: string
  PaReq?: string
  PaRes?: string
  authorization_token?: string
  billingToken?: string
  'cupsecureplus.smscode'?: string
  facilitatorAccessToken?: string
  oneTimePasscode?: string
  orderID?: string
  payerID?: string
  payload?: string
  paymentID?: string
  paymentStatus?: string
  redirectResult?: string
  resultCode?: string
  returnUrlQueryString?: string
  threeDSResult?: string
  'threeds2.challengeResult'?: string
  'threeds2.fingerprint'?: string
  vaultToken?: string
}
type PaymentDetailsRequest = {
  authenticationData?: DetailsRequestAuthenticationData
  details: PaymentCompletionDetails
  paymentData?: string
  threeDSAuthenticationOnly?: boolean
}
type PaymentDetailsResponse = {
  action?: CheckoutThreeDS2Action
  additionalData?: { [key: string]: string }
  amount?: Amount
  donationToken?: string
  fraudResult?: FraudResult
  merchantReference?: string
  opi?: OpiResponse
  order?: CheckoutOrderResponse
  paymentMethod?: ResponsePaymentMethod
  paymentValidations?: PaymentValidationsResponse
  pspReference?: string
  refusalReason?: string
  refusalReasonCode?: string
  resultCode?:
    | 'AuthenticationFinished'
    | 'AuthenticationNotRequired'
    | 'Authorised'
    | 'Cancelled'
    | 'ChallengeShopper'
    | 'Error'
    | 'IdentifyShopper'
    | 'PartiallyAuthorised'
    | 'Pending'
    | 'PresentToShopper'
    | 'Received'
    | 'RedirectShopper'
    | 'Refused'
    | 'Success'
  shopperLocale?: string
  threeDS2ResponseData?: ThreeDS2ResponseData
  threeDS2Result?: ThreeDS2Result
  threeDSPaymentData?: string
}
type PaymentAmountUpdateRequest = {
  adjustAuthType?: 'cardholderInitiatedTransaction' | 'merchantInitiatedTransaction'
  adjustAuthorisationData?: string
  amount: Amount
  applicationInfo?: ApplicationInfo
  industryUsage?: 'delayedCharge' | 'installment' | 'noShow'
  lineItems?: LineItem[]
  merchantAccount: string
  mpiData?: ThreeDSecureData
  reference?: string
  splits?: Split[]
}
type PaymentAmountUpdateResponse = {
  adjustAuthorisationData?: string
  amount: Amount
  industryUsage?: 'delayedCharge' | 'installment' | 'noShow'
  lineItems?: LineItem[]
  merchantAccount: string
  paymentPspReference: string
  pspReference: string
  reference: string
  splits?: Split[]
  status: 'authorised' | 'received' | 'refused'
}
type PaymentCancelRequest = {
  applicationInfo?: ApplicationInfo
  merchantAccount: string
  reference?: string
}
type PaymentCancelResponse = {
  merchantAccount: string
  paymentPspReference: string
  pspReference: string
  reference?: string
  status: 'received'
}
type PaymentCaptureRequest = {
  amount: Amount
  applicationInfo?: ApplicationInfo
  enhancedSchemeData?: EnhancedSchemeData
  lineItems?: LineItem[]
  merchantAccount: string
  platformChargebackLogic?: PlatformChargebackLogic
  reference?: string
  splits?: Split[]
  subMerchants?: SubMerchantInfo[]
}
type PaymentCaptureResponse = {
  amount: Amount
  lineItems?: LineItem[]
  merchantAccount: string
  paymentPspReference: string
  platformChargebackLogic?: PlatformChargebackLogic
  pspReference: string
  reference?: string
  splits?: Split[]
  status: 'received'
  subMerchants?: SubMerchantInfo[]
}
type PaymentRefundRequest = {
  amount: Amount
  applicationInfo?: ApplicationInfo
  capturePspReference?: string
  enhancedSchemeData?: EnhancedSchemeData
  lineItems?: LineItem[]
  merchantAccount: string
  merchantRefundReason?: 'FRAUD' | 'CUSTOMER REQUEST' | 'RETURN' | 'DUPLICATE' | 'OTHER' | null
  reference?: string
  splits?: Split[]
  store?: string
}
type PaymentRefundResponse = {
  amount: Amount
  capturePspReference?: string
  lineItems?: LineItem[]
  merchantAccount: string
  merchantRefundReason?: 'FRAUD' | 'CUSTOMER REQUEST' | 'RETURN' | 'DUPLICATE' | 'OTHER' | null
  paymentPspReference: string
  pspReference: string
  reference?: string
  splits?: Split[]
  status: 'received'
  store?: string
}
type PaymentReversalRequest = {
  applicationInfo?: ApplicationInfo
  merchantAccount: string
  reference?: string
}
type PaymentReversalResponse = {
  merchantAccount: string
  paymentPspReference: string
  pspReference: string
  reference?: string
  status: 'received'
}
type DeliveryMethod = {
  amount?: Amount
  description?: string
  reference?: string
  selected?: boolean
  type?: 'Shipping'
}
type TaxTotal = { amount?: Amount }
type PaypalUpdateOrderRequest = {
  amount?: Amount
  deliveryAddress?: DeliveryAddress
  deliveryMethods?: DeliveryMethod[]
  discountAmount?: Amount
  paymentData?: string
  pspReference?: string
  sessionId?: string
  shippingAmount?: Amount
  taxTotal?: TaxTotal
}
type PaypalUpdateOrderResponse = { paymentData: string; status: 'error' | 'success' }
type CheckoutSessionInstallmentOption = {
  plans?: (
    | 'bonus'
    | 'buynow_paylater'
    | 'interes_refund_prctg'
    | 'interest_bonus'
    | 'nointeres_refund_prctg'
    | 'nointerest_bonus'
    | 'refund_prctg'
    | 'regular'
    | 'revolving'
    | 'with_interest'
  )[]
  preselectedValue?: number
  values?: number[]
}
type CreateCheckoutSessionRequest = {
  accountInfo?: AccountInfo
  additionalAmount?: Amount
  additionalData?: { [key: string]: string }
  allowedPaymentMethods?: string[]
  amount: Amount
  applicationInfo?: ApplicationInfo
  authenticationData?: AuthenticationData
  billingAddress?: BillingAddress
  blockedPaymentMethods?: string[]
  captureDelayHours?: number
  channel?: 'iOS' | 'Android' | 'Web'
  company?: Company
  countryCode?: string
  dateOfBirth?: string
  deliverAt?: string
  deliveryAddress?: DeliveryAddress
  enableOneClick?: boolean
  enablePayOut?: boolean
  enableRecurring?: boolean
  enhancedSchemeData?: EnhancedSchemeData
  expiresAt?: string
  fundOrigin?: FundOrigin
  fundRecipient?: FundRecipient
  installmentOptions?: { [key: string]: CheckoutSessionInstallmentOption }
  lineItems?: LineItem[]
  mandate?: Mandate
  mcc?: string
  merchantAccount: string
  merchantOrderReference?: string
  metadata?: { [key: string]: string }
  mode?: 'embedded' | 'hosted'
  mpiData?: ThreeDSecureData
  payable?: boolean
  platformChargebackLogic?: PlatformChargebackLogic
  recurringExpiry?: string
  recurringFrequency?: string
  recurringProcessingModel?: 'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'
  redirectFromIssuerMethod?: string
  redirectToIssuerMethod?: string
  reference: string
  returnUrl: string
  riskData?: RiskData
  shopperConversionId?: string
  shopperEmail?: string
  shopperIP?: string
  shopperInteraction?: 'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'
  shopperLocale?: string
  shopperName?: ShopperName
  shopperReference?: string
  shopperStatement?: string
  showInstallmentAmount?: boolean
  showRemovePaymentMethodButton?: boolean
  socialSecurityNumber?: string
  splitCardFundingSources?: boolean
  splits?: Split[]
  store?: string
  storeFiltrationMode?: 'exclusive' | 'inclusive' | 'skipFilter'
  storePaymentMethod?: boolean
  storePaymentMethodMode?: 'askForConsent' | 'disabled' | 'enabled'
  telephoneNumber?: string
  themeId?: string
  thirdPartyTokenRedundancyInfo?: ThirdPartyTokenRedundancyInfo
  threeDS2RequestData?: CheckoutSessionThreeDS2RequestData
  threeDSAuthenticationOnly?: boolean
  trustedShopper?: boolean
}
type CreateCheckoutSessionResponse = {
  accountInfo?: AccountInfo
  additionalAmount?: Amount
  additionalData?: { [key: string]: string }
  allowedPaymentMethods?: string[]
  amount: Amount
  applicationInfo?: ApplicationInfo
  authenticationData?: AuthenticationData
  billingAddress?: BillingAddress
  blockedPaymentMethods?: string[]
  captureDelayHours?: number
  channel?: 'iOS' | 'Android' | 'Web'
  company?: Company
  countryCode?: string
  dateOfBirth?: string
  deliverAt?: string
  deliveryAddress?: DeliveryAddress
  enableOneClick?: boolean
  enablePayOut?: boolean
  enableRecurring?: boolean
  enhancedSchemeData?: EnhancedSchemeData
  expiresAt: string
  fundOrigin?: FundOrigin
  fundRecipient?: FundRecipient
  id: string
  installmentOptions?: { [key: string]: CheckoutSessionInstallmentOption }
  lineItems?: LineItem[]
  mandate?: Mandate
  mcc?: string
  merchantAccount: string
  merchantOrderReference?: string
  metadata?: { [key: string]: string }
  mode?: 'embedded' | 'hosted'
  mpiData?: ThreeDSecureData
  payable?: boolean
  platformChargebackLogic?: PlatformChargebackLogic
  recurringExpiry?: string
  recurringFrequency?: string
  recurringProcessingModel?: 'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'
  redirectFromIssuerMethod?: string
  redirectToIssuerMethod?: string
  reference: string
  returnUrl: string
  riskData?: RiskData
  sessionData?: string
  shopperEmail?: string
  shopperIP?: string
  shopperInteraction?: 'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'
  shopperLocale?: string
  shopperName?: ShopperName
  shopperReference?: string
  shopperStatement?: string
  showInstallmentAmount?: boolean
  showRemovePaymentMethodButton?: boolean
  socialSecurityNumber?: string
  splitCardFundingSources?: boolean
  splits?: Split[]
  store?: string
  storeFiltrationMode?: 'exclusive' | 'inclusive' | 'skipFilter'
  storePaymentMethod?: boolean
  storePaymentMethodMode?: 'askForConsent' | 'disabled' | 'enabled'
  telephoneNumber?: string
  themeId?: string
  thirdPartyTokenRedundancyInfo?: ThirdPartyTokenRedundancyInfo
  threeDS2RequestData?: CheckoutSessionThreeDS2RequestData
  threeDSAuthenticationOnly?: boolean
  trustedShopper?: boolean
  url?: string
}
type Payment = {
  amount?: Amount
  paymentMethod?: ResponsePaymentMethod
  pspReference?: string
  resultCode?: 'Authorised' | 'Received' | 'Pending'
}
type SessionResultResponse = {
  additionalData?: { [key: string]: string }
  id?: string
  payments?: Payment[]
  reference?: string
  status?: 'active' | 'canceled' | 'completed' | 'expired' | 'paymentPending' | 'refused'
}
type SessionAmountUpdate = { currency: string; value: bigint }
type CheckoutSessionPatchSessionRequest = {
  amount: SessionAmountUpdate
  payable?: boolean
  sessionData: string
}
type CheckoutSessionPatchSessionResponse = { sessionData?: string }
type TokenMandate = {
  accountIdType?: string
  amount: string
  amountRule?: 'max' | 'exact'
  billingAttemptsRule?: 'on' | 'before' | 'after'
  billingDay?: string
  count?: string
  currency: string
  endsAt: string
  frequency:
    | 'adhoc'
    | 'daily'
    | 'weekly'
    | 'biWeekly'
    | 'monthly'
    | 'quarterly'
    | 'halfYearly'
    | 'yearly'
  mandateId: string
  maskedAccountId?: string
  minAmount?: string
  previousMandateId?: string
  providerId: string
  purposeCode?: string
  recurringAmount?: string
  recurringStatement?: string
  remarks?: string
  retryPolicy?: 'true' | 'false'
  startsAt?: string
  status: string
  txVariant: string
}
type StoredPaymentMethodResource = {
  alias?: string
  aliasType?: string
  billingAddress?: Address
  brand?: string
  cardBin?: string
  createdAt?: string
  expiryMonth?: string
  expiryYear?: string
  externalResponseCode?: string
  externalTokenReference?: string
  firstPspReference?: string
  holderName?: string
  iban?: string
  id?: string
  issuerName?: string
  lastFour?: string
  mandate?: TokenMandate
  name?: string
  networkTxReference?: string
  opi?: OpiResponse
  ownerName?: string
  shopperEmail?: string
  shopperReference?: string
  supportedRecurringProcessingModels?: string[]
  type?: string
}
type ListStoredPaymentMethodsResponse = {
  merchantAccount?: string
  shopperReference?: string
  storedPaymentMethods?: StoredPaymentMethodResource[]
}
type PaymentMethodToStore = {
  brand?: string
  cvc?: string
  encryptedCard?: string
  encryptedCardNumber?: string
  encryptedExpiryMonth?: string
  encryptedExpiryYear?: string
  encryptedSecurityCode?: string
  expiryMonth?: string
  expiryYear?: string
  holderName?: string
  number?: string
  type?: string
}
type StoredPaymentMethodRequest = {
  merchantAccount: string
  opi?: OpiRequest
  paymentMethod: PaymentMethodToStore
  recurringProcessingModel: 'CardOnFile' | 'Subscription' | 'UnscheduledCardOnFile'
  shopperEmail?: string
  shopperIP?: string
  shopperReference: string
}
type CalculationType = 'lrsTcs'
type RemittancePurpose = 'tourProgramme' | 'travelNonTour' | 'education' | 'digital'
type SublimitStatus = 'exceeded' | 'notExceeded'
type LrsContext = { remittancePurpose: RemittancePurpose; sublimitStatus: SublimitStatus }
type TaxCalculationContext = {
  calculationType: CalculationType
  lrs: LrsContext
  taxCountryCode: string
}
type TaxableAmount = { currency: string; value: bigint }
type CalculateTaxRequest = {
  merchantAccount: string
  taxCalculationContext: TaxCalculationContext
  taxableAmount: TaxableAmount
}
type TaxAmount = { currency: string; value: bigint }
type TaxCalculationComponent = { taxAmount?: TaxAmount; type?: CalculationType }
type TaxCalculation = {
  merchantAccount?: string
  taxCalculationContext?: TaxCalculationContext
  taxCalculations?: TaxCalculationComponent[]
  taxableAmount?: TaxAmount
  totalAmount?: TaxAmount
  totalTaxAmount?: TaxAmount
}
type CalculateTaxResponse = {
  taxCalculation?: TaxCalculation
  taxCalculationReference?: string
  taxCalculationToken?: string
}
type CheckoutErrorResponseEntity = {
  errorCode: string
  errorType: string
  message: string
  pspReference?: string
  status?: number
}
type ShopperIdPaymentMethod = { type: string }
type ValidateShopperIdRequest = {
  merchantAccount: string
  paymentMethod: ShopperIdPaymentMethod
  shopperEmail?: string
  shopperIP?: string
  shopperReference?: string
}
type Result = 'VALID' | 'INVALID' | 'UNKNOWN' | 'NOT_REQUIRED'
type ValidateShopperIdResponse = { reason?: string; result?: Result }
type TaxIdentificationType = 'PAN'
type ShopperTaxIdentification = {
  taxCountryCode: string
  taxIdentificationNumber: string
  taxIdentificationType: TaxIdentificationType
}
type VerifyShopperTaxIdentificationRequest = {
  merchantAccount: string
  shopperReference: string
  shopperTaxIdentification: ShopperTaxIdentification
}
type VerifiedShopperTaxIdentification = {
  maskedName?: string
  taxCountryCode?: string
  taxIdentificationType?: TaxIdentificationType
}
type VerifyShopperTaxIdentificationResponse = {
  reason?: string
  reasonCode?: string
  result?: Result
  taxVerificationReference?: string
  verifiedShopperTaxIdentification?: VerifiedShopperTaxIdentification
  verifiedShopperTaxIdentificationToken?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/applePay/sessions': {
      $post: {
        input: { header: { 'Idempotency-Key'?: string } } & { json: ApplePaySessionRequest }
        output: ApplePaySessionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/cancels': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & {
              json: StandalonePaymentCancelRequest
            }
            output: StandalonePaymentCancelResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & {
              json: StandalonePaymentCancelRequest
            }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & {
              json: StandalonePaymentCancelRequest
            }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & {
              json: StandalonePaymentCancelRequest
            }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & {
              json: StandalonePaymentCancelRequest
            }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & {
              json: StandalonePaymentCancelRequest
            }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/cardDetails': {
      $post: {
        input: { header: { 'Idempotency-Key'?: string } } & { json: CardDetailsRequest }
        output: CardDetailsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/donationCampaigns': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationCampaignsRequest }
            output: DonationCampaignsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationCampaignsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationCampaignsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationCampaignsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationCampaignsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationCampaignsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/donations': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationPaymentRequest }
            output: DonationPaymentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationPaymentRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationPaymentRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationPaymentRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationPaymentRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: DonationPaymentRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/forward': {
      $post: {
        input: { header: { 'Idempotency-Key'?: string } } & { json: CheckoutForwardRequest }
        output: CheckoutForwardResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/orders': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateOrderRequest }
            output: CreateOrderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/orders/cancel': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CancelOrderRequest }
            output: CancelOrderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CancelOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CancelOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CancelOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CancelOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CancelOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/originKeys': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: UtilityRequest }
            output: UtilityResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: UtilityRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: UtilityRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: UtilityRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: UtilityRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: UtilityRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentLinks': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentLinkRequest }
            output: PaymentLinkResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentLinkRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentLinkRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentLinkRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentLinkRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentLinkRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentLinks/:linkId': {
      $get:
        | {
            input: { param: { linkId: string } }
            output: PaymentLinkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { linkId: string } }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { linkId: string } }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { linkId: string } }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { linkId: string } }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { linkId: string } }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { linkId: string } } & { json: UpdatePaymentLinkRequest }
            output: PaymentLinkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { linkId: string } } & { json: UpdatePaymentLinkRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { linkId: string } } & { json: UpdatePaymentLinkRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { linkId: string } } & { json: UpdatePaymentLinkRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { linkId: string } } & { json: UpdatePaymentLinkRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { linkId: string } } & { json: UpdatePaymentLinkRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentMethods': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentMethodsRequest }
            output: PaymentMethodsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentMethodsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentMethodsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentMethodsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentMethodsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentMethodsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paymentMethods/balance': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: BalanceCheckRequest }
            output: BalanceCheckResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: BalanceCheckRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: BalanceCheckRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: BalanceCheckRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: BalanceCheckRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: BalanceCheckRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/payments': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentRequest }
            output: PaymentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/payments/details': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentDetailsRequest }
            output: PaymentDetailsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentDetailsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentDetailsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentDetailsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentDetailsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaymentDetailsRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/payments/:paymentPspReference/amountUpdates': {
      $post:
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentAmountUpdateRequest }
            output: PaymentAmountUpdateResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentAmountUpdateRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentAmountUpdateRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentAmountUpdateRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentAmountUpdateRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentAmountUpdateRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/payments/:paymentPspReference/cancels': {
      $post:
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCancelRequest }
            output: PaymentCancelResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCancelRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCancelRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCancelRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCancelRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCancelRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/payments/:paymentPspReference/captures': {
      $post:
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCaptureRequest }
            output: PaymentCaptureResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCaptureRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCaptureRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCaptureRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCaptureRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentCaptureRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/payments/:paymentPspReference/refunds': {
      $post:
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentRefundRequest }
            output: PaymentRefundResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentRefundRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentRefundRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentRefundRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentRefundRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentRefundRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/payments/:paymentPspReference/reversals': {
      $post:
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentReversalRequest }
            output: PaymentReversalResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentReversalRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentReversalRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentReversalRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentReversalRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { paymentPspReference: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: PaymentReversalRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/paypal/updateOrder': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaypalUpdateOrderRequest }
            output: PaypalUpdateOrderResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaypalUpdateOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaypalUpdateOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaypalUpdateOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaypalUpdateOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: PaypalUpdateOrderRequest }
            output: ServiceError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sessions': {
      $post: {
        input: { header: { 'Idempotency-Key'?: string } } & { json: CreateCheckoutSessionRequest }
        output: CreateCheckoutSessionResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/sessions/:sessionId': {
      $get: {
        input: { param: { sessionId: string } } & { query: { sessionResult: string } }
        output: SessionResultResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { sessionId: string } } & { json: CheckoutSessionPatchSessionRequest }
        output: CheckoutSessionPatchSessionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/storedPaymentMethods': {
      $get: {
        input: { query: { shopperReference?: string; merchantAccount?: string } }
        output: ListStoredPaymentMethodsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { header: { 'Idempotency-Key'?: string } } & { json: StoredPaymentMethodRequest }
        output: StoredPaymentMethodResource
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/storedPaymentMethods/:storedPaymentMethodId': {
      $delete: {
        input: { param: { storedPaymentMethodId: string } } & {
          query: { shopperReference: string; merchantAccount: string }
        }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/calculateTax': {
      $post:
        | {
            input: { json: CalculateTaxRequest }
            output: CalculateTaxResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CalculateTaxRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CalculateTaxRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CalculateTaxRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CalculateTaxRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: CalculateTaxRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/validateShopperId': {
      $post:
        | {
            input: { json: ValidateShopperIdRequest }
            output: ValidateShopperIdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ValidateShopperIdRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ValidateShopperIdRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ValidateShopperIdRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ValidateShopperIdRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: ValidateShopperIdRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/verifyShopperTaxIdentification': {
      $post:
        | {
            input: { json: VerifyShopperTaxIdentificationRequest }
            output: VerifyShopperTaxIdentificationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: VerifyShopperTaxIdentificationRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: VerifyShopperTaxIdentificationRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: VerifyShopperTaxIdentificationRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: VerifyShopperTaxIdentificationRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: VerifyShopperTaxIdentificationRequest }
            output: CheckoutErrorResponseEntity
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
