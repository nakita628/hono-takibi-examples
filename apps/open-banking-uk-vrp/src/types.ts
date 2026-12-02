type OBActiveCurrencyAndAmountSimpleType = string
type ActiveOrHistoricCurrencyCode = string
type OBActiveOrHistoricCurrencyAndAmount = {
  Amount: OBActiveCurrencyAndAmountSimpleType
  Currency: ActiveOrHistoricCurrencyCode
}
type OBVRPConsentType = string
type OBVRPAuthenticationMethods = string
type OBVRPInteractionTypes = 'InSession' | 'OffSession'
type OBDomesticVRPControlParameters = {
  ValidFromDateTime?: string
  ValidToDateTime?: string
  MaximumIndividualAmount: OBActiveOrHistoricCurrencyAndAmount
  PeriodicLimits: {
    PeriodType: 'Day' | 'Week' | 'Fortnight' | 'Month' | 'Half-year' | 'Year'
    PeriodAlignment: 'Consent' | 'Calendar'
    Amount: OBActiveCurrencyAndAmountSimpleType
    Currency: ActiveOrHistoricCurrencyCode
  }[]
  VRPType: OBVRPConsentType[]
  PSUAuthenticationMethods: OBVRPAuthenticationMethods[]
  PSUInteractionTypes?: OBVRPInteractionTypes[]
  SupplementaryData?: { [key: string]: unknown }
}
type OBInternalAccountIdentification4Code = string
type ExternalProxyAccountType1Code =
  | 'TELE'
  | 'EMAL'
  | 'DNAM'
  | 'CINC'
  | 'COTX'
  | 'COID'
  | 'CUST'
  | 'DRLC'
  | 'EIDN'
  | 'EWAL'
  | 'PVTX'
  | 'LEIC'
  | 'MBNO'
  | 'NIDN'
  | 'CCPT'
  | 'SHID'
  | 'SOSE'
  | 'TOKN'
  | 'UBIL'
  | 'VIPN'
  | 'BIID'
type OBProxy1 = { Identification: string; Code: ExternalProxyAccountType1Code; Type?: string }
type OBCashAccountDebtorWithName = {
  SchemeName: OBInternalAccountIdentification4Code
  Identification: string
  Name?: string
  SecondaryIdentification?: string
  Proxy?: OBProxy1
}
type OBCashAccountCreditor3 = {
  SchemeName: OBInternalAccountIdentification4Code
  Identification: string
  Name: string
  SecondaryIdentification?: string
  Proxy?: OBProxy1
}
type OBAddressType2Code = 'BIZZ' | 'DLVY' | 'MLTO' | 'PBOX' | 'ADDR' | 'HOME' | 'CORR' | 'STAT'
type Department = string
type SubDepartment = string
type StreetName = string
type BuildingNumber = string
type BuildingName = string
type Floor = string
type UnitNumber = string
type Room = string
type PostBox = string
type TownName = string
type DistrictName = string
type CareOf = string
type PostCode = string
type CountrySubDivision = string
type CountryCode = string
type OBPostalAddress7 = {
  AddressType?: OBAddressType2Code
  Department?: Department
  SubDepartment?: SubDepartment
  StreetName?: StreetName
  BuildingNumber?: BuildingNumber
  BuildingName?: BuildingName
  Floor?: Floor
  UnitNumber?: UnitNumber
  Room?: Room
  PostBox?: PostBox
  TownLocationName?: TownName
  DistrictName?: DistrictName
  CareOf?: CareOf
  PostCode?: PostCode
  TownName?: TownName
  CountrySubDivision?: CountrySubDivision
  Country?: CountryCode
  AddressLine?: string[]
}
type LEI = string
type OBUltimateCreditor1 = {
  Name?: string
  Identification?: string
  LEI?: LEI
  SchemeName?: OBInternalAccountIdentification4Code
  PostalAddress?: OBPostalAddress7
}
type OBUltimateDebtor1 = {
  Name?: string
  Identification?: string
  LEI?: LEI
  SchemeName?: OBInternalAccountIdentification4Code
  PostalAddress?: OBPostalAddress7
}
type ExternalDocumentType1Code =
  | 'CINV'
  | 'CNFA'
  | 'CONT'
  | 'CREN'
  | 'DEBN'
  | 'DISP'
  | 'DNFA'
  | 'HIRI'
  | 'INVS'
  | 'MSIN'
  | 'PROF'
  | 'PUOR'
  | 'QUOT'
  | 'SBIN'
  | 'SPRR'
  | 'TISH'
  | 'USAR'
  | 'AROI'
  | 'BOLD'
  | 'CMCN'
  | 'SOAC'
  | 'TSUT'
  | 'VCHR'
