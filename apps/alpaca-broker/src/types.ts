type FundingWalletStatus = 'active' | 'pending' | 'disabled'
type FundingWallet = { account_id: string; created_at: string; status: FundingWalletStatus }
type Error = { code: number; message: string }
type FundingDetailPaymentType = 'swift_wire' | 'local_rails'
type FundingWalletRecipientBank = {
  account_number?: string
  bic_swift?: string
  city?: string
  company_name?: string
  country?: string
  created_at?: string
  currency?: string
  first_name?: string
  iban?: string
  id?: string
  last_name?: string
  payment_types?: FundingDetailPaymentType[]
  postal_code?: string
  routing_code?: string
  routing_code_type?: string
  state_or_province?: string
  street_address?: string
  updated_at?: string
}
type FundingWalletTransferDirection = 'incoming' | 'outgoing'
type Currency = string
type FeePaymentType = 'invoice'
type FeeType =
  | 'withdrawal_fee'
  | 'fx_fee'
  | 'network_fee'
  | 'deposit_fee'
  | 'ach_return_fee'
  | 'parnter_fee'
  | 'alpaca_fee'
type TransferFee = {
  amount: string
  currency: Currency
  payment_type: FeePaymentType
  type: FeeType
}
type FundingWalletTransferStatus = 'PENDING' | 'CANCELED' | 'EXECUTED' | 'FAILED' | 'COMPLETE'
type Usd = { amount: string }
type FundingWalletTransfer = {
  account_id?: string
  created_at?: string
  direction?: FundingWalletTransferDirection
  fees?: TransferFee[]
  id?: string
  original_amount?: string
  original_currency?: string
  payment_type?: FundingDetailPaymentType
  requested_amount?: string
  status?: FundingWalletTransferStatus
  total_amount?: string
  updated_at?: string
  usd?: Usd
}
type ListTransfersResponse = { transfers?: FundingWalletTransfer[] }
type CreateFundingWalletWithdrawalRequest = {
  desired_currency?: string
  fee_inclusive?: boolean
  payment_type?: FundingDetailPaymentType
  usd_amount?: string
}
type BatchCreateFundingWalletRequest = { account_ids?: string[] }
type BatchCreateFundingWalletResponse = { funding_wallets?: FundingWallet[] }
type DemoFundingTransfer = {
  amount?: string
  currency?: string
  receiver_account_number?: string
  receiver_routing_code?: string
}
type AcatsDtccTransferType = 'FUL' | 'FRV' | 'MFC' | 'PTD' | 'PTR' | 'RCL' | 'RCR' | 'PTF'
type AcatsTransferDirection = 'INCOMING' | 'OUTGOING'
type AcatsTransferStatus = 'PENDING' | 'IN_PROGRESS' | 'REJECTED' | 'SETTLED'
type AcatsDtccStatus =
  | 'REQUEST'
  | 'REQUEST_ADJUST'
  | 'REQUEST_ADJUST_PAST'
  | 'REQUEST_PAST'
  | 'REQUEST_REJECT'
  | 'REVIEW'
  | 'REVIEW_ADJUST_DELIVERER'
  | 'REVIEW_ERROR'
  | 'REVIEW_ACCELERATE'
  | 'REVIEW_ADJUST_RECEIVER_ACCELERATE'
  | 'SETTLE_PREP'
  | 'SETTLE_CLOSE'
  | 'CLOSE_PURGE'
  | 'REQUEST_PTR'
  | 'MEMO_PURGE_PARTIAL_TRANSFER_REQUEST_RECEIVER'
  | 'REJECT'
  | 'SYSTEM_REJECTED'
type AcatsTimestamp = string
type AcatsSortDirection = 'ASC' | 'DESC'
type AcatsPageToken = string
type AcatsAccountType =
  | 'AGENCY'
  | 'BANK_CUSTODY'
  | 'BENEFICIARY'
  | 'BENEFICIARY_ROTH_IRA'
  | 'CORPORATE'
  | 'CO_TRUSTEE'
  | 'COVERDELL_IRA'
  | 'CUSTODIAN_UGMA'
  | 'DIRECT_ROLLOVER'
  | 'ESTATE'
  | 'HSA'
  | 'IRA'
  | 'JOINT'
  | 'MEDICAL_SAVINGS_ACCOUNT'
  | 'OTHER'
  | 'QUALIFIED_OR_PROFIT_SHARING_OR_PENSION'
  | 'ROTH_401K'
  | 'ROTH_IRA'
  | 'ROTH_SEP'
  | 'ROTH_SIMPLE'
  | 'ROTH_SOLO_401K'
  | 'SARSEP'
  | 'SEP_IRA'
  | 'SIMPLE_IRA'
  | 'SINGLE'
  | 'SOLO_401K'
  | 'TRUST'
  | 'TYPE_401K'
  | 'TYPE_403B'
  | 'TYPE_457_PLAN'
  | 'TYPE_529_PLAN'
type AcatsContraBrokerType = 'BANK' | 'BROKER'
type AcatsRejectionDetails = {
  rejection_message?: string
  rejection_reason?:
    | 'SS_TAX_ID_MISMATCH'
    | 'ACCOUNT_TITLE_MISMATCH'
    | 'DOCUMENTATION_NEEDED'
    | 'ACCOUNT_FLAT'
    | 'INVALID_ACCOUNT_NUMBER'
    | 'DUPLICATE'
    | 'ACCOUNT_IN_DISTRIBUTION_OR_TRANSFER'
    | 'CLIENT_RESCINDED'
    | 'MISSING_AUTHORIZATION_SIGNATURE'
    | 'ACCOUNT_VIOLATES_CREDIT_POLICY_OF_RECEIVING_FIRM'
    | 'UNRECOGNIZED_FOR_RESIDUAL_CREDIT_BALANCE'
    | 'PARTIAL_TRANSFER_DELIVERER_INITIATED_REJECT'
    | 'FAIL_REVERSAL_REJECT'
    | 'RECLAIM_REJECT'
    | 'MUTUAL_FUND_CLEANUP'
    | 'SYSTEM_REJECTED'
    | 'INVALID_PARTICIPANT'
    | 'ASSOCIATED_RECORD_NOT_PRESENT_OR_INVALID'
    | 'MISSED_CUTOFF'
}
type AcatsStatusDetails = { dtcc_status?: AcatsDtccStatus; transfer_status?: AcatsTransferStatus }
type AcatsTransfer = {
  acats_id: string
  account_id: string
  account_name?: string
  account_number: string
  account_type?: AcatsAccountType
  contra_account_number: string
  contra_broker_name?: string
  contra_broker_number: string
  contra_broker_type?: AcatsContraBrokerType
  created_at: AcatsTimestamp
  direction: AcatsTransferDirection
  ip_address?: string
  original_transfer_identifier?: string
  rejection_details?: AcatsRejectionDetails
  settlement_date?: AcatsTimestamp
  status: AcatsStatusDetails
  total_transfer_value?: string
  transfer_identifier?: string
  transfer_type: AcatsDtccTransferType
}
type AcatsListTransfersResponse = {
  page_token_next?: AcatsPageToken
  page_token_previous?: AcatsPageToken
  pending_transfers?: number
  transfers: AcatsTransfer[]
}
type AcatsError = { message: string }
type AcatsContraAccountDetails = {
  account_number: string
  broker_name?: string
  broker_number: string
  customer_name: string
  customer_tax_id: string
}
type FullTransfer = { type: 'FULL' } & { [key: string]: unknown } & { [key: string]: unknown }
type AcatsCashBalance = { amount?: string; currency: 'USD'; transfer_all?: boolean }
type AcatsEquity = unknown | unknown
type AcatsSecurities = { equities?: AcatsEquity[] }
type PartialTransfer = { cash?: AcatsCashBalance[]; securities?: AcatsSecurities; type: 'PARTIAL' }
type AcatsInitiateTransferDetails = FullTransfer | PartialTransfer
type AcatsInitiateTransferRequest = {
  contra_account_details: AcatsContraAccountDetails
  ip_address: string
  signed_at: string
  transfer_details: AcatsInitiateTransferDetails
  validate_account_number?: boolean
}
type AcatsInitiateTransferResponse = { acats_id: string }
type AcatsPosition = 'LONG' | 'SHORT' | 'CREDIT' | 'DEBIT'
type AcatsAsset = {
  amount?: string
  asset_class: 'EQUITY' | 'CASH' | 'OPTION' | 'OTHER'
  asset_description: string
  currency_code?: string
  cusip?: string
  isin?: string
  position: AcatsPosition
  qty?: string
  rejection_message?: string
  status: 'NOT_VALIDATED' | 'REQUESTED' | 'DELETED' | 'SETTLED' | 'REVERSED' | 'INTERFACE_REJECTED'
  symbol?: string
}
type AcatsListAssetsResponse = AcatsAsset[]
type AcatsContraBroker = { name: string; number: string; type: AcatsContraBrokerType }
type AcatsListContraBrokersResponse = { brokers?: AcatsContraBroker[] }
type AccountSubType = 'traditional' | 'roth'
type AccountType =
  | 'trading'
  | 'custodial'
  | 'donor_advised'
  | 'ira'
  | 'trust'
  | 'omnibus_non_disclosed'
  | 'omnibus_sub'
  | 'hsa'
  | 'joint'
type AgreementType =
  | 'margin_agreement'
  | 'account_agreement'
  | 'customer_agreement'
  | 'crypto_agreement'
  | 'options_agreement'
  | 'custodian_customer_agreement'
  | 'trusted_contact_consent'
  | 'master_securities_lending_agreement'
  | 'certifications_and_resolutions_statement'
  | 'joint_account_agreement'
  | 'foreign_markets_addendum'
type Agreement = {
  agreement: AgreementType
  ip_address: string
  revision?: string
  signed_at: string
}
type Beneficiary = {
  date_of_birth: string
  family_name: string
  given_name: string
  middle_name?: string | null
  relationship: 'spouse' | 'other'
  share_pct: string
  tax_id: string
  tax_id_type: 'USA_SSN'
  type: 'primary' | 'contingent'
}
type AccountCashInterestProgram = {
  apr_tier_name?: string
  status?: 'ACTIVE' | 'INACTIVE' | 'PENDING_CHANGE'
}
type AccountCashInterestResponse = { USD?: AccountCashInterestProgram }
type StreetAddress = string
type Contact = {
  city: string
  country?: string
  email_address: string
  phone_number?: string | null
  postal_code?: string
  state?: string
  street_address: StreetAddress[]
  unit?: string
}
type AccountStatus =
  | 'INACTIVE'
  | 'PAPER_ONLY'
  | 'ONBOARDING'
  | 'SUBMITTED'
  | 'SUBMISSION_FAILED'
  | 'ACTION_REQUIRED'
  | 'ACCOUNT_UPDATED'
  | 'APPROVAL_PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'ACTIVE'
  | 'ACCOUNT_CLOSED'
type CustodialAccountType = 'UTMA' | 'UGMA'
type DisclosureContextAnnotation = {
  company_city?: string
  company_compliance_email?: string
  company_country?: string
  company_name?: string
  company_state?: string
  company_street_address?: string
  context_type: 'CONTROLLED_FIRM' | 'IMMEDIATE_FAMILY_EXPOSED' | 'AFFILIATE_FIRM'
  family_name?: string
  given_name?: string
}
type Disclosures = {
  context?: DisclosureContextAnnotation[] | null
  employer_address?: string
  employer_name?: string
  employment_position?: string
  employment_sector?:
    | 'agriculture'
    | 'business_management'
    | 'computers_and_it'
    | 'construction'
    | 'education'
    | 'finance'
    | 'government'
    | 'healthcare'
    | 'hospitality'
    | 'manufacturing'
    | 'marketing'
    | 'media'
    | 'other'
    | 'science'
    | 'self_employed'
    | 'transportation'
    | 'not_employed'
  employment_status?: 'unemployed' | 'employed' | 'student' | 'retired'
  immediate_family_exposed: boolean
  is_affiliated_exchange_or_finra: boolean
  is_control_person: boolean
  is_politically_exposed: boolean
}
type OwnerDocumentType =
  | 'account_approval_letter'
  | 'address_verification'
  | 'cip_result'
  | 'company_formation'
  | 'date_of_birth_verification'
  | 'entity_operating_document'
  | 'entity_registration'
  | 'hio_declaration_form'
  | 'identity_verification'
  | 'limited_trading_authorization'
  | 'pep_declaration_form'
  | 'tax_id_verification'
  | 'w8ben'
  | 'w9'