type ISODateTime = string
type OBReferredDocumentInformation = {
  Code?: ExternalDocumentType1Code
  Issuer?: string
  Number?: string
  RelatedDate?: ISODateTime
  LineDetails?: string[]
}
type ExternalCreditorReferenceType1Code = 'DISP' | 'FXDR' | 'PUOR' | 'RPIN' | 'RADM' | 'SCOR'
type OBRemittanceInformationStructured = {
  ReferredDocumentInformation?: OBReferredDocumentInformation[]
  ReferredDocumentAmount?: OBActiveCurrencyAndAmountSimpleType
  CreditorReferenceInformation?: {
    Code?: ExternalCreditorReferenceType1Code
    Issuer?: string
    Reference?: string
  }
  Invoicer?: string
  Invoicee?: string
  TaxRemittance?: string
  AdditionalRemittanceInformation?: string[]
}
type OBRemittanceInformation2 = {
  Structured?: OBRemittanceInformationStructured[]
  Unstructured?: string[]
}
type OBRegulatoryAuthority2 = { Name?: string; CountryCode?: CountryCode }
type OBStructuredRegulatoryReporting3 = {
  Type?: string
  Date?: ISODateTime
  Country?: CountryCode
  Amount?: OBActiveOrHistoricCurrencyAndAmount
  Information?: string[]
}
type OBRegulatoryReporting1 = {
  DebitCreditReportingIndicator?: 'CRED' | 'DEBT' | 'BOTH'
  Authority?: OBRegulatoryAuthority2
  Details?: OBStructuredRegulatoryReporting3[]
}
type OBDomesticVRPInitiation = {
  DebtorAccount?: OBCashAccountDebtorWithName
  CreditorAccount?: OBCashAccountCreditor3
  CreditorPostalAddress?: OBPostalAddress7
  UltimateCreditor?: OBUltimateCreditor1
  UltimateDebtor?: OBUltimateDebtor1
  RemittanceInformation?: OBRemittanceInformation2
  RegulatoryReporting?: OBRegulatoryReporting1[]
}
type OBExternalPurpose1Code =
  | 'BKDF'
  | 'BKFE'
  | 'BKFM'
  | 'BKIP'
  | 'BKPP'
  | 'CBLK'
  | 'CDCB'
  | 'CDCD'
  | 'CDCS'
  | 'CDDP'
  | 'CDOC'
  | 'CDQC'
  | 'ETUP'
  | 'FCOL'
  | 'MTUP'
  | 'ACCT'
  | 'CASH'
  | 'COLL'
  | 'CSDB'
  | 'DEPT'
  | 'INTC'
  | 'INTP'
  | 'LIMA'
  | 'NETT'
  | 'BFWD'
  | 'CCIR'
  | 'CCPC'
  | 'CCPM'
  | 'CCSM'
  | 'CRDS'
  | 'CRPR'
  | 'CRSP'
  | 'CRTL'
  | 'EQPT'
  | 'EQUS'
  | 'EXPT'
  | 'EXTD'
  | 'FIXI'
  | 'FWBC'
  | 'FWCC'
  | 'FWSB'
  | 'FWSC'
  | 'MARG'
  | 'MBSB'
  | 'MBSC'
  | 'MGCC'
  | 'MGSC'
  | 'OCCC'
  | 'OPBC'
  | 'OPCC'
  | 'OPSB'
  | 'OPSC'
  | 'OPTN'
  | 'OTCD'
  | 'REPO'
  | 'RPBC'
  | 'RPCC'
  | 'RPSB'
  | 'RPSC'
  | 'RVPO'
  | 'SBSC'
  | 'SCIE'
  | 'SCIR'
  | 'SCRP'
  | 'SHBC'
  | 'SHCC'
  | 'SHSL'
  | 'SLEB'
  | 'SLOA'
  | 'SWBC'
  | 'SWCC'
  | 'SWPT'
  | 'SWSB'
  | 'SWSC'
  | 'TBAS'
  | 'TBBC'
  | 'TBCC'
  | 'TRCP'
  | 'AGRT'
  | 'AREN'
  | 'BEXP'
  | 'BOCE'
  | 'COMC'
  | 'CPYR'
  | 'GDDS'
  | 'GDSV'
  | 'GSCB'
  | 'LICF'
  | 'MP2B'
  | 'POPE'
  | 'ROYA'
  | 'SCVE'
  | 'SERV'
  | 'SUBS'
  | 'SUPP'
  | 'TRAD'
  | 'CHAR'
  | 'COMT'
  | 'MP2P'
  | 'ECPG'
  | 'ECPR'
  | 'ECPU'
  | 'EPAY'
  | 'CLPR'
  | 'COMP'
  | 'DBTC'
  | 'GOVI'
  | 'HLRP'
  | 'HLST'
  | 'INPC'
  | 'INPR'
  | 'INSC'
  | 'INSU'
  | 'INTE'
  | 'LBRI'
  | 'LIFI'
  | 'LOAN'
  | 'LOAR'
  | 'PENO'
  | 'PPTI'
  | 'RELG'
  | 'RINP'
  | 'TRFD'
  | 'FORW'
  | 'FXNT'
  | 'ADMG'
  | 'ADVA'
  | 'BCDM'
  | 'BCFG'
  | 'BLDM'
  | 'BNET'
  | 'CBFF'
  | 'CBFR'
  | 'CCRD'
  | 'CDBL'
  | 'CFEE'
  | 'CGDD'
  | 'CORT'
  | 'COST'
  | 'CPKC'
  | 'DCRD'
  | 'DSMT'
  | 'DVPM'
  | 'EDUC'
  | 'FACT'
  | 'FAND'
  | 'FCPM'
  | 'FEES'
  | 'GIFT'
  | 'GOVT'
  | 'ICCP'
  | 'IDCP'
  | 'IHRP'
  | 'INSM'
  | 'IVPT'
  | 'MCDM'
  | 'MCFG'
  | 'MSVC'
  | 'NOWS'
  | 'OCDM'
  | 'OCFG'
  | 'OFEE'
  | 'OTHR'
  | 'PADD'
  | 'PTSP'
  | 'RCKE'
  | 'RCPT'
  | 'REBT'
  | 'REFU'
  | 'RENT'
  | 'REOD'
  | 'RIMB'
  | 'RPNT'
  | 'RRBN'
  | 'RRCT'
  | 'RRTP'
  | 'RVPM'
  | 'SLPI'
  | 'SPLT'
  | 'STDY'
  | 'TBAN'
  | 'TBIL'
  | 'TCSC'
  | 'TELI'
  | 'TMPG'
  | 'TPRI'
  | 'TPRP'
  | 'TRNC'
  | 'TRVC'
  | 'WEBI'
  | 'IPAY'
  | 'IPCA'
  | 'IPDO'
  | 'IPEA'
  | 'IPEC'
  | 'IPEW'
  | 'IPPS'
  | 'IPRT'
  | 'IPU2'
  | 'IPUW'
  | 'ANNI'
  | 'CAFI'
  | 'CFDI'
  | 'CMDT'
  | 'DERI'
  | 'DIVD'
  | 'FREX'
  | 'HEDG'
  | 'INVS'
  | 'PRME'
  | 'SAVG'
  | 'SECU'
  | 'SEPI'
  | 'TREA'
  | 'UNIT'
  | 'FNET'
  | 'FUTR'
  | 'ANTS'
  | 'CVCF'
  | 'DMEQ'
  | 'DNTS'
  | 'HLTC'
  | 'HLTI'
  | 'HSPC'
  | 'ICRF'
  | 'LTCF'
  | 'MAFC'
  | 'MARF'
  | 'MDCS'
  | 'VIEW'
  | 'CDEP'
  | 'SWFP'
  | 'SWPP'
  | 'SWRS'
  | 'SWUF'
  | 'ADCS'
  | 'AEMP'
  | 'ALLW'
  | 'ALMY'
  | 'BBSC'
  | 'BECH'
  | 'BENE'
  | 'BONU'
  | 'CCHD'
  | 'COMM'
  | 'CSLP'
  | 'GFRP'
  | 'GVEA'
  | 'GVEB'
  | 'GVEC'
  | 'GVED'
  | 'GWLT'
  | 'HREC'
  | 'PAYR'
  | 'PEFC'
  | 'PENS'
  | 'PRCP'
  | 'RHBS'
  | 'SALA'
  | 'SPSP'
  | 'SSBE'
  | 'LBIN'
  | 'LCOL'
  | 'LFEE'
  | 'LMEQ'
  | 'LMFI'
  | 'LMRK'
  | 'LREB'
  | 'LREV'
  | 'LSFL'
  | 'ESTX'
  | 'FWLV'
  | 'GSTX'
  | 'HSTX'
  | 'INTX'
  | 'NITX'
  | 'PTXP'
  | 'RDTX'
  | 'TAXS'
  | 'VATX'
  | 'WHLD'
  | 'TAXR'
  | 'B112'
  | 'BR12'
  | 'TLRF'
  | 'TLRR'
  | 'AIRB'
  | 'BUSB'
  | 'FERB'
  | 'RLWY'
  | 'TRPT'
  | 'CBTV'
  | 'ELEC'
  | 'ENRG'
  | 'GASB'
  | 'NWCH'
  | 'NWCM'
  | 'OTLC'
  | 'PHON'
  | 'UBIL'
  | 'WTER'
  | 'BOND'
  | 'CABD'
  | 'CAEQ'
  | 'CBCR'
  | 'DBCR'
  | 'DICL'
  | 'EQTS'
  | 'FLCR'
  | 'EFTC'
  | 'EFTD'
  | 'MOMA'
  | 'RAPI'
  | 'GAMB'
  | 'LOTT'
  | 'AMEX'
  | 'SASW'
  | 'AUCO'
  | 'PCOM'
  | 'PDEP'
  | 'PLDS'
  | 'PLRF'
  | 'GAFA'
  | 'GAHO'
  | 'CPEN'
  | 'DEPD'
  | 'RETL'
  | 'DEBT'
  | 'CRYP'
type ExternalCategoryPurpose1Code =
  | 'BONU'
  | 'CASH'
  | 'CBLK'
  | 'CCRD'
  | 'CGWV'
  | 'CIPC'
  | 'CONC'
  | 'CORT'
  | 'DCRD'
  | 'DIVI'
  | 'DVPM'
  | 'EPAY'
  | 'FCDT'
  | 'FCIN'
  | 'FCOL'
  | 'GOVT'
  | 'GP2P'
  | 'HEDG'
  | 'ICCP'
  | 'IDCP'
  | 'INTC'
  | 'INTE'
  | 'LBOX'
  | 'LOAN'
  | 'MP2B'
  | 'MP2P'
  | 'OTHR'
  | 'PENS'
  | 'RPRE'
  | 'RRCT'
  | 'RVPM'
  | 'SALA'
  | 'SECU'
  | 'SSBE'
  | 'SUPP'
  | 'SWEP'
  | 'TAXS'
  | 'TOPG'
  | 'TRAD'
  | 'TREA'
  | 'VATX'
  | 'VOST'
  | 'WHLD'
  | 'ZABA'
type OBInternalExtendedAccountType1Code =
  | 'Business'
  | 'BusinessSavingsAccount'
  | 'Charity'
  | 'Collection'
  | 'Corporate'
  | 'Ewallet'
  | 'Government'
  | 'Investment'
  | 'ISA'
  | 'JointPersonal'
  | 'Pension'
  | 'Personal'
  | 'PersonalSavingsAccount'
  | 'Premier'
  | 'Wealth'