type OwnerDocument = {
  created_at: string
  document_sub_type?: string
  document_type: OwnerDocumentType
  id: string
  mime_type?: string
}
type AccountDRIPResponse = { equities_dividend_reinvestments: boolean }
type EnabledAssetClass = 'us_equity' | 'us_option' | 'crypto'
type AccountFPSLItem = { status?: 'ACTIVE' | 'INACTIVE'; tier_id?: string }
type AccountFPSLResponse = { US?: AccountFPSLItem }
type Identification = {
  expiry_date?: string
  issued_country?: string
  issued_date?: string
  number?: string
  type: string
}
type TaxIdType =
  | 'USA_SSN'
  | 'USA_EIN'
  | 'USA_ITIN'
  | 'USA_TIN'
  | 'ABW_PN'
  | 'AGO_NIF'
  | 'ALB_NIPT'
  | 'AND_NRT'
  | 'ARE_EID'
  | 'ARE_TRN'
  | 'ARG_AG_CUIT'
  | 'ARG_AR_CUIT'
  | 'ARM_SSN'
  | 'ARM_TIN'
  | 'AUS_ABN'
  | 'AUS_TFN'
  | 'AUT_UID'
  | 'AUT_VNR'
  | 'AZE_FIN'
  | 'AZE_VOEN'
  | 'BEL_BCE'
  | 'BEL_NN'
  | 'BEN_IFU'
  | 'BFA_IFU'
  | 'BGD_TIN'
  | 'BGR_EGN'
  | 'BGR_EIK'
  | 'BHR_CPR'
  | 'BIH_JMBG'
  | 'BLR_ID'
  | 'BLR_UNP'
  | 'BLZ_TIN'
  | 'BOL_NIT'
  | 'BRA_CNPJ'
  | 'BRA_CPF'
  | 'BRB_TIN'
  | 'BTN_TPN'
  | 'BWA_TIN'
  | 'CAN_BN'
  | 'CAN_SIN'
  | 'CHE_AHV'
  | 'CHE_UID'
  | 'CHL_RUT'
  | 'CHN_RID'
  | 'CHN_USCC'
  | 'CIV_NCC'
  | 'CMR_NIU'
  | 'COK_RMD'
  | 'COL_CC'
  | 'COL_CE'
  | 'COL_NIT'
  | 'COL_NUIP'
  | 'COL_PPT'
  | 'CPV_NIF'
  | 'CRI_CJ'
  | 'CRI_DIMEX'
  | 'CRI_NITE'
  | 'CRI_PIN'
  | 'CUW_CRIB'
  | 'CYP_TIC'
  | 'CZE_TIN'
  | 'DEU_TAX_ID'
  | 'DEU_UST_ID'
  | 'DNK_CPR'
  | 'DNK_CVR'
  | 'DOM_CED'
  | 'DOM_RNC'
  | 'DZA_NIF'
  | 'ECU_RUC'
  | 'EGY_NID'
  | 'EGY_TRN'
  | 'ESP_DNI'
  | 'ESP_NIE'
  | 'ESP_NIF'
  | 'EST_IK'
  | 'EST_RC'
  | 'ETH_TIN'
  | 'FIN_HETU'
  | 'FIN_YTU'
  | 'FJI_TIN'
  | 'FRA_SIREN'
  | 'FRA_SPI'
  | 'GAB_NIF'
  | 'GBR_CRN'
  | 'GBR_NINO'
  | 'GBR_UTR'
  | 'GEO_PID'
  | 'GEO_TIN'
  | 'GHA_TIN'
  | 'GRC_AFM'
  | 'GTM_NIT'
  | 'HKG_BRN'
  | 'HKG_HKID'
  | 'HND_RTN'
  | 'HRV_OIB'
  | 'HTI_NIF'
  | 'HUN_ENT'
  | 'HUN_TIN'
  | 'IDN_KTP'
  | 'IDN_NWPW'
  | 'IND_GSTIN'
  | 'IND_PAN'
  | 'IRL_CRO'
  | 'IRL_PPS'
  | 'IRN_NID'
  | 'ISL_KT'
  | 'ISR_CORP'
  | 'ISR_TAX_ID'
  | 'ITA_PIVA'
  | 'ITA_TAX_ID'
  | 'JAM_TRN'
  | 'JOR_NID'
  | 'JPN_CORP'
  | 'JPN_TAX_ID'
  | 'KAZ_BIN'
  | 'KAZ_IIN'
  | 'KEN_KRA_PIN'
  | 'KGZ_INN'
  | 'KHM_NID'
  | 'KOR_BRN'
  | 'KOR_RRN'
  | 'KWT_CID'
  | 'LBN_TIN'
  | 'LKA_NIC'
  | 'LKA_TIN'
  | 'LTU_AK'
  | 'LTU_JAK'
  | 'LUX_NIN'
  | 'LUX_TVA'
  | 'LVA_PK'
  | 'LVA_REG'
  | 'MAC_TIN'
  | 'MAR_CIN'
  | 'MAR_ICE'
  | 'MDA_IDNO'
  | 'MDA_IDNP'
  | 'MEX_CURP'
  | 'MEX_RFC'
  | 'MKD_EDB'
  | 'MKD_EMBG'
  | 'MLI_NIF'
  | 'MLT_ID'
  | 'MLT_VAT'
  | 'MNE_JMBG'
  | 'MNE_PIB'
  | 'MNG_RD'
  | 'MOZ_NUIT'
  | 'MUS_NID'
  | 'MUS_TAN_ENT'
  | 'MUS_TAN_IND'
  | 'MWI_TPIN'
  | 'MYS_MYKAD'
  | 'MYS_ROC'
  | 'MYS_TIN'
  | 'NAM_TIN'
  | 'NGA_NIN'
  | 'NGA_TIN'
  | 'NIC_RUC'
  | 'NLD_BTW'
  | 'NLD_KVK'
  | 'NLD_OBN'
  | 'NLD_TIN'
  | 'NOR_FNR'
  | 'NOR_ORG'
  | 'NPL_PAN'
  | 'NZL_IRD'
  | 'NZL_NZBN'
  | 'OMN_CID'
  | 'PAK_NIC'
  | 'PAK_NTN'
  | 'PAN_RUC'
  | 'PER_RUC'
  | 'PHL_TIN'
  | 'POL_NIP'
  | 'POL_PESEL'
  | 'PRT_NIF'
  | 'PRY_RUC'
  | 'QAT_QID'
  | 'ROU_CNP'
  | 'ROU_CUI'
  | 'RUS_INN_ENT'
  | 'RUS_INN_IND'
  | 'RWA_TIN'
  | 'SAU_TIN'
  | 'SAU_VAT'
  | 'SEN_NINEA'
  | 'SGP_ASGD'
  | 'SGP_FIN'
  | 'SGP_ITR'
  | 'SGP_NRIC'
  | 'SGP_UEN'
  | 'SLV_NIT'
  | 'SRB_JMBG'
  | 'SRB_PIB'
  | 'SVK_ICO'
  | 'SVK_TIN'
  | 'SVN_DAS'
  | 'SVN_MS'
  | 'SWE_ORG'
  | 'SWE_TAX_ID'
  | 'SWZ_TIN'
  | 'SXM_CRIB'
  | 'SYR_TIN'
  | 'THA_NID'
  | 'THA_TIN'
  | 'TJK_TIN'
  | 'TTO_BIR'
  | 'TUN_CIN'
  | 'TUN_MF'
  | 'TUR_TIN'
  | 'TWN_GUI'
  | 'TWN_NID'
  | 'TZA_TIN'
  | 'UGA_TIN'
  | 'UKR_EDRPOU'
  | 'UKR_RNTRC'
  | 'URY_CI'
  | 'URY_RUT'
  | 'UZB_INN'
  | 'UZB_PINFL'
  | 'VEN_RIF'
  | 'VNM_MST_BRN'
  | 'VNM_MST_CORP'
  | 'VNM_MST_PIN'
  | 'WSM_TIN'
  | 'XXK_PID'
  | 'ZAF_CRN'
  | 'ZAF_ID'
  | 'ZMB_TPIN'
  | 'ZWE_TIN'
  | 'NATIONAL_ID'
  | 'PASSPORT'
  | 'PERMANENT_RESIDENT'
  | 'DRIVER_LICENSE'
  | 'OTHER_GOV_ID'
  | 'NOT_SPECIFIED'
type Identity = {
  annual_income_max?: string
  annual_income_min?: string
  country_of_birth?: string
  country_of_citizenship?: string
  country_of_tax_residence: string
  date_of_birth: string
  date_of_departure_from_usa?: string
  family_name: string
  funding_source: (
    | 'employment_income'
    | 'investments'
    | 'inheritance'
    | 'business_income'
    | 'savings'
    | 'family'
  )[]
  given_name: string
  identifications?: Identification[]
  investment_experience_with_options?: 'none' | '1_to_5_years' | 'over_5_years'
  investment_experience_with_stocks?: 'none' | '1_to_5_years' | 'over_5_years'
  investment_objective?:
    | 'generate_income'
    | 'preserve_wealth'
    | 'market_speculation'
    | 'growth'
    | 'balance_preserve_wealth_with_growth'
  investment_time_horizon?:
    | 'less_than_1_year'
    | '1_to_2_years'
    | '3_to_5_years'
    | '6_to_10_years'
    | 'more_than_10_years'
  liquid_net_worth_max?: string
  liquid_net_worth_min?: string
  liquidity_needs?: 'very_important' | 'important' | 'somewhat_important' | 'does_not_matter'
  marital_status?: 'SINGLE' | 'MARRIED' | 'DIVORCED' | 'WIDOWED'
  middle_name?: string
  number_of_dependents?: number
  permanent_resident?: boolean
  risk_tolerance?: 'conservative' | 'moderate' | 'significant_risk'
  tax_id?: string
  tax_id_type?: TaxIdType | null
  total_net_worth_max?: string
  total_net_worth_min?: string
  visa_expiration_date?: string
  visa_type?: string
}
type KYCResultTypeSet = { [key: string]: { [key: string]: unknown } } | null
type KYCResults = {
  accept?: KYCResultTypeSet
  additional_information?: string
  indeterminate?: KYCResultTypeSet
  reject?: KYCResultTypeSet
  summary?: 'pass' | 'fail'
} | null
type CustodialAccountMinorIdentity = {
  country_of_birth?: string
  country_of_citizenship?: string
  country_of_tax_residence: string
  date_of_birth: string
  email: string
  family_name: string
  given_name: string
  state: string
  tax_id?: string
  tax_id_type: TaxIdType
}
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
type TrustedContact = unknown | unknown | unknown
type AccountExtended = {
  account_name?: string
  account_number: string | null
  account_sub_type?: AccountSubType
  account_type: AccountType
  agreements?: Agreement[]
  allow_instant_ach?: boolean
  beneficiaries?: Beneficiary[]
  cash_interest?: AccountCashInterestResponse
  contact?: Contact
  created_at: string
  crypto_status?: AccountStatus
  currency: Currency
  custodial_account_type?: CustodialAccountType
  disclosures?: Disclosures
  documents?: OwnerDocument[]
  drip?: AccountDRIPResponse
  enabled_assets?: EnabledAssetClass[]
  fpsl?: AccountFPSLResponse
  id: string
  identity?: Identity
  instant_ach_blocked?: boolean
  investment_objective?:
    | 'generate_income'
    | 'preserve_wealth'
    | 'market_speculation'
    | 'growth'
    | 'balance_preserve_wealth_with_growth'
  investment_time_horizon?:
    | 'less_than_1_year'
    | '1_to_2_years'
    | '3_to_5_years'
    | '6_to_10_years'
    | 'more_than_10_years'
  kyc_results?: KYCResults
  last_equity: string
  liquidity_needs?: 'very_important' | 'important' | 'somewhat_important' | 'does_not_matter'
  minor_identity?: CustodialAccountMinorIdentity
  primary_account_holder_id?: string | null
  risk_tolerance?: 'conservative' | 'moderate' | 'significant_risk'
  status: AccountStatus
  trading_configurations?: AccountConfigurations
  trusted_contact?: TrustedContact
  usd?: { last_equity?: string }
}
type AccountCreationType = 'trading' | 'custodial' | 'donor_advised' | 'ira'
type AccountCashInterestPost = { USD?: AccountCashInterestProgram }
type W8benDocument = {
  additional_conditions?: string
  country_citizen: string
  date: string
  date_of_birth: string
  foreign_tax_id?: string
  ftin_not_required?: boolean
  full_name: string
  income_type?: string
  ip_address: string
  mailing_address_city_state?: string
  mailing_address_country?: string
  mailing_address_street?: string
  paragraph_number?: string
  percent_rate_withholding?: number
  permanent_address_city_state: string
  permanent_address_country: string
  permanent_address_street: string
  reference_number?: string
  residency?: string
  revision: string
  signer_full_name: string
  tax_id_ssn?: string
  timestamp: string
}
type OwnerDocumentUploadRequest = {
  content: string
  content_data?: W8benDocument
  document_sub_type?: string
  document_type: OwnerDocumentType
  mime_type?: 'application/pdf' | 'image/png' | 'image/jpeg' | 'application/json'
}
type AccountDRIPRequest = { equities_dividend_reinvestments?: boolean }
type AccountFPSLItemPost = { tier_id?: string }
type AccountFPSLPost = { US?: AccountFPSLItemPost }
type AccountCreationRequest = {
  account_sub_type?: AccountSubType
  account_type?: AccountCreationType
  agreements?: Agreement[]
  allow_instant_ach?: boolean
  beneficiaries?: Beneficiary[]
  cash_interest?: AccountCashInterestPost
  contact?: Contact
  disclosures?: Disclosures
  documents?: OwnerDocumentUploadRequest[]
  drip?: AccountDRIPRequest
  enabled_assets?: EnabledAssetClass[]
  entity_id?: string
  fpsl?: AccountFPSLPost
  identity?: Identity
  investment_objective?:
    | 'generate_income'
    | 'preserve_wealth'
    | 'market_speculation'
    | 'growth'
    | 'balance_preserve_wealth_with_growth'
  investment_time_horizon?:
    | 'less_than_1_year'
    | '1_to_2_years'
    | '3_to_5_years'
    | '6_to_10_years'
    | 'more_than_10_years'
  liquidity_needs?: 'very_important' | 'important' | 'somewhat_important' | 'does_not_matter'
  minor_identity?: CustodialAccountMinorIdentity
  primary_account_holder_id?: string
  risk_tolerance?: 'conservative' | 'moderate' | 'significant_risk'
  trading_configurations?: AccountConfigurations
  trusted_contact?: TrustedContact
}
type Account = {
  account_number: string | null
  account_type?: AccountType
  agreements?: Agreement[]
  allow_instant_ach?: boolean
  cash_interest?: AccountCashInterestResponse
  contact?: Contact
  created_at: string
  crypto_status?: AccountStatus
  currency: Currency
  disclosures?: Disclosures
  documents?: OwnerDocument[]
  drip?: AccountDRIPResponse
  enabled_assets?: EnabledAssetClass[]
  fpsl?: AccountFPSLResponse
  id: string
  identity?: Identity
  instant_ach_blocked?: boolean
  last_equity: string
  primary_account_holder_id?: string | null
  status: AccountStatus
  trusted_contact?: TrustedContact
}
type AccountCashInterestPatch = { USD?: AccountCashInterestProgram }
type AccountFPSLPatch = { US?: AccountFPSLItem }
type AccountUpdateRequest = {
  agreements?: Agreement[]
  allow_instant_ach?: boolean
  beneficiaries?: Beneficiary[]
  cash_interest?: AccountCashInterestPatch
  contact?: Contact
  disclosures?: Disclosures
  drip?: AccountDRIPRequest
  enabled_assets?: EnabledAssetClass[]
  fpsl?: AccountFPSLPatch
  identity?: Identity
  primary_account_holder_id?: string
  trusted_contact?: TrustedContact
}
type ACHRelationship = {
  account_id: string
  account_owner_name: string
  bank_account_number?: string
  bank_account_type?: 'CHECKING' | 'SAVINGS'
  bank_routing_number?: string
  created_at: string
  id: string
  nickname?: string
  status: 'QUEUED' | 'APPROVED' | 'REJECTED' | 'PENDING' | 'CANCEL_REQUESTED'
  updated_at: string
}
type CreateACHRelationshipRequest = {
  account_owner_name: string
  bank_account_number: string
  bank_account_type: 'CHECKING' | 'SAVINGS'
  bank_routing_number: string
  instant?: boolean
  nickname?: string
  processor_token?: string
}
type CIPResult = 'clear' | 'consider'
type CIPStatus = 'complete' | 'withdrawn'
type CIPDocument = {
  age_validation?: CIPResult
  comprised_document?: CIPResult
  created_at?: string
  data_comparison?: CIPResult
  data_comparison_breakdown?: string
  date_of_birth?: string
  date_of_expiry?: string
  document_numbers?: string[]
  document_type?: string
  first_name?: string
  gender?: string
  id: string
  image_integrity?: CIPResult
  image_integrity_breakdown?: string
  issuing_country?: string
  last_name?: string
  nationality?: string
  police_record?: CIPStatus
  result?: CIPResult
  status?: CIPStatus
  visual_authenticity?: string
}
type CIPIdentity = {
  address?: CIPResult
  address_breakdown?: string
  created_at?: string
  date_of_birth?: CIPResult
  date_of_birth_breakdown?: string
  id: string
  matched_address?: CIPResult
  matched_addresses?: string
  result?: CIPResult
  sources?: CIPResult
  sources_breakdown?: string
  status?: CIPStatus
  tax_id?: CIPResult
  tax_id_breakdown?: string
}
type CIPKYC = {
  address?: string
  applicant_name?: string
  approval_status?: 'approved' | 'rejected'
  approved_at?: string
  approved_by?: string
  approved_reason?: string
  check_completed_at?: string
  check_initiated_at?: string
  country_of_residency?: string
  date_of_birth?: string
  email_address?: string
  id: string
  ip_address?: string
  kyc_completed_at?: string
  nationality?: string
  postal_code?: string
  risk_categories?: string[]
  risk_level?: string
  risk_score?: number
}
type CIPPhoto = {
  created_at?: string
  face_comparison?: CIPResult
  face_comparison_breakdown?: string
  id: string
  image_integrity?: CIPResult
  image_integrity_breakdown?: string
  result?: CIPResult
  status?: 'complete' | 'withdrawn'
  visual_authenticity?: CIPResult
  visual_authenticity_breakdown?: string
}
type CIPProvider = string
type CIPWatchlist = {
  adverse_media?: CIPResult
  created_at?: string
  id: string
  monitored_lists?: CIPResult
  politically_exposed_person?: CIPResult
  records?: string
  result?: CIPResult
  sanction?: CIPResult
  status?: CIPStatus
}
type CIPInfo = {
  account_id?: string
  created_at?: string
  document?: CIPDocument
  id?: string
  identity?: CIPIdentity
  kyc?: CIPKYC
  photo?: CIPPhoto
  provider_name?: CIPProvider[]
  updated_at?: string
  watchlist?: CIPWatchlist
}
type AccountDocumentType =
  | 'account_application'
  | 'account_statement'
  | 'crypto_account_statement'
  | 'options_application'
  | 'tax_statement'
  | 'trade_confirmation_json'
  | 'trade_confirmation'