type OBRisk1 = {
  PaymentContextCode?:
    | 'BillingGoodsAndServicesInAdvance'
    | 'BillingGoodsAndServicesInArrears'
    | 'EcommerceMerchantInitiatedPayment'
    | 'FaceToFacePointOfSale'
    | 'TransferToSelf'
    | 'TransferToThirdParty'
    | 'BillPayment'
    | 'EcommerceGoods'
    | 'EcommerceServices'
    | 'PartyToParty'
    | 'PispPayee'
    | 'Other'
  MerchantCategoryCode?: string
  MerchantCustomerIdentification?: string
  ContractPresentIndicator?: boolean
  BeneficiaryPrepopulatedIndicator?: boolean
  PaymentPurposeCode?: OBExternalPurpose1Code
  CategoryPurposeCode?: ExternalCategoryPurpose1Code
  BeneficiaryAccountType?: OBInternalExtendedAccountType1Code
  DeliveryAddress?: OBPostalAddress7
}
type OBDomesticVRPConsentRequest = {
  Data: {
    ReadRefundAccount?: 'Yes' | 'No'
    ControlParameters: OBDomesticVRPControlParameters
    Initiation: OBDomesticVRPInitiation
  }
  Risk: OBRisk1
}
type OBInternalConsentStatus1Code = 'AWAU' | 'RJCT' | 'AUTH' | 'CANC' | 'EXPD'
type OBStatusReason = { StatusReasonCode?: string; StatusReasonDescription?: string; Path?: string }
type Links = { Self: string; First?: string; Prev?: string; Next?: string; Last?: string }
type Meta = { [key: string]: unknown }
type OBDomesticVRPConsentResponse = {
  Data: {
    ReadRefundAccount?: 'Yes' | 'No'
    ConsentId: string
    CreationDateTime: string
    Status: OBInternalConsentStatus1Code
    StatusReason?: OBStatusReason[]
    StatusUpdateDateTime: string
    ControlParameters: OBDomesticVRPControlParameters
    Initiation: OBDomesticVRPInitiation
    DebtorAccount?: OBCashAccountDebtorWithName
  }
  Risk: OBRisk1
  Links?: Links
  Meta?: Meta
}
type OBExternalStatusReason1Code = string
type OBError1 = {
  ErrorCode: OBExternalStatusReason1Code
  Message?: string
  Path?: string
  Url?: string
}
type OBErrorResponse1 = { Id?: string; Code?: string; Message?: string; Errors: OBError1[] }
type OBVRPFundsConfirmationRequest = {
  Data: {
    ConsentId: string
    Reference?: string
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount
  }
}
type OBPAFundsAvailableResult1 = {
  FundsAvailableDateTime: string
  FundsAvailable: 'Available' | 'NotAvailable'
}
type OBVRPFundsConfirmationResponse = {
  Data: {
    FundsConfirmationId: string
    ConsentId: string
    CreationDateTime: string
    Reference?: string
    FundsAvailableResult: OBPAFundsAvailableResult1
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount
  }
}
type OBInternalLocalInstrument1Code = string
type OBDomesticVRPInstruction = {
  InstructionIdentification: string
  EndToEndIdentification: string
  RemittanceInformation?: OBRemittanceInformation2
  LocalInstrument?: OBInternalLocalInstrument1Code
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmount
  CreditorPostalAddress?: OBPostalAddress7
  CreditorAccount: OBCashAccountCreditor3
  UltimateCreditor?: OBUltimateCreditor1
  SupplementaryData?: { [key: string]: unknown }
}
type OBDomesticVRPRequest = {
  Data: {
    ConsentId: string
    PSUAuthenticationMethod: OBVRPAuthenticationMethods
    PSUInteractionType?: OBVRPInteractionTypes
    VRPType: OBVRPConsentType
    Initiation: OBDomesticVRPInitiation
    Instruction: OBDomesticVRPInstruction
  }
  Risk: OBRisk1
}
type ExternalPaymentTransactionStatus5Code =
  | 'RCVD'
  | 'PDNG'
  | 'ACTC'
  | 'ACCP'
  | 'ACFC'
  | 'ACSP'
  | 'ACWC'
  | 'ACSC'
  | 'BLCK'
  | 'ACCC'
  | 'ACWP'
  | 'RJCT'
type Identification_0 = string
type SecondaryIdentification = string
type OBDomesticRefundAccount1 = {
  Account: {
    SchemeName: OBInternalAccountIdentification4Code
    Identification: Identification_0
    Name: string
    SecondaryIdentification?: SecondaryIdentification
  }
}
type OBInternalChargeBearerType1Code =
  | 'BorneByCreditor'
  | 'BorneByDebtor'
  | 'FollowingServiceLevel'
  | 'Shared'
type OBInternalPaymentChargeType1Code =
  | 'UK.OBIE.CHAPSOut'
  | 'UK.OBIE.BalanceTransferOut'
  | 'UK.OBIE.MoneyTransferOut'
type OBDomesticVRPResponse = {
  Data: {
    DomesticVRPId: string
    ConsentId: string
    CreationDateTime: string
    Status: ExternalPaymentTransactionStatus5Code
    StatusReason?: OBStatusReason[]
    StatusUpdateDateTime: string
    ExpectedExecutionDateTime?: string
    ExpectedSettlementDateTime?: string
    Refund?: OBDomesticRefundAccount1
    Charges?: {
      ChargeBearer: OBInternalChargeBearerType1Code
      Type: OBInternalPaymentChargeType1Code
      Amount: OBActiveOrHistoricCurrencyAndAmount
    }[]
    Initiation: OBDomesticVRPInitiation
    Instruction: OBDomesticVRPInstruction
    DebtorAccount?: OBCashAccountDebtorWithName
  }
  Risk: OBRisk1
  Links?: Links
  Meta?: Meta
}
type ExternalPaymentTransactionStatus1Code =
  | 'CANC'
  | 'RCVD'
  | 'ACTC'
  | 'PATC'
  | 'PDNG'
  | 'RJCT'
  | 'INFA'
  | 'INCO'
  | 'ACCP'
  | 'ACFC'
  | 'ACSP'
  | 'ACWC'
  | 'ACSC'
  | 'BLCK'
  | 'ACCC'
  | 'ACWP'