type AccountDocument = {
  date: string
  id: string
  name?: string
  sub_type?: string
  type: AccountDocumentType
}
type OnfidoSDKOutcome = 'NOT_STARTED' | 'USER_EXITED' | 'SDK_ERROR' | 'USER_COMPLETED'
type OptionsApprovalRequest = { level?: 1 | 2 | 3 }
type OptionsApprovalStatus = 'PENDING' | 'APPROVED' | 'LOWER_LEVEL_APPROVED' | 'REJECTED'
type OptionsApprovalResponse = {
  account_id?: string
  approved_level?: 0 | 1 | 2 | 3
  created_at?: string
  id?: string
  requested_level?: 0 | 1 | 2 | 3
  requester?: 'CORRESPONDENT' | 'ALPACA_ADMIN'
  status?: OptionsApprovalStatus
  updated_at?: string
}
type BankAdditionalFields = {
  intermediary_bank1_bic?: string
  intermediary_bank2_bic?: string
  intermediary_bank3_bic?: string
}
type Bank = {
  account_id?: string
  account_number: string
  bank_code: string
  bank_code_type: 'ABA' | 'BIC'
  city?: string
  country?: string
  created_at: string
  extra_fields?: BankAdditionalFields
  id: string
  name: string
  postal_code?: string
  state_province?: string
  status?: 'QUEUED' | 'SENT_TO_CLEARING' | 'APPROVED' | 'REJECTED' | 'CANCELED'
  street_address?: string
  updated_at: string
}
type CreateBankRequest = {
  account_number: string
  bank_code: string
  bank_code_type: 'ABA' | 'BIC'
  city?: string
  country?: string
  extra_fields?: BankAdditionalFields
  name: string
  postal_code?: string
  state_province?: string
  street_address?: string
}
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
type TokenizationMintCallback = {
  client_account_id?: string
  client_external_account_id?: string
  client_id?: string
  network?: TokenizationNetwork
  tokenization_request_id: string
  tx_hash: string
  wallet_address?: string
}
type TokenizationIssuer =
  | 'binance'
  | 'bitget'
  | 'coinbase'
  | 'ondo'
  | 'robinhood'
  | 'st0x'
  | 'xstocks'
type TokenizationRequestStatus = 'pending' | 'rejected' | 'completed'
type TokenizationTransferStatus = 'pending' | 'completed' | 'rejected'
type TokenizationRequestType = 'mint' | 'redeem'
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
type TokenizationRedeemRequest = {
  client_account_id?: string
  client_external_account_id?: string
  client_id?: string
  issuer_request_id: string
  network: TokenizationNetwork
  qty: string
  token_symbol: string
  tx_hash: string
  underlying_symbol: string
  wallet_address: string
}
type TokenizationRedeemResponse = {
  created_at: string
  issuer: TokenizationIssuer
  issuer_request_id: string
  network: TokenizationNetwork
  qty: string
  status: TokenizationRequestStatus
  token_symbol: string
  tokenization_request_id: string
  tx_hash: string
  type: TokenizationRequestType
  underlying_symbol: string
  wallet_address: string
}
type TokenizationMintRequest = {
  client_request_id?: string
  issuer: TokenizationIssuer
  network: TokenizationNetwork
  qty: string
  underlying_symbol: string
  wallet_address: string
}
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
type TransferDirection = 'INCOMING' | 'OUTGOING'
type TransferIRADetails = {
  distribution_reason?: string
  fed_withholding_amount?: string
  fed_withholding_pct?: string
  state_withholding_amount?: string
  state_withholding_pct?: string
  tax_year?: string
}
type TransferStatus =
  | 'QUEUED'
  | 'APPROVAL_PENDING'
  | 'PENDING'
  | 'SENT_TO_CLEARING'
  | 'REJECTED'
  | 'CANCELED'
  | 'APPROVED'
  | 'COMPLETE'
  | 'RETURNED'