type OBDomesticVRPDetails = {
  Data: {
    PaymentStatus?: {
      PaymentTransactionId: string
      Status: ExternalPaymentTransactionStatus1Code
      StatusUpdateDateTime: string
      StatusDetail?: {
        LocalInstrument?: OBInternalLocalInstrument1Code
        Status: ExternalPaymentTransactionStatus1Code
        StatusReason?: string
        StatusReasonDescription?: string
      }
    }[]
  }
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/domestic-vrp-consents': {
      $post:
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBDomesticVRPConsentResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 406
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/domestic-vrp-consents/:ConsentId': {
      $get:
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBDomesticVRPConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 406
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $delete:
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 406
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
      $put:
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBDomesticVRPConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 406
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPConsentRequest }
            output: {}
            outputFormat: string
            status: 500
          }
      $patch:
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: OBDomesticVRPConsentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: {}
            outputFormat: string
            status: 406
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-idempotency-key': string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & {
              json: {
                op: 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'
                path: string
                from?: string
                value?: any
              }[]
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/domestic-vrp-consents/:ConsentId/funds-confirmation': {
      $post:
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: OBVRPFundsConfirmationResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: {}
            outputFormat: string
            status: 406
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { ConsentId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            } & { json: OBVRPFundsConfirmationRequest }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/domestic-vrps': {
      $post:
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: OBDomesticVRPResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: {}
            outputFormat: string
            status: 406
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-jws-signature': string
                'x-customer-user-agent'?: string
                'x-idempotency-key': string
                'payload-version'?: string
                'x-client-id'?: string
              }
            } & { json: OBDomesticVRPRequest }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/domestic-vrps/:DomesticVRPId': {
      $get:
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBDomesticVRPResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 406
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/domestic-vrps/:DomesticVRPId/payment-details': {
      $get:
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBDomesticVRPDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 405
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 406
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
              }
            }
            output: OBErrorResponse1
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { DomesticVRPId: string } } & {
              header: {
                'x-fapi-auth-date'?: string
                'x-fapi-customer-ip-address'?: string
                'x-fapi-interaction-id'?: string
                Authorization: string
                'x-customer-user-agent'?: string
                'x-client-id'?: string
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