type TransferType = 'ach' | 'wire'
type Transfer = {
  account_id: string
  additional_information?: string | null
  amount: string
  bank_id?: string
  created_at: string
  direction: TransferDirection
  expires_at?: string
  fee?: string | null
  fee_payment_method?: string | null
  hold_until?: string
  id: string
  instant_amount?: string
  ira?: TransferIRADetails
  reason?: string | null
  relationship_id?: string
  requested_amount?: string | null
  status: TransferStatus
  type: TransferType
  updated_at?: string
}
type FeePaymentMethod = 'user' | 'invoice'
type TransferIRATaxWithholding = { fed_pct?: string; state_pct?: string }
type TransferIRA = {
  distribution_reason?: string
  tax_withholding?: TransferIRATaxWithholding
  tax_year?: string
}
type CreateTransferRequest = {
  additional_information?: string | null
  amount: string
  bank_id?: string
  direction: TransferDirection
  fee_payment_method?: FeePaymentMethod
  ira?: TransferIRA
  relationship_id?: string
  transfer_type: TransferType
}
type CryptoWallet = { address?: string; chain?: string; created_at?: string }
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
type CreateCryptoTransferRequest = {
  address: string
  amount: string
  asset: string
  chain?: 'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'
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
type UpdateWhitelistedAddressTravelRuleInfoRequest = { travel_rule_info: TravelRuleInfo }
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
  | 'stopped'
  | 'rejected'
  | 'suspended'
  | 'calculated'
type TradeActivitySide = 'buy' | 'sell' | 'sell_short'
type TradeActivity = {
  cum_qty?: string
  leaves_qty?: string
  order_id?: string
  order_status?: OrderStatus
  price?: string
  qty?: string
  side?: TradeActivitySide
  symbol?: string
  transaction_time?: string
  type?: 'fill' | 'partial_fill'
}
type ActivitySubType = string
type NonTradeActivity = {
  activity_sub_type?: ActivitySubType
  created_at?: string
  currency?: string
  cusip?: string
  date?: string
  description?: string
  group_id?: string
  net_amount?: string
  per_share_amount?: string
  qty?: string
  status?: 'executed' | 'correct' | 'canceled'
  symbol?: string
  transfer_id?: string
}
type Activity = { account_id?: string; activity_type?: ActivityType; id?: string } & (
  | TradeActivity
  | NonTradeActivity
)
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
type OvercontributedIRAAccount = {
  account_id?: string
  tax_year?: number
  total_contribution_amount?: number
}
type NextPageToken = string | null
type OptionsApprovalsList = {
  next_page_token?: NextPageToken
  options_approvals?: OptionsApprovalResponse[]
}
type PartyAgreementType =
  | 'margin_agreement'
  | 'certifications_and_resolutions_statement'
  | 'nasdaq_agreement'
  | 'nyse_agreement'
  | 'oauth_api_agreement'
  | 'opra_agreement'
  | 'trusted_contact_consent'
  | 'custodian_customer_agreement'
type CreatePartyAgreementRequest = {
  agreement: PartyAgreementType
  ip_address: string
  party_id: string
  revision?: string
  signed_at: string
  signer_party_id?: string
}
type PerAccountAgreementType =
  | 'account_agreement'
  | 'customer_agreement'
  | 'options_agreement'
  | 'master_securities_lending_agreement'
  | 'crypto_agreement'
  | 'dvp_customer_agreement'
  | 'etc_agreement'
  | 'joint_account_agreement'
type CreateAccountAgreementRequest = {
  account_id: string
  agreement: PerAccountAgreementType
  ip_address: string
  party_id: string
  revision?: string
  signed_at: string
  signer_party_id?: string
}
type CreateAgreementRequest = CreatePartyAgreementRequest | CreateAccountAgreementRequest
type SignedAgreementType =
  | 'margin_agreement'
  | 'certifications_and_resolutions_statement'
  | 'nasdaq_agreement'
  | 'nyse_agreement'
  | 'oauth_api_agreement'
  | 'opra_agreement'
  | 'trusted_contact_consent'
  | 'custodian_customer_agreement'
  | 'account_agreement'
  | 'customer_agreement'
  | 'options_agreement'
  | 'master_securities_lending_agreement'
  | 'crypto_agreement'
  | 'dvp_customer_agreement'
  | 'etc_agreement'
  | 'joint_account_agreement'
type SignedAgreement = {
  account_id?: string
  agreement: SignedAgreementType
  ip_address: string
  party_id: string
  revision?: string
  signed_at: string
  signer_party_id?: string
}
type PartyErrorResponse = {
  error:
    | 'invalid_request'
    | 'not_found'
    | 'unauthorized'
    | 'forbidden'
    | 'internal_error'
    | 'party_not_found'
    | 'invalid_party_id'
    | 'email_in_use'
    | 'rate_limited'
  error_description?: string
  fields?: { error?: string; name: string }[]
}
type AssetClass = 'us_equity' | 'us_option' | 'us_index' | 'crypto' | 'crypto_perp' | 'ipo'
type Exchange =
  | 'AMEX'
  | 'ARCA'
  | 'BATS'
  | 'NYSE'
  | 'NASDAQ'
  | 'NYSEARCA'
  | 'OTC'
  | 'TXSE'
  | 'CRYPTO'
  | 'ERSX'
  | 'CRXL'
  | 'ASCX'
  | 'INDEX'
  | ''
type Asset = {
  attributes?: (
    | 'ptp_no_exception'
    | 'ptp_with_exception'
    | 'ipo'
    | 'has_options'
    | 'options_late_close'
    | 'fractional_eh_enabled'
    | 'overnight_tradable'
    | 'overnight_halted'
  )[]
  borrow_status?: 'easy_to_borrow' | 'hard_to_borrow'
  class: AssetClass
  exchange: Exchange
  fractionable: boolean
  id: string
  maintenance_margin_requirement?: number
  margin_requirement_long: string
  margin_requirement_short: string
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
type AssetEntryRequirements = { regt_long?: string; regt_short?: string; symbol: string }
type BondStatus = 'outstanding' | 'matured' | 'pre_issuance'
type CallType = 'ordinary' | 'make_whole' | 'regulatory' | 'special'
type CouponFrequency = 'annual' | 'semi_annual' | 'quarterly' | 'monthly' | 'zero'
type CouponType = 'fixed' | 'floating' | 'zero'
type DayCount = 'A/360' | 'A/365' | '30/360' | '30/365' | 'A/A' | '30E/360' | 'B/252' | 'A/364'
type SpOutlook = 'positive' | 'negative' | 'developing' | 'stable' | 'not_rated' | 'not_meaningful'
type UsCorporate = {
  accrued_interest?: number
  bond_status: BondStatus
  call_type?: CallType
  callable: boolean
  close_price?: number
  close_price_date?: string
  close_yield_to_maturity?: number
  close_yield_to_worst?: number
  convertible: boolean
  country_domicile: string
  coupon: number
  coupon_frequency: CouponFrequency
  coupon_type: CouponType
  cusip: string
  dated_date: string
  day_count: DayCount
  description: string
  description_short: string
  first_coupon_date?: string
  fractionable: boolean
  isin: string
  issue_date: string
  issue_minimum_denomination: number
  issue_price: number
  issue_size: number
  issuer: string
  last_coupon_date?: string
  liquidity_institutional_aggregate?: number
  liquidity_institutional_buy?: number
  liquidity_institutional_sell?: number
  liquidity_micro_aggregate?: number
  liquidity_micro_buy?: number
  liquidity_micro_sell?: number
  liquidity_retail_aggregate?: number
  liquidity_retail_buy?: number
  liquidity_retail_sell?: number
  marginable: boolean
  maturity_date?: string
  next_call_date?: string
  next_call_price?: number
  next_coupon_date?: string
  par_value: number
  perpetual: boolean
  puttable: boolean
  reg_s: boolean
  reissue_date?: string
  reissue_price?: number
  reissue_size?: number
  sector: string
  seniority: string
  sp_creditwatch?: string
  sp_creditwatch_date?: string
  sp_outlook?: SpOutlook
  sp_outlook_date?: string
  sp_rating?: string
  sp_rating_date?: string
  ticker: string
  tradable: boolean
}
type UsCorporatesResp = { us_corporates: UsCorporate[] }
type TreasurySubtype = 'bond' | 'bill' | 'note' | 'strips' | 'tips' | 'floating'
type UsTreasury = {
  bond_status: BondStatus
  close_price?: number
  close_price_date?: string
  close_yield_to_maturity?: number
  close_yield_to_worst?: number
  coupon: number
  coupon_frequency: CouponFrequency
  coupon_type: CouponType
  cusip: string
  description: string
  description_short: string
  first_coupon_date?: string
  fractionable: boolean
  isin: string
  issue_date: string
  last_coupon_date?: string
  maturity_date: string
  next_coupon_date?: string
  subtype: TreasurySubtype
  tradable: boolean
}
type UsTreasuriesResp = { us_treasuries: UsTreasury[] }
type LegacyCalendarDay = {
  close: string
  date: string
  open: string
  session_close: string
  session_open: string
  settlement_date: string
}
type LegacyPublicCalendarResp = LegacyCalendarDay[]
type APRTierDetails = { as_of?: string; total_accounts?: number; total_balance?: string }
type APRTier = {
  account_rate_bps?: number
  correspondent_rate_bps?: number
  created_at?: string
  currency?: string
  details?: APRTierDetails
  id?: string
  is_default?: boolean
  name?: string
  updated_at?: string
}
type ListAPRTiersResponse = { apr_tiers?: APRTier[] }
type LegacyClock = { is_open: boolean; next_close: string; next_open: string; timestamp: string }
type AnnouncementCASubType =
  | 'cash'
  | 'stock'
  | 'merger_update'
  | 'merger_completion'
  | 'stock_split'
  | 'unit_split'
  | 'reverse_split'
  | 'recapitalization'
  | 'spinoff'
type AnnouncementCAType = 'dividend' | 'merger' | 'split' | 'spinoff'
type Announcement = {
  ca_sub_type: AnnouncementCASubType
  ca_type: AnnouncementCAType
  cash: string | null
  corporate_action_id: string
  declaration_date: string
  ex_date: string | null
  id: string
  initiating_original_cusip: string
  initiating_symbol: string
  new_rate: string | null
  old_rate: string | null
  payable_date: string
  record_date: string | null
  target_original_cusip: string | null
  target_symbol: string | null
}
type CountryInfo = {
  crypto_risk_rating: 'low' | 'medium' | 'high' | 'restricted' | 'prohibited'
  crypto_supported_states?: string[]
  full_name: string
  securities_risk_rating: 'low' | 'medium' | 'high' | 'restricted' | 'prohibited'
}
type CountryInfos = { [key: string]: CountryInfo }
type FPSLInterest = { customer: string; partner: string }
type FPSLAnalyticsLoansResponse = {
  account_number: string
  in_progress_lending_activities: bigint
  interest: FPSLInterest
  total_lending_activities: bigint
}
type FPSLError = { message?: string }
type FPSLLoan = {
  account_id: string
  account_number: string
  collateral: string
  correspondent: string
  date: string
  interest?: FPSLInterest
  market_value: string
  quantity: bigint
  symbol: string
  updated_at?: string
}
type ListFPSLLoansResponse = { loans: FPSLLoan[]; next_page_token: string | null }
type FPSLTier = {
  created_at?: string
  customer_split?: number
  id?: string
  market?: string
  partner_split?: number
  tier_name?: string
  updated_at?: string
}
type ListSortBy = 'created_at' | 'amount' | 'deadline'
type SortOrder = 'ASC' | 'DESC'
type InstantFundingStatus = 'PENDING' | 'CANCELED' | 'EXECUTED' | 'FAILED' | 'COMPLETED'
type IFFeeType = 'partner' | 'alpaca'
type IFFee = { amount: string; id: string; type: IFFeeType }
type Interest = {
  amount: string
  created_at: string
  date: string
  id: string
  reconciled_at: string
  status: InstantFundingStatus
}
type InstantFunding = {
  account_no: string
  amount: string
  created_at: string
  deadline: string
  fees: IFFee[]
  id: string
  interests: Interest[]
  remaining_payable: string
  source_account_no: string
  status: InstantFundingStatus
  system_date: string
  total_interest: string
}
type CreateIFTransferRequest = { account_no: string; amount: string; source_account_no: string }
type CorrespondentLimit = {
  amount_available?: string
  amount_in_use?: string
  amount_limit?: string
}
type AccountLimit = {
  account_no: string
  amount_available: string
  amount_in_use: string
  amount_limit: string
}
type ReportsResponse = {
  account_no: string
  deadline: string
  instant_funding_transfers?: InstantFunding[]
  system_date: string
  total_amount_owed: string
  total_interest_penalty: string
}
type JITAssetClass = 'crypto' | 'us_equity'
type SettlementStatus = 'PENDING' | 'AWAITING_ADDITIONAL_FUNDS' | 'COMPLETED' | 'FAILED'
type SettlementResponse = {
  additional_info?: string
  asset_class?: JITAssetClass
  completed_at?: string
  created_at: string
  currency?: string
  id: string
  interest_amount?: string
  reason?: string
  source_account_number?: string
  status: SettlementStatus
  total_amount: string
  updated_at: string
}
type SettlementsResponse = { settlements: SettlementResponse[] }
type TransmitterInfo = {
  originator_bank_account_number?: string
  originator_bank_name?: string
  originator_city?: string
  originator_country?: string
  originator_full_name?: string
  originator_postal_code?: string
  originator_state?: string
  originator_street_address?: string
  other_identifying_information?: string
}
type SettlementTransfer = { instant_transfer_id: string; transmitter_info: TransmitterInfo }
type CreateSettlementRequest = { additional_info?: string; transfers: SettlementTransfer[] }
type IPOOffering = {
  anticipated_shares?: bigint
  availability: 'available' | 'not_available' | 'closed'
  cusip_id?: string
  description?: string
  ipo_reference: string
  logo_small?: string
  max_price: string
  max_ticket_size?: string
  min_price: string
  min_ticket_size?: string
  name: string
  no_new_orders: boolean
  offering_type: string
  prospectus_url?: string
  settlement_date?: string
  ticker_symbol?: string
  trade_date?: string
  underwriters?: string[]
  unit_step_size?: string
}
type IPOOfferingListResponse = { data: IPOOffering[]; next_page_token: string | null }
type IPOOfferingResponse = { data: IPOOffering }
type SettlementAccount = {
  account_number: string
  amount: string
  transmitter_info: TransmitterInfo
}
type CreateJITSettlementRequest = {
  accounts: SettlementAccount[]
  additional_info?: string
  asset_class: JITAssetClass
  currency: string
}
type JournalStatus =
  | 'pending'
  | 'canceled'
  | 'executed'
  | 'activity_created'
  | 'queued'
  | 'rejected'
  | 'deleted'
  | 'refused'
  | 'sent_to_clearing'
  | 'correct'
type JournalBase = {
  created_at?: string
  currency: string
  description: string
  from_account: string
  id: string
  net_amount: string | null
  price: string | null
  qty: string | null
  settle_date: string | null
  status: JournalStatus
  symbol: string | null
  system_date: string | null
  to_account: string
  transmitter_info?: TransmitterInfo
}
type JNLC = JournalBase & {
  entry_type: 'JNLC'
  transmitter_account_number?: string
  transmitter_address?: string
  transmitter_financial_institution?: string
  transmitter_name?: string
  transmitter_timestamp?: string
}
type JNLS = JournalBase & { entry_type: 'JNLS' }
type Journal = JNLC | JNLS
type JournalEntryType = 'JNLC' | 'JNLS'
type CreateJournalRequest = {
  amount?: string
  currency?: string
  description?: string
  entry_type: JournalEntryType
  from_account: string
  qty?: string
  symbol?: string
  to_account: string
  transmitter_account_number?: string
  transmitter_address?: string
  transmitter_financial_institution?: string
  transmitter_name?: string
  transmitter_timestamp?: string
}
type BatchJournalRequest = {
  correspondent?: string
  entries: {
    amount: string | null
    currency?: string | null
    description?: string
    qty?: string | null
    symbol?: string
    to_account: string
    transmitter_account_number?: string
    transmitter_address?: string
    transmitter_financial_institution?: string
    transmitter_name?: string
    transmitter_timestamp?: string
  }[]
  entry_type: 'JNLC'
  from_account: string
}
type BatchJournalResponseJNLC = JNLC & { error_message?: string }
type BatchJournalResponseJNLS = JNLS & { error_message?: string }
type BatchJournalResponse = BatchJournalResponseJNLC | BatchJournalResponseJNLS
type ReverseBatchJournalRequest = {
  entries?: { amount?: string; currency?: string; description?: string; from_account?: string }[]
  entry_type?: 'JNLC'
  to_account?: string
}
type OAuthTokenRequest = {
  account_id: string
  client_id: string
  client_secret: string
  redirect_uri: string
  scope: string
}
type AuthorizeOAuthTokenResponse = {
  client_id: string
  code: string
  redirect_uri: string
  scope: string
}
type OathClientResponse = {
  client_id?: string
  description?: string
  live_trading_approved?: boolean
  name?: string
  privacy_policy?: string
  redirect_uri?: string[]
  status?: 'ACTIVE' | 'DISABLED'
  terms_of_use?: string
  url?: string
}
type IssueOAuthTokenResponse = { access_token: string; scope: string; token_type: 'Bearer' }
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
  style: 'american' | 'european'
  symbol: string
  tradable: boolean
  type: 'call' | 'put'
  underlying_asset_id: string
  underlying_symbol: string
}
type RebalancingConditionsResponse = {
  day: string | null
  percent: string | null
  sub_type: string
  type: 'drift_band' | 'calendar' | 'on_portfolio_update'
}
type PortfolioWeights = { percent: string; symbol: string | null; type: 'cash' | 'asset' }
type Portfolio = {
  cooldown_days: number
  created_at?: string
  description?: string
  id?: string
  name?: string
  rebalance_conditions: RebalancingConditionsResponse[]
  status?: 'active' | 'inactive' | 'needs_adjustment'
  updated_at?: string
  weights?: PortfolioWeights[]
}
type UnexpectedError = { error: string; message: string }
type RebalancingConditions = {
  day?: string
  percent?: string
  sub_type?: 'absolute' | 'relative' | 'weekly' | 'monthly' | 'quarterly' | 'annually'
  type?: 'drift_band' | 'calendar' | 'on_portfolio_update'
}
type PortfolioWeightRequestBase = {
  percent: string
  symbol?: string | null
  type: 'cash' | 'asset'
}
type PortfolioWeightCashEntry = PortfolioWeightRequestBase & { type: 'cash' }
type PortfolioWeightAssetEntry = PortfolioWeightRequestBase & { symbol: string; type: 'asset' }
type PortfolioWeightRequest = PortfolioWeightCashEntry | PortfolioWeightAssetEntry
type CommissionType = 'notional' | 'qty' | 'bps'
type OrderGroupRole = 'entry' | 'take_profit' | 'stop_loss'
type OrderClass = 'simple' | 'bracket' | 'oco' | 'oto' | 'mleg' | ''
type OrderType = 'market' | 'limit' | 'stop' | 'stop_limit' | 'trailing_stop'
type PositionIntent = 'buy_to_open' | 'buy_to_close' | 'sell_to_open' | 'sell_to_close'
type OrderSide = 'buy' | 'sell'
type TimeInForce = 'day' | 'gtc' | 'opg' | 'cls' | 'ioc' | 'fok'
type OrderLeg = {
  asset_class?: AssetClass
  asset_id?: string
  canceled_at?: string | null
  client_order_id?: string
  commission?: string
  commission_bps?: string
  commission_type?: CommissionType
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
  id: string
  legs?: { [key: string]: unknown }[] | null
  limit_price?: string | null
  notional?: string | null
  order_class?: OrderClass
  order_type?: OrderType
  position_intent?: PositionIntent
  qty?: string | null
  replaced_at?: string | null
  replaced_by?: string | null
  replaces?: string | null
  settlement_currency?: string
  side?: OrderSide
  status?: OrderStatus
  stop_price?: string | null
  submitted_at?: string
  swap_fee_bps?: string
  swap_rate?: string
  symbol: string
  time_in_force?: TimeInForce
  trail_percent?: string | null
  trail_price?: string | null
  type?: OrderType
  updated_at?: string
  usd?: { [key: string]: unknown }
}
type Order = {
  asset_class?: AssetClass
  asset_id?: string
  cancel_requested_at?: string | null
  canceled_at?: string | null
  client_order_id?: string
  commission?: string
  commission_bps?: string
  commission_type?: CommissionType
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
  id: string
  legs?: OrderLeg[] | null
  limit_price?: string | null
  notional?: string | null
  order_class?: OrderClass
  order_type?: OrderType
  position_intent?: PositionIntent
  qty?: string | null
  replaced_at?: string | null
  replaced_by?: string | null
  replaces?: string | null
  settlement_currency?: string
  side?: OrderSide
  status?: OrderStatus
  stop_price?: string | null
  submitted_at?: string
  swap_fee_bps?: string
  swap_rate?: string
  symbol: string
  time_in_force?: TimeInForce
  trail_percent?: string | null
  trail_price?: string | null
  type?: OrderType
  updated_at?: string
  usd?: { [key: string]: unknown }
}
type PortfolioRunInitiator = 'system' | 'api' | 'dashboard'
type SkippedOrder = {
  currency?: string
  notional?: string
  reason: string
  reason_details: string
  side?: 'buy' | 'sell' | 'sell_short'
  symbol: string
}
type PortfolioRunStatus =
  | 'QUEUED'
  | 'IN_PROGRESS'
  | 'CANCELED'
  | 'CANCELED_MID_RUN'
  | 'ERROR'
  | 'TIMEOUT'
  | 'COMPLETED_ADJUSTED'
  | 'COMPLETED_SUCCESS'
type PortfolioRunType = 'full_rebalance' | 'partial_liquidation' | 'invest_cash'
type PortfolioRun = {
  account_id?: string
  canceled_at?: string
  completed_at?: string
  failed_orders?: Order[]
  id?: string
  initiated_from?: PortfolioRunInitiator
  orders?: Order[]
  portfolio_id?: string
  reason?: string
  skipped_orders?: SkippedOrder[]
  status?: PortfolioRunStatus
  type?: PortfolioRunType
  updated_at?: string
  weights?: PortfolioWeights[]
}
type TradeMarker = 'discretionary' | 'unsolicited'
type PortfolioSubscription = {
  account_id: string
  created_at: string
  id: string
  last_rebalanced_at?: string
  portfolio_id: string
  trade_marker: TradeMarker | null
}
type AggregatePositionResponse = {
  asset_type?: AssetClass
  closing_price?: string
  cusip?: string
  long_market_value?: string
  long_qty?: string
  num_accounts?: number
  short_market_value?: string
  short_qty?: string
  symbol?: string
}
type DailyCashInterest = {
  account_accrued_interest?: string
  account_id?: string
  account_rate_bps?: number
  apr_tier_id?: string
  apr_tier_name?: string
  cash_balance?: string
  correspondent_fee?: string
  correspondent_rate_bps?: number
  currency?: string
  date?: string
}
type EoDCashInterestReportResponse = {
  interest?: DailyCashInterest[]
  next_page_token?: string | null
}
type USDPosition = {
  avg_entry_price?: string
  change_today?: string
  cost_basis?: string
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
  asset_marginable?: boolean
  avg_entry_price: string
  avg_entry_swap_rate?: string
  change_today: string
  cost_basis: string
  current_price: string
  exchange: string
  lastday_price: string
  market_value: string
  qty: string
  qty_available: string
  side: 'long' | 'short'
  swap_rate?: string
  symbol: string
  unrealized_intraday_pl: string
  unrealized_intraday_plpc: string
  unrealized_pl: string
  unrealized_plpc: string
  usd?: USDPosition
}
type CreateSimulatedIncomingWireRequest = {
  amount: string
  currency?: Currency
  delay_until?: string | null
  wire_instructions: string
}
type SimulatedIncomingWire = {
  account_number: string
  amount: string
  batch_processed_at: string
  correspondent: string
  create_at: string
  currency: Currency
  delay_until: string | null
  id: string
  status: TransferStatus
  wire_instructions: string
}
type RestrictToLiquidationReasons = {
  ach_return?: boolean
  position_to_equity_ratio?: boolean
  unspecified?: boolean
}
type AdminConfigurations = {
  acct_daily_transfer_limit?: string
  allow_instant_ach?: boolean
  disable_algodash_access?: boolean
  disable_api_key?: boolean
  disable_crypto?: boolean
  disable_day_trading?: boolean
  disable_fractional?: boolean
  disable_shorting?: boolean
  incoming_transfers_blocked?: boolean
  max_margin_multiplier?: string
  max_options_trading_level?: 0 | 1 | 2 | 3
  outgoing_transfers_blocked?: boolean
  restrict_to_liquidation_reasons?: RestrictToLiquidationReasons
}
type TradeAccount = {
  account_blocked: boolean
  account_number: string | null
  accrued_fees: string
  admin_configurations: AdminConfigurations
  balance_asof: string
  buying_power: string
  cash: string
  cash_transferable?: string
  cash_withdrawable?: string
  clearing_broker?: string
  created_at: string
  crypto_status: AccountStatus
  currency: string
  effective_buying_power: string
  equity: string
  id: string
  initial_margin: string
  intraday_adjustments?: string
  last_buying_power?: string
  last_cash?: string
  last_equity: string
  last_initial_margin?: string
  last_long_market_value?: string
  last_maintenance_margin: string
  last_options_buying_power?: string
  last_regt_buying_power?: string
  last_short_market_value?: string
  long_market_value: string
  maintenance_margin: string
  memoposts?: string
  multiplier: string
  non_marginable_buying_power: string
  options_approved_level?: 0 | 1 | 2 | 3
  options_buying_power?: string
  options_trading_level?: 0 | 1 | 2 | 3
  pending_reg_taf_fees?: string
  pending_transfer_out?: string
  portfolio_value: string
  position_market_value: string
  previous_close?: string
  regt_buying_power: string
  short_market_value: string
  shorting_enabled: boolean
  sma: string
  status: AccountStatus
  trade_suspended_by_user: boolean
  trading_blocked: boolean
  transfers_blocked: boolean
  user_configurations?: AccountConfigurations | null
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
type USDAccountTradingLimit = {
  available?: string
  daily_net_limit?: string
  held?: string
  used?: string
}
type AccountTradingLimit = {
  available?: string
  daily_net_limit?: string
  held?: string
  swap_rate?: string
  usd?: USDAccountTradingLimit
  used?: string
}
type OrderClosedResponse = { body?: Order; id: string; status: number }
type AdvancedInstructions = {
  algorithm?: 'DMA'
  destination?: 'IEX' | 'MEMX'
  display_qty?: string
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
  commission?: string
  commission_bps?: string
  commission_type?: CommissionType
  extended_hours?: boolean
  instructions?: string
  legs?: MLegOrderLeg[]
  limit_price?: string
  notional?: string
  order_class?: OrderClass
  position_intent?: PositionIntent
  qty?: string
  side?: OrderSide
  source?: string
  stop_loss?: { limit_price?: string; stop_price?: string }
  stop_price?: string
  subtag?: string
  swap_fee_bps?: string
  symbol?: string
  take_profit?: { limit_price?: string }
  time_in_force: TimeInForce
  trail_percent?: string
  trail_price?: string
  type: OrderType
}
type UpdateOrderRequest = {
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
  code: string
  existing_qty?: string
  held_for_options?: string
  held_for_orders?: string
  message: string
  symbol?: string
}
type PositionClosedResponse = { body?: Order | ClosePositionError; status: number; symbol: string }
type DoNotExerciseRequest = { [key: string]: unknown }
type DoNotExerciseResponse = { [key: string]: unknown }
type ExerciseRequest = { commission?: string; qty?: string }
type ExerciseResponse = { qty_exercised?: string; qty_remaining?: string }
type WatchlistWithoutAsset = {
  account_id: string
  created_at: string
  id: string
  name: string
  updated_at: string
}
type CreateWatchlistRequest = { name: string; symbols: string[] }
type Watchlist = {
  account_id: string
  assets?: Asset[]
  created_at: string
  id: string
  name: string
  updated_at: string
}
type Transaction = {
  account_id?: string
  account_name?: string
  account_no?: string
  amount?: string
  balance?: string
  contra_account_name?: string
  description?: string
  entry_type?: string
  system_date?: string
}
type JITLedgerAccount = { created_at?: string; id?: string; ledger_name?: string; status?: string }
type DailyTradingLimit = {
  cash_held?: string
  correspondent?: string
  daily_net_limit?: string
  executed_buys?: string
  executed_sells?: string
  in_use_limit?: string
  open_buys?: string
  open_sells?: string
}
type JITReportType =
  | 'detail'
  | 'detail_v2'
  | 'net_summary'
  | 'net_summary_v2'
  | 'net_payment'
  | 'net_payment_final'
  | 'gross_summary'
  | 'gross_summary_v2'
  | 'gross_payment'
  | 'gross_payment_final'
  | 'obligation'
  | 'obligation_v2'
  | 'settlement'
  | 'balance'
  | 'summary'
  | 'payment'
type JITReportDownloadURL = { expires_at: string; filename: string; url: string }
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
    '/v1beta/accounts/:account_id/funding_wallet': {
      $get:
        | {
            input: { param: { account_id: string } }
            output: FundingWallet
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { account_id: string } }
            output: FundingWallet
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1beta/accounts/:account_id/funding_wallet/funding_details': {
      $get:
        | {
            input: { param: { account_id: string } } & {
              query: { payment_type?: FundingDetailPaymentType; currency?: string }
            }
            output: unknown
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              query: { payment_type?: FundingDetailPaymentType; currency?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank': {
      $delete:
        | {
            input: { param: { account_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { account_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { account_id: string } } & {
              json: {
                account_number: string
                account_type?: 'checking' | 'savings'
                bank_account_holder_name?: string
                bank_country: string
                bank_name: string
                bic_swift?: string
                city: string
                currency: string
                iban?: string
                postal_code?: string
                routing_code?: string
                routing_code_type?:
                  | 'sort_code'
                  | 'aba'
                  | 'bsb_code'
                  | 'institution_no'
                  | 'bank_code'
                  | 'branch_code'
                  | 'clabe'
                  | 'cnaps'
                  | 'ifsc'
                state_or_province?: string
                street_address: string
              }
            }
            output: FundingWalletRecipientBank
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              json: {
                account_number: string
                account_type?: 'checking' | 'savings'
                bank_account_holder_name?: string
                bank_country: string
                bank_name: string
                bic_swift?: string
                city: string
                currency: string
                iban?: string
                postal_code?: string
                routing_code?: string
                routing_code_type?:
                  | 'sort_code'
                  | 'aba'
                  | 'bsb_code'
                  | 'institution_no'
                  | 'bank_code'
                  | 'branch_code'
                  | 'clabe'
                  | 'cnaps'
                  | 'ifsc'
                state_or_province?: string
                street_address: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1beta/accounts/:account_id/funding_wallet/transfers': {
      $get:
        | {
            input: { param: { account_id: string } }
            output: ListTransfersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1beta/accounts/:account_id/funding_wallet/transfers/:transfer_id': {
      $get:
        | {
            input: { param: { account_id: string; transfer_id: string } }
            output: FundingWalletTransfer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; transfer_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account_id: string; transfer_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1beta/accounts/:account_id/funding_wallet/withdrawal': {
      $post:
        | {
            input: { param: { account_id: string } } & {
              json: CreateFundingWalletWithdrawalRequest
            }
            output: FundingWalletTransfer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              json: CreateFundingWalletWithdrawalRequest
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1beta/accounts/funding_wallet': {
      $post:
        | {
            input: { json: BatchCreateFundingWalletRequest }
            output: BatchCreateFundingWalletResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BatchCreateFundingWalletRequest }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1beta/demo/banking/funding': {
      $post:
        | {
            input: { json: DemoFundingTransfer }
            output: DemoFundingTransfer
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: DemoFundingTransfer }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/v1beta1/acats': {
      $get:
        | {
            input: {
              query: {
                account_number?: string
                transfer_type?: AcatsDtccTransferType
                transfer_direction?: AcatsTransferDirection
                transfer_status?: AcatsTransferStatus
                dtcc_status?: AcatsDtccStatus
                contra_broker_number?: string
                since?: AcatsTimestamp
                until?: AcatsTimestamp
                sort_direction?: AcatsSortDirection
                sort_by?:
                  | 'account_number'
                  | 'total_transfer_value'
                  | 'created_at'
                  | 'contra_account_number'
                  | 'contra_broker_number'
                  | 'external_transfer_id'
                  | 'settled_at'
                  | 'status'
                  | 'transfer_type'
                  | 'updated_at'
                limit?: unknown
                page_token?: AcatsPageToken
              }
            }
            output: AcatsListTransfersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                account_number?: string
                transfer_type?: AcatsDtccTransferType
                transfer_direction?: AcatsTransferDirection
                transfer_status?: AcatsTransferStatus
                dtcc_status?: AcatsDtccStatus
                contra_broker_number?: string
                since?: AcatsTimestamp
                until?: AcatsTimestamp
                sort_direction?: AcatsSortDirection
                sort_by?:
                  | 'account_number'
                  | 'total_transfer_value'
                  | 'created_at'
                  | 'contra_account_number'
                  | 'contra_broker_number'
                  | 'external_transfer_id'
                  | 'settled_at'
                  | 'status'
                  | 'transfer_type'
                  | 'updated_at'
                limit?: unknown
                page_token?: AcatsPageToken
              }
            }
            output: AcatsError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                account_number?: string
                transfer_type?: AcatsDtccTransferType
                transfer_direction?: AcatsTransferDirection
                transfer_status?: AcatsTransferStatus
                dtcc_status?: AcatsDtccStatus
                contra_broker_number?: string
                since?: AcatsTimestamp
                until?: AcatsTimestamp
                sort_direction?: AcatsSortDirection
                sort_by?:
                  | 'account_number'
                  | 'total_transfer_value'
                  | 'created_at'
                  | 'contra_account_number'
                  | 'contra_broker_number'
                  | 'external_transfer_id'
                  | 'settled_at'
                  | 'status'
                  | 'transfer_type'
                  | 'updated_at'
                limit?: unknown
                page_token?: AcatsPageToken
              }
            }
            output: AcatsError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                account_number?: string
                transfer_type?: AcatsDtccTransferType
                transfer_direction?: AcatsTransferDirection
                transfer_status?: AcatsTransferStatus
                dtcc_status?: AcatsDtccStatus
                contra_broker_number?: string
                since?: AcatsTimestamp
                until?: AcatsTimestamp
                sort_direction?: AcatsSortDirection
                sort_by?:
                  | 'account_number'
                  | 'total_transfer_value'
                  | 'created_at'
                  | 'contra_account_number'
                  | 'contra_broker_number'
                  | 'external_transfer_id'
                  | 'settled_at'
                  | 'status'
                  | 'transfer_type'
                  | 'updated_at'
                limit?: unknown
                page_token?: AcatsPageToken
              }
            }
            output: AcatsError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1beta1/acats/:account_id': {
      $get:
        | {
            input: { param: { account_id: string } } & {
              query: { limit?: unknown; page_token?: AcatsPageToken }
            }
            output: AcatsListTransfersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              query: { limit?: unknown; page_token?: AcatsPageToken }
            }
            output: AcatsError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } } & {
              query: { limit?: unknown; page_token?: AcatsPageToken }
            }
            output: AcatsError
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { account_id: string } } & { json: AcatsInitiateTransferRequest }
            output: AcatsInitiateTransferResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { account_id: string } } & { json: AcatsInitiateTransferRequest }
            output: AcatsError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { json: AcatsInitiateTransferRequest }
            output: AcatsError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } } & { json: AcatsInitiateTransferRequest }
            output: AcatsError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { account_id: string } } & { json: AcatsInitiateTransferRequest }
            output: AcatsError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1beta1/acats/:account_id/:acats_id': {
      $get:
        | {
            input: { param: { account_id: string; acats_id: string } }
            output: AcatsTransfer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; acats_id: string } }
            output: AcatsError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string; acats_id: string } }
            output: AcatsError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: string; acats_id: string } }
            output: AcatsError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1beta1/acats/:account_id/:acats_id/assets': {
      $get:
        | {
            input: { param: { account_id: string; acats_id: string } }
            output: AcatsListAssetsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; acats_id: string } }
            output: AcatsError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string; acats_id: string } }
            output: AcatsError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: string; acats_id: string } }
            output: AcatsError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1beta1/acats/contrabrokers': {
      $get:
        | { input: {}; output: AcatsListContraBrokersResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: AcatsError; outputFormat: 'json'; status: 403 }
        | { input: {}; output: AcatsError; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/v1beta1/logos/:symbol': {
      $get: {
        input: { param: { symbol: string } } & { query: { placeholder?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v1/accounts': {
      $get: {
        input: {
          query: {
            query?: string
            created_after?: string
            created_before?: string
            status?: string
            sort?: 'asc' | 'desc'
            entities?:
              | 'agreements'
              | 'contact'
              | 'disclosures'
              | 'documents'
              | 'identity'
              | 'trading_configurations'
              | 'trusted_contact'
          }
        }
        output: AccountExtended[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { json: AccountCreationRequest }
            output: Account
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AccountCreationRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | { input: { json: AccountCreationRequest }; output: {}; outputFormat: string; status: 409 }
        | {
            input: { json: AccountCreationRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id': {
      $get: {
        input: { param: { account_id: string } }
        output: AccountExtended
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { account_id: string } } & { json: AccountUpdateRequest }
            output: AccountExtended
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { json: AccountUpdateRequest }
            output: string
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { json: AccountUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } } & { json: AccountUpdateRequest }
            output: string
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id/ach_relationships': {
      $get: {
        input: { param: { account_id: string } } & { query: { statuses?: string } }
        output: ACHRelationship[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { account_id: string } } & { json: CreateACHRelationshipRequest }
            output: ACHRelationship
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { json: CreateACHRelationshipRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { json: CreateACHRelationshipRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: string } } & { json: CreateACHRelationshipRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/v1/accounts/:account_id/ach_relationships/:ach_relationship_id': {
      $delete:
        | {
            input: { param: { account_id: string; ach_relationship_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account_id: string; ach_relationship_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account_id: string; ach_relationship_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/accounts/:account_id/actions/close': {
      $post:
        | {
            input: { param: { account_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/accounts/:account_id/cip': {
      $get: {
        input: { param: { account_id: string } }
        output: CIPInfo
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: string } } & { json: CIPInfo }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v1/accounts/:account_id/documents': {
      $get:
        | {
            input: { param: { account_id: string } } & {
              query: {
                start?: string
                end?: string
                type?:
                  | 'account_application'
                  | 'account_statement'
                  | 'crypto_account_statement'
                  | 'options_application'
                  | 'tax_statement'
                  | 'trade_confirmation_json'
                  | 'trade_confirmation'
              }
            }
            output: AccountDocument[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              query: {
                start?: string
                end?: string
                type?:
                  | 'account_application'
                  | 'account_statement'
                  | 'crypto_account_statement'
                  | 'options_application'
                  | 'tax_statement'
                  | 'trade_confirmation_json'
                  | 'trade_confirmation'
              }
            }
            output: string
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v1/accounts/:account_id/documents/:document_id/download': {
      $get:
        | {
            input: { param: { account_id: string; document_id: string } }
            output: {}
            outputFormat: string
            status: 301
          }
        | {
            input: { param: { account_id: string; document_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/accounts/:account_id/documents/upload': {
      $post:
        | {
            input: { param: { account_id: string } } & { json: OwnerDocumentUploadRequest[] }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account_id: string } } & { json: OwnerDocumentUploadRequest[] }
            output: string
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { json: OwnerDocumentUploadRequest[] }
            output: string
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v1/accounts/:account_id/documents/w8ben/:document_id/download': {
      $get:
        | {
            input: { param: { account_id: string; document_id: string } }
            output: {}
            outputFormat: string
            status: 301
          }
        | {
            input: { param: { account_id: string; document_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/accounts/:account_id/onfido/sdk': {
      $patch:
        | {
            input: { param: { account_id: string } } & {
              json: { outcome: OnfidoSDKOutcome; reason?: string; token: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              json: { outcome: OnfidoSDKOutcome; reason?: string; token: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account_id: string } } & {
              json: { outcome: OnfidoSDKOutcome; reason?: string; token: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id/onfido/sdk/tokens': {
      $get:
        | {
            input: { param: { account_id: string } } & {
              query: { referrer?: string; platform?: string }
            }
            output: { token?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              query: { referrer?: string; platform?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id/options/approval': {
      $post:
        | {
            input: { param: { account_id: string } } & { json: OptionsApprovalRequest }
            output: OptionsApprovalResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { json: OptionsApprovalRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { json: OptionsApprovalRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: string } } & { json: OptionsApprovalRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id/recipient_banks': {
      $get:
        | {
            input: { param: { account_id: string } } & {
              query: { status?: 'ACTIVE' | 'INACTIVE'; bank_name?: string }
            }
            output: Bank[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              query: { status?: 'ACTIVE' | 'INACTIVE'; bank_name?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
      $post:
        | {
            input: { param: { account_id: string } } & { json: CreateBankRequest }
            output: Bank
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { json: CreateBankRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { json: CreateBankRequest }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/v1/accounts/:account_id/recipient_banks/:bank_id': {
      $delete:
        | {
            input: { param: { account_id: string; bank_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account_id: string; bank_id: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { account_id: string; bank_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/accounts/:account_id/tokenization/callback/mint': {
      $post:
        | {
            input: { param: { account_id: string } } & { json: TokenizationMintCallback }
            output: TokenizationRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { json: TokenizationMintCallback }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { json: TokenizationMintCallback }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: string } } & { json: TokenizationMintCallback }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } } & { json: TokenizationMintCallback }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id/tokenization/callback/redeem': {
      $post:
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TokenizationRedeemRequest }
            output: TokenizationRedeemResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TokenizationRedeemRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TokenizationRedeemRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TokenizationRedeemRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TokenizationRedeemRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id/tokenization/mint': {
      $post:
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TokenizationMintRequest }
            output: TokenizationMintResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TokenizationMintRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TokenizationMintRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TokenizationMintRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TokenizationMintRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id/tokenization/requests': {
      $get:
        | {
            input: { param: { account_id: string } } & {
              query: {
                type?: 'mint' | 'redeem'
                status?: 'pending' | 'rejected' | 'completed'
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
            input: { param: { account_id: string } } & {
              query: {
                type?: 'mint' | 'redeem'
                status?: 'pending' | 'rejected' | 'completed'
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
            input: { param: { account_id: string } } & {
              query: {
                type?: 'mint' | 'redeem'
                status?: 'pending' | 'rejected' | 'completed'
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
            input: { param: { account_id: string } } & {
              query: {
                type?: 'mint' | 'redeem'
                status?: 'pending' | 'rejected' | 'completed'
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
    '/v1/accounts/:account_id/tokenization/requests/:tokenization_request_id': {
      $get:
        | {
            input: { param: { account_id: string; tokenization_request_id: string } }
            output: TokenizationRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; tokenization_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: string; tokenization_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string; tokenization_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: string; tokenization_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id/tokenization/requests:by_client_request_id': {
      $get:
        | {
            input: { param: { account_id: string } } & { query: { client_request_id: string } }
            output: TokenizationRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { query: { client_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: string } } & { query: { client_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } } & { query: { client_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: string } } & { query: { client_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id/tokenization/requests:by_issuer_request_id': {
      $get:
        | {
            input: { param: { account_id: string } } & { query: { issuer_request_id: string } }
            output: TokenizationRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { query: { issuer_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: string } } & { query: { issuer_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } } & { query: { issuer_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: string } } & { query: { issuer_request_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id/transfers': {
      $get: {
        input: { param: { account_id: string } } & {
          query: { direction?: 'INCOMING' | 'OUTGOING'; limit?: unknown; offset?: unknown }
        }
        output: Transfer[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: CreateTransferRequest }
            output: Transfer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: CreateTransferRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: CreateTransferRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: CreateTransferRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/accounts/:account_id/transfers/:transfer_id': {
      $delete:
        | {
            input: { param: { account_id: string; transfer_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: string; transfer_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/accounts/:account_id/wallets': {
      $get:
        | {
            input: { param: { account_id: string } } & {
              query: {
                asset?: string
                chain?: 'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'
                network?: 'ethereum' | 'solana'
              }
            }
            output: CryptoWallet
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              query: {
                asset?: string
                chain?: 'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'
                network?: 'ethereum' | 'solana'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/accounts/:account_id/wallets/transfers': {
      $get:
        | {
            input: { param: { account_id: string } }
            output: CryptoTransfer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { account_id: string } } & { json: CreateCryptoTransferRequest }
            output: CryptoTransfer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { json: CreateCryptoTransferRequest }
            output: TravelRuleErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/accounts/:account_id/wallets/transfers/:transfer_id': {
      $get: {
        input: { param: { account_id: string; transfer_id: string } }
        output: CryptoTransfer
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/accounts/:account_id/wallets/whitelists': {
      $get:
        | {
            input: { param: { account_id: string } }
            output: WhitelistedAddress
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { account_id: string } } & {
              json: {
                address?: string
                asset?: string
                chain?: 'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'
                travel_rule_info?: TravelRuleInfo
              }
            }
            output: WhitelistedAddress
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              json: {
                address?: string
                asset?: string
                chain?: 'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'
                travel_rule_info?: TravelRuleInfo
              }
            }
            output: TravelRuleErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id': {
      $delete: {
        input: { param: { account_id: string; whitelisted_address_id: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id/travel-rule-info': {
      $patch:
        | {
            input: { param: { account_id: string; whitelisted_address_id: string } } & {
              json: UpdateWhitelistedAddressTravelRuleInfoRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: string; whitelisted_address_id: string } } & {
              json: UpdateWhitelistedAddressTravelRuleInfoRequest
            }
            output: TravelRuleErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/accounts/activities': {
      $get: {
        input: {
          query: {
            account_id?: string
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
        output: Activity[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/accounts/activities/:activity_type': {
      $get: {
        input: { param: { activity_type: ActivityTypeFilter } } & {
          query: {
            account_id?: string
            order_id?: string
            date?: string
            until?: string
            after?: string
            direction?: 'asc' | 'desc'
            page_size?: unknown
            page_token?: string
          }
        }
        output: Activity[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/accounts/ira_excess_contributions': {
      $get:
        | { input: {}; output: OvercontributedIRAAccount[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/v1/accounts/options/approvals': {
      $get:
        | {
            input: {
              query: {
                account_id?: string
                requested_level?: unknown
                approved_level?: unknown
                status?: OptionsApprovalStatus
                page_size?: unknown
                page_token?: string
              }
            }
            output: OptionsApprovalsList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                account_id?: string
                requested_level?: unknown
                approved_level?: unknown
                status?: OptionsApprovalStatus
                page_size?: unknown
                page_token?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                account_id?: string
                requested_level?: unknown
                approved_level?: unknown
                status?: OptionsApprovalStatus
                page_size?: unknown
                page_token?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                account_id?: string
                requested_level?: unknown
                approved_level?: unknown
                status?: OptionsApprovalStatus
                page_size?: unknown
                page_token?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/accounts/positions': {
      $get: {
        input: { query: { page?: unknown } }
        output: { as_of?: string; positions?: { [key: string]: unknown } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/agreements': {
      $post:
        | {
            input: { json: CreateAgreementRequest }
            output: SignedAgreement
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateAgreementRequest }
            output: PartyErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateAgreementRequest }
            output: PartyErrorResponse
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/assets': {
      $get: {
        input: {
          query: {
            status?: 'active' | 'inactive' | 'all'
            asset_class?: 'us_equity' | 'crypto'
            attributes?: unknown
          }
        }
        output: Asset[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/assets/:symbol_or_asset_id': {
      $get:
        | {
            input: { param: { symbol_or_asset_id: string } }
            output: Asset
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
    '/v1/assets/entry-requirements': {
      $get: {
        input: { query: { symbols: string } }
        output: AssetEntryRequirements[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/assets/fixed_income/us_corporates': {
      $get:
        | {
            input: {
              query: { bond_status?: BondStatus; isins?: string; cusips?: string; tickers?: string }
            }
            output: UsCorporatesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { bond_status?: BondStatus; isins?: string; cusips?: string; tickers?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: { bond_status?: BondStatus; isins?: string; cusips?: string; tickers?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              query: { bond_status?: BondStatus; isins?: string; cusips?: string; tickers?: string }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: { bond_status?: BondStatus; isins?: string; cusips?: string; tickers?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: { bond_status?: BondStatus; isins?: string; cusips?: string; tickers?: string }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1/assets/fixed_income/us_treasuries': {
      $get:
        | {
            input: {
              query: {
                subtype?: TreasurySubtype
                bond_status?: BondStatus
                cusips?: string
                isins?: string
              }
            }
            output: UsTreasuriesResp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                subtype?: TreasurySubtype
                bond_status?: BondStatus
                cusips?: string
                isins?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              query: {
                subtype?: TreasurySubtype
                bond_status?: BondStatus
                cusips?: string
                isins?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                subtype?: TreasurySubtype
                bond_status?: BondStatus
                cusips?: string
                isins?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              query: {
                subtype?: TreasurySubtype
                bond_status?: BondStatus
                cusips?: string
                isins?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v1/calendar': {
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
    '/v1/cash_interest/apr_tiers': {
      $get:
        | { input: {}; output: ListAPRTiersResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 429 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/v1/clock': {
      $get:
        | { input: {}; output: LegacyClock; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
        | { input: {}; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/v1/corporate_actions/announcements': {
      $get:
        | {
            input: {
              query: {
                ca_types: string
                since: string
                until: string
                symbol?: string
                cusip?: string
                date_type?: 'declaration_date' | 'ex_date' | 'record_date' | 'payable_date'
              }
            }
            output: Announcement[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                ca_types: string
                since: string
                until: string
                symbol?: string
                cusip?: string
                date_type?: 'declaration_date' | 'ex_date' | 'record_date' | 'payable_date'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v1/corporate_actions/announcements/:id': {
      $get:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 400 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 422 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 500 }
    }
  } & {
    '/v1/country-info': {
      $get: { input: {}; output: CountryInfos; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/v1/events/accounts/status': {
      $get: {
        input: {
          query: {
            since?: string
            until?: string
            since_id?: unknown
            until_id?: unknown
            since_ulid?: string
            until_ulid?: string
            id?: string
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v1/events/journals/status': {
      $get: {
        input: {
          query: {
            since?: string
            until?: string
            since_id?: unknown
            until_id?: unknown
            since_ulid?: string
            until_ulid?: string
            id?: string
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v1/events/nta': {
      $get: {
        input: {
          query: {
            id?: string
            since?: string
            until?: string
            since_id?: unknown
            until_id?: unknown
            since_ulid?: string
            until_ulid?: string
            include_preprocessing?: string
            group_id?: string
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v1/events/transfers/status': {
      $get:
        | {
            input: {
              query: {
                since?: string
                until?: string
                since_id?: unknown
                until_id?: unknown
                since_ulid?: string
                until_ulid?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                since?: string
                until?: string
                since_id?: unknown
                until_id?: unknown
                since_ulid?: string
                until_ulid?: string
              }
            }
            output: {}
            outputFormat: string
            status: 410
          }
    }
  } & {
    '/v1/fpsl/analytics/:account_id/loans': {
      $get:
        | {
            input: { param: { account_id: string } } & { query: { start?: string; end?: string } }
            output: FPSLAnalyticsLoansResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { query: { start?: string; end?: string } }
            output: FPSLError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { query: { start?: string; end?: string } }
            output: FPSLError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: string } } & { query: { start?: string; end?: string } }
            output: FPSLError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } } & { query: { start?: string; end?: string } }
            output: FPSLError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/fpsl/loans': {
      $get:
        | {
            input: {
              query: {
                account_id?: string
                start?: string
                end?: string
                page_token?: string
                limit?: unknown
              }
            }
            output: ListFPSLLoansResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                account_id?: string
                start?: string
                end?: string
                page_token?: string
                limit?: unknown
              }
            }
            output: FPSLError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                account_id?: string
                start?: string
                end?: string
                page_token?: string
                limit?: unknown
              }
            }
            output: FPSLError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                account_id?: string
                start?: string
                end?: string
                page_token?: string
                limit?: unknown
              }
            }
            output: FPSLError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                account_id?: string
                start?: string
                end?: string
                page_token?: string
                limit?: unknown
              }
            }
            output: FPSLError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/fpsl/tiers': {
      $get:
        | { input: {}; output: FPSLTier[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 429 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/v1/instant_funding': {
      $get:
        | {
            input: {
              query: {
                sort_by?: ListSortBy
                sort_order?: SortOrder
                limit?: unknown
                offset?: unknown
                system_date?: string
                deadline?: string
                status?: InstantFundingStatus
                before?: string
              }
            }
            output: InstantFunding[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                sort_by?: ListSortBy
                sort_order?: SortOrder
                limit?: unknown
                offset?: unknown
                system_date?: string
                deadline?: string
                status?: InstantFundingStatus
                before?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateIFTransferRequest }
            output: InstantFunding
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateIFTransferRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateIFTransferRequest }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/instant_funding/:instant_funding_id': {
      $delete:
        | {
            input: { param: { instant_funding_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { instant_funding_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { instant_funding_id: string } }
            output: InstantFunding
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { instant_funding_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/instant_funding/limits': {
      $get:
        | { input: {}; output: CorrespondentLimit; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/v1/instant_funding/limits/accounts': {
      $get:
        | {
            input: { query: { account_numbers: unknown } }
            output: AccountLimit[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { account_numbers: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/instant_funding/reports': {
      $get:
        | {
            input: { query: { report_type?: 'summary' | 'detail'; system_date?: string } }
            output: ReportsResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { report_type?: 'summary' | 'detail'; system_date?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/instant_funding/settlements': {
      $get:
        | {
            input: { query: { statuses?: string } }
            output: SettlementsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { statuses?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: CreateSettlementRequest }
            output: SettlementResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateSettlementRequest }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/instant_funding/settlements/:settlement_id': {
      $get:
        | {
            input: { param: { settlement_id: string } }
            output: SettlementResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { settlement_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/ipos': {
      $get: {
        input: {
          query: {
            availability?: 'available' | 'not_available' | 'closed'
            ticker?: string
            limit?: unknown
            page_token?: string
          }
        }
        output: IPOOfferingListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/ipos/:offering_reference': {
      $get:
        | {
            input: { param: { offering_reference: string } }
            output: IPOOfferingResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { offering_reference: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/jit/settlements': {
      $get:
        | {
            input: { query: { statuses?: string } }
            output: SettlementsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { statuses?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: CreateJITSettlementRequest }
            output: SettlementResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateJITSettlementRequest }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/jit/settlements/:settlement_id': {
      $get:
        | {
            input: { param: { settlement_id: string } }
            output: SettlementResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { settlement_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/journals': {
      $get:
        | {
            input: {
              query: {
                after?: string
                before?: string
                status?: JournalStatus
                entry_type?: 'JNLC' | 'JNLS'
                to_account?: string
                from_account?: string
                limit?: unknown
              }
            }
            output: Journal[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                after?: string
                before?: string
                status?: JournalStatus
                entry_type?: 'JNLC' | 'JNLS'
                to_account?: string
                from_account?: string
                limit?: unknown
              }
            }
            output: string
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                after?: string
                before?: string
                status?: JournalStatus
                entry_type?: 'JNLC' | 'JNLS'
                to_account?: string
                from_account?: string
                limit?: unknown
              }
            }
            output: string
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateJournalRequest }
            output: Journal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateJournalRequest }
            output: string
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateJournalRequest }
            output: string
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateJournalRequest }
            output: string
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: CreateJournalRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/journals/:journal_id': {
      $delete:
        | {
            input: { param: { journal_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { journal_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { journal_id: string } }
            output: {}
            outputFormat: string
            status: 422
          }
      $get: {
        input: { param: { journal_id: string } }
        output: Journal
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/journals/batch': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: BatchJournalRequest }
            output: BatchJournalResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: BatchJournalRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/journals/reverse_batch': {
      $post:
        | {
            input: { json: ReverseBatchJournalRequest }
            output: JNLC[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ReverseBatchJournalRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: ReverseBatchJournalRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { json: ReverseBatchJournalRequest }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/oauth/authorize': {
      $post:
        | {
            input: { json: OAuthTokenRequest }
            output: AuthorizeOAuthTokenResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: OAuthTokenRequest }; output: string; outputFormat: 'json'; status: 401 }
        | { input: { json: OAuthTokenRequest }; output: string; outputFormat: 'json'; status: 422 }
    }
  } & {
    '/v1/oauth/clients/:client_id': {
      $get:
        | {
            input: { param: { client_id: string } } & {
              query: { response_type?: 'code' | 'token'; redirect_uri?: string; scope?: string }
            }
            output: OathClientResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { client_id: string } } & {
              query: { response_type?: 'code' | 'token'; redirect_uri?: string; scope?: string }
            }
            output: string
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/v1/oauth/token': {
      $post:
        | {
            input: { json: OAuthTokenRequest }
            output: IssueOAuthTokenResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: OAuthTokenRequest }; output: string; outputFormat: 'json'; status: 401 }
        | { input: { json: OAuthTokenRequest }; output: string; outputFormat: 'json'; status: 422 }
    }
  } & {
    '/v1/options/contracts': {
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
            type?: 'call' | 'put'
            style?: 'american' | 'european'
            strike_price_gte?: unknown
            strike_price_lte?: unknown
            page_token?: string
            limit?: unknown
            ppind?: string
          }
        }
        output: { next_page_token?: NextPageToken; option_contracts: OptionContract[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/options/contracts/:symbol_or_id': {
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
    '/v1/rebalancing/portfolios': {
      $get:
        | {
            input: {
              query: {
                name?: string
                description?: string
                symbol?: string
                portfolio_id?: string
                status?: 'active' | 'inactive' | 'needs_adjustment'
              }
            }
            output: Portfolio[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                description?: string
                symbol?: string
                portfolio_id?: string
                status?: 'active' | 'inactive' | 'needs_adjustment'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                name?: string
                description?: string
                symbol?: string
                portfolio_id?: string
                status?: 'active' | 'inactive' | 'needs_adjustment'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                name?: string
                description?: string
                symbol?: string
                portfolio_id?: string
                status?: 'active' | 'inactive' | 'needs_adjustment'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                name?: string
                description?: string
                symbol?: string
                portfolio_id?: string
                status?: 'active' | 'inactive' | 'needs_adjustment'
              }
            }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Portfolio
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 415
          }
        | {
            input: {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rebalancing/portfolios/:portfolio_id': {
      $delete:
        | {
            input: { param: { portfolio_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { portfolio_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { portfolio_id: string } }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { portfolio_id: string } }
            output: Portfolio
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { portfolio_id: string } }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { portfolio_id: string } } & {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Portfolio
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_id: string } } & {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_id: string } } & {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_id: string } } & {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_id: string } } & {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_id: string } } & {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 415
          }
        | {
            input: { param: { portfolio_id: string } } & {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { portfolio_id: string } } & {
              json: {
                cooldown_days?: number
                description?: string
                name?: string
                rebalance_conditions?: RebalancingConditions[]
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rebalancing/runs': {
      $get:
        | {
            input: {
              query: {
                account_id?: string
                status?: string
                type?: string
                page_token?: unknown
                limit?: unknown
              }
            }
            output: { next_page_token: number | null; runs: PortfolioRun[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                account_id?: string
                status?: string
                type?: string
                page_token?: unknown
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                account_id?: string
                status?: string
                type?: string
                page_token?: unknown
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                account_id?: string
                status?: string
                type?: string
                page_token?: unknown
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                account_id?: string
                status?: string
                type?: string
                page_token?: unknown
                limit?: unknown
              }
            }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: {
                account_id: string
                amount?: string | number | null
                type: 'full_rebalance' | 'invest_cash'
                weights?: PortfolioWeightRequest[]
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              json: {
                account_id: string
                amount?: string | number | null
                type: 'full_rebalance' | 'invest_cash'
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                account_id: string
                amount?: string | number | null
                type: 'full_rebalance' | 'invest_cash'
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                account_id: string
                amount?: string | number | null
                type: 'full_rebalance' | 'invest_cash'
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                account_id: string
                amount?: string | number | null
                type: 'full_rebalance' | 'invest_cash'
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                account_id: string
                amount?: string | number | null
                type: 'full_rebalance' | 'invest_cash'
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 415
          }
        | {
            input: {
              json: {
                account_id: string
                amount?: string | number | null
                type: 'full_rebalance' | 'invest_cash'
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              json: {
                account_id: string
                amount?: string | number | null
                type: 'full_rebalance' | 'invest_cash'
                weights?: PortfolioWeightRequest[]
              }
            }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rebalancing/runs/:run_id': {
      $delete:
        | { input: { param: { run_id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { run_id: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { run_id: string } }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { param: { run_id: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { run_id: string } }; output: Error; outputFormat: 'json'; status: 422 }
        | {
            input: { param: { run_id: string } }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { run_id: string } }
            output: PortfolioRun
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { run_id: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { run_id: string } }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { param: { run_id: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { run_id: string } }; output: Error; outputFormat: 'json'; status: 422 }
        | {
            input: { param: { run_id: string } }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rebalancing/subscriptions': {
      $get:
        | {
            input: {
              query: {
                account_id?: string
                portfolio_id?: string
                page_token?: unknown
                limit?: unknown
              }
            }
            output: { next_page_token: number | null; subscriptions: PortfolioSubscription[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                account_id?: string
                portfolio_id?: string
                page_token?: unknown
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                account_id?: string
                portfolio_id?: string
                page_token?: unknown
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                account_id?: string
                portfolio_id?: string
                page_token?: unknown
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                account_id?: string
                portfolio_id?: string
                page_token?: unknown
                limit?: unknown
              }
            }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: {
              json: { account_id?: string; portfolio_id?: string; trade_marker?: TradeMarker }
            }
            output: PortfolioSubscription
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: { account_id?: string; portfolio_id?: string; trade_marker?: TradeMarker }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: { account_id?: string; portfolio_id?: string; trade_marker?: TradeMarker }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: { account_id?: string; portfolio_id?: string; trade_marker?: TradeMarker }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: { account_id?: string; portfolio_id?: string; trade_marker?: TradeMarker }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: { account_id?: string; portfolio_id?: string; trade_marker?: TradeMarker }
            }
            output: Error
            outputFormat: 'json'
            status: 415
          }
        | {
            input: {
              json: { account_id?: string; portfolio_id?: string; trade_marker?: TradeMarker }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              json: { account_id?: string; portfolio_id?: string; trade_marker?: TradeMarker }
            }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/rebalancing/subscriptions/:subscription_id': {
      $delete:
        | {
            input: { param: { subscription_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { subscription_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscription_id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { subscription_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { subscription_id: string } }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { subscription_id: string } }
            output: PortfolioSubscription
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscription_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscription_id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { subscription_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscription_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { subscription_id: string } }
            output: Error | UnexpectedError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/reporting/eod/aggregate_positions': {
      $get: {
        input: { query: { date: string; symbols?: string; firm_accounts?: string } }
        output: AggregatePositionResponse[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/reporting/eod/cash_interest': {
      $get:
        | {
            input: {
              query: {
                account_id?: string
                date?: string
                after?: string
                before?: string
                direction?: 'asc' | 'desc'
                page_size?: unknown
                page_token?: string
              }
            }
            output: EoDCashInterestReportResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                account_id?: string
                date?: string
                after?: string
                before?: string
                direction?: 'asc' | 'desc'
                page_size?: unknown
                page_token?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                account_id?: string
                date?: string
                after?: string
                before?: string
                direction?: 'asc' | 'desc'
                page_size?: unknown
                page_token?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                account_id?: string
                date?: string
                after?: string
                before?: string
                direction?: 'asc' | 'desc'
                page_size?: unknown
                page_token?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: {
                account_id?: string
                date?: string
                after?: string
                before?: string
                direction?: 'asc' | 'desc'
                page_size?: unknown
                page_token?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/reporting/eod/positions': {
      $get:
        | {
            input: {
              query: {
                account_id?: string
                asset?: string
                asof?: string
                page_token?: string
                limit?: unknown
              }
            }
            output: {
              asof?: string
              next_page_token?: NextPageToken
              positions?: { [key: string]: Position[] }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                account_id?: string
                asset?: string
                asof?: string
                page_token?: string
                limit?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/v1/testing/incoming_wires': {
      $post:
        | {
            input: { json: CreateSimulatedIncomingWireRequest }
            output: SimulatedIncomingWire
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateSimulatedIncomingWireRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateSimulatedIncomingWireRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateSimulatedIncomingWireRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: CreateSimulatedIncomingWireRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: CreateSimulatedIncomingWireRequest }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/trading/accounts/:account_id/account': {
      $get: {
        input: { param: { account_id: string } }
        output: TradeAccount
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/trading/accounts/:account_id/account/configurations': {
      $patch: {
        input: { param: { account_id: string } } & { json: AccountConfigurations }
        output: AccountConfigurations
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/trading/accounts/:account_id/account/portfolio/history': {
      $get:
        | {
            input: { param: { account_id: string } } & {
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
            input: { param: { account_id: string } } & {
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
            status: 401
          }
        | {
            input: { param: { account_id: string } } & {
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
            input: { param: { account_id: string } } & {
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
            input: { param: { account_id: string } } & {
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
            input: { param: { account_id: string } } & {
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
            input: { param: { account_id: string } } & {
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
            input: { param: { account_id: string } } & {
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
    '/v1/trading/accounts/:account_id/limits': {
      $get:
        | {
            input: { param: { account_id: string } }
            output: AccountTradingLimit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/trading/accounts/:account_id/orders': {
      $delete:
        | {
            input: { param: { account_id: string } }
            output: OrderClosedResponse[]
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { account_id: string } } & {
              query: {
                status?: 'open' | 'closed' | 'all'
                limit?: unknown
                asset_class?: unknown
                after?: string
                until?: string
                direction?: 'asc' | 'desc'
                nested?: string
                symbols?: string
                qty_above?: string
                qty_below?: string
                subtag?: string
              }
            }
            output: Order[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              query: {
                status?: 'open' | 'closed' | 'all'
                limit?: unknown
                asset_class?: unknown
                after?: string
                until?: string
                direction?: 'asc' | 'desc'
                nested?: string
                symbols?: string
                qty_above?: string
                qty_below?: string
                subtag?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & {
              query: {
                status?: 'open' | 'closed' | 'all'
                limit?: unknown
                asset_class?: unknown
                after?: string
                until?: string
                direction?: 'asc' | 'desc'
                nested?: string
                symbols?: string
                qty_above?: string
                qty_below?: string
                subtag?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { account_id: string } } & { json: CreateOrderRequest }
            output: Order
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { json: CreateOrderRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { json: CreateOrderRequest }
            output: string
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string } } & { json: CreateOrderRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: string } } & { json: CreateOrderRequest }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/v1/trading/accounts/:account_id/orders/:order_id': {
      $delete:
        | {
            input: { param: { account_id: string; order_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account_id: string; order_id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string; order_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { account_id: string; order_id: string } }
            output: Order
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; order_id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string; order_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { account_id: string; order_id: string } } & {
              json: UpdateOrderRequest
            }
            output: Order
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; order_id: string } } & {
              json: UpdateOrderRequest
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string; order_id: string } } & {
              json: UpdateOrderRequest
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account_id: string; order_id: string } } & {
              json: UpdateOrderRequest
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v1/trading/accounts/:account_id/orders/estimation': {
      $post: {
        input: { param: { account_id: string } } & {
          json: {
            notional?: string
            side?: OrderSide
            swap_fee_bps?: number
            symbol?: string
            time_in_force?: TimeInForce
            type?: OrderType
          }
        }
        output: Order
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/trading/accounts/:account_id/orders:by_client_order_id': {
      $get:
        | {
            input: { param: { account_id: string } } & { query: { client_order_id: string } }
            output: Order
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { query: { client_order_id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: string } } & { query: { client_order_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v1/trading/accounts/:account_id/positions': {
      $delete:
        | {
            input: { param: { account_id: string } } & { query: { cancel_orders?: string } }
            output: PositionClosedResponse[]
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { param: { account_id: string } } & { query: { cancel_orders?: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { account_id: string } } & { query: { cancel_orders?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $get: {
        input: { param: { account_id: string } }
        output: Position[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/trading/accounts/:account_id/positions/:symbol_or_asset_id': {
      $delete: {
        input: { param: { account_id: string; symbol_or_asset_id: string } } & {
          query: { qty?: string; percentage?: string }
        }
        output: Order
        outputFormat: 'json'
        status: 200
      }
      $get:
        | {
            input: { param: { account_id: string; symbol_or_asset_id: string } }
            output: Position
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; symbol_or_asset_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/do-not-exercise': {
      $post:
        | {
            input: { param: { account_id: string; symbol_or_contract_id: string } } & {
              json: DoNotExerciseRequest
            }
            output: DoNotExerciseResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; symbol_or_contract_id: string } } & {
              json: DoNotExerciseRequest
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: string; symbol_or_contract_id: string } } & {
              json: DoNotExerciseRequest
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/exercise': {
      $post:
        | {
            input: { param: { account_id: string; symbol_or_contract_id: string } } & {
              json: ExerciseRequest
            }
            output: ExerciseResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; symbol_or_contract_id: string } } & {
              json: ExerciseRequest
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/trading/accounts/:account_id/watchlists': {
      $get: {
        input: { param: { account_id: string } }
        output: WatchlistWithoutAsset[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { account_id: string } } & { json: CreateWatchlistRequest }
            output: Watchlist
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { json: CreateWatchlistRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id': {
      $delete: {
        input: { param: { account_id: string; watchlist_id: string } }
        output: {}
        outputFormat: string
        status: 200
      }
      $get: {
        input: { param: { account_id: string; watchlist_id: string } }
        output: Watchlist
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { account_id: string; watchlist_id: string } } & {
              json: { symbol?: string }
            }
            output: Watchlist
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; watchlist_id: string } } & {
              json: { symbol?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account_id: string; watchlist_id: string } } & {
              json: { symbol?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { account_id: string; watchlist_id: string } } & {
              json: CreateWatchlistRequest
            }
            output: Watchlist
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; watchlist_id: string } } & {
              json: CreateWatchlistRequest
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id/:symbol': {
      $delete:
        | {
            input: { param: { account_id: string; watchlist_id: string; symbol: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: string; watchlist_id: string; symbol: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/transfers/jit/:ledger_id/balances': {
      $get: {
        input: { param: { ledger_id: string } } & {
          query: { start_date?: string; end_date?: string }
        }
        output: {
          activity_amount?: string
          ending_balance?: string
          id?: string
          ledger_name?: string
          ledger_no?: string
          starting_balance?: string
          transactions?: Transaction[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v1/transfers/jit/ledgers': {
      $get: { input: {}; output: JITLedgerAccount[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/v1/transfers/jit/limits': {
      $get: { input: {}; output: DailyTradingLimit; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/v1/transfers/jit/reports': {
      $get:
        | {
            input: {
              query: {
                report_type: JITReportType
                system_date: string
                asset_class?: 'us_equity' | 'crypto'
                response_type?: 'inline' | 'download_url'
              }
            }
            output: JITReportDownloadURL
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                report_type: JITReportType
                system_date: string
                asset_class?: 'us_equity' | 'crypto'
                response_type?: 'inline' | 'download_url'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/v1/wallets/fees/estimate': {
      $get:
        | {
            input: {
              query: { asset?: string; from_address?: string; to_address?: string; amount?: string }
            }
            output: { fee?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { asset?: string; from_address?: string; to_address?: string; amount?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/v1/wallets/travel-rule/vasps': {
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
    '/v2beta1/accounts/:account_id/events/activities/:event_id': {
      $get: {
        input: { param: { account_id: string; event_id: string } }
        output: {}
        outputFormat: string
        status: 200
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
    '/v2/calendar/:market': {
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
    '/v2/clock': {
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
  } & {
    '/v2/events/admin-actions': {
      $get: {
        input: { query: { since?: string; until?: string; since_id?: string; until_id?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/events/funding/status': {
      $get: {
        input: { query: { since?: string; until?: string; since_id?: string; until_id?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/events/ipos': {
      $get: {
        input: { query: { since?: string; until?: string; since_id?: string; until_id?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/events/journals/status': {
      $get: {
        input: {
          query: {
            since?: string
            until?: string
            since_id?: string
            until_id?: string
            id?: string
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/events/rebalancer': {
      $get: {
        input: {
          query: { since?: string; until?: string; since_id?: string; until_id?: string }
        } & { header: { 'Last-Event-Id'?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/events/system': {
      $get: {
        input: { query: { since?: string; until?: string; since_id?: string; until_id?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/events/trades': {
      $get: {
        input: { query: { since?: string; until?: string; since_id?: string; until_id?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  },
  '/'
>
export default routes
