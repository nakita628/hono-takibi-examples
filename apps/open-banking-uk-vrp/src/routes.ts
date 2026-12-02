import { createRoute, z } from '@hono/zod-openapi'

const OBInternalConsentStatus1CodeSchema = z
  .enum(['AWAU', 'RJCT', 'AUTH', 'CANC', 'EXPD'])
  .openapi({
    description:
      'Specifies the status of consent resource in code form. Only AWAU and RJCT can be returned on initial submission. For a full list of values see `OBInternalConsentStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .openapi('OBInternalConsentStatus1Code')

const OBStatusReasonSchema = z
  .object({
    StatusReasonCode: z
      .string()
      .min(1)
      .max(4)
      .exactOptional()
      .openapi({
        description:
          'Specifies the status reason in a code form. \nFor a full list of values refer to `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        example: 'ERIN',
      }),
    StatusReasonDescription: z
      .string()
      .min(1)
      .max(500)
      .exactOptional()
      .openapi({ description: 'Description supporting the StatusReasonCode.' }),
    Path: z
      .string()
      .min(1)
      .max(500)
      .exactOptional()
      .openapi({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
  })
  .openapi({ required: [] })
  .openapi('OBStatusReason')

const OBActiveCurrencyAndAmountSimpleTypeSchema = z
  .string()
  .regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
  .openapi({
    description:
      'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  })
  .openapi('OBActiveCurrencyAndAmountSimpleType')

const ActiveOrHistoricCurrencyCodeSchema = z
  .string()
  .regex(/^[A-Z]{3,3}$/)
  .length(3)
  .openapi({
    description:
      'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  })
  .openapi('ActiveOrHistoricCurrencyCode')

const OBActiveOrHistoricCurrencyAndAmountSchema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  })
  .openapi({ required: ['Amount', 'Currency'] })
  .openapi('OBActiveOrHistoricCurrencyAndAmount')

const OBVRPConsentTypeSchema = z
  .string()
  .openapi({ 'x-namespaced-enum': ['UK.OBIE.VRPType.Sweeping', 'UK.OBIE.VRPType.Other'] })
  .openapi('OBVRPConsentType')

const OBVRPAuthenticationMethodsSchema = z
  .string()
  .openapi({ 'x-namespaced-enum': ['UK.OBIE.SCA', 'UK.OBIE.SCANotRequired'] })
  .openapi('OBVRPAuthenticationMethods')

const OBVRPInteractionTypesSchema = z
  .enum(['InSession', 'OffSession'])
  .openapi({
    description:
      'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made. ',
  })
  .openapi('OBVRPInteractionTypes')

const OBDomesticVRPControlParametersSchema = z
  .object({
    ValidFromDateTime: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({ description: '^ Start date time for which the consent remains valid.' }),
    ValidToDateTime: z.iso
      .datetime({ offset: true })
      .exactOptional()
      .openapi({ description: '^ End date time for which the consent remains valid.' }),
    MaximumIndividualAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    PeriodicLimits: z
      .array(
        z
          .object({
            PeriodType: z
              .enum(['Day', 'Week', 'Fortnight', 'Month', 'Half-year', 'Year'])
              .openapi({ description: '^ Period type for this period limit' }),
            PeriodAlignment: z
              .enum(['Consent', 'Calendar'])
              .openapi({
                description:
                  'Specifies whether the period starts on the date of consent creation or lines up with a calendar. As the ISO calendar does not support or provide any guidance on when a fortnight should start, when specifying a `PeriodType` of `Fortnight` the `PeriodAlignment` must be `Consent`.',
              }),
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCodeSchema,
          })
          .openapi({ required: ['PeriodType', 'PeriodAlignment', 'Amount', 'Currency'] }),
      )
      .min(1),
    VRPType: z
      .array(OBVRPConsentTypeSchema)
      .min(1)
      .openapi({
        description:
          '^ The types of payments that can be made under this VRP consent. This can be used to indicate whether this includes sweeping payments or other ecommerce payments.',
      }),
    PSUAuthenticationMethods: z
      .array(OBVRPAuthenticationMethodsSchema)
      .min(1)
      .openapi({ description: '^ Indicates that the PSU authentication methods supported.' }),
    PSUInteractionTypes: z
      .array(OBVRPInteractionTypesSchema)
      .exactOptional()
      .openapi({
        description:
          'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (the customer is not present) when the individual VRP payment is made.',
      }),
    SupplementaryData: z
      .looseObject({})
      .exactOptional()
      .openapi({
        description:
          '^ Additional information that cannot be captured in the structured fields and/or any other specific block',
      }),
  })
  .openapi({
    required: ['VRPType', 'PSUAuthenticationMethods', 'MaximumIndividualAmount', 'PeriodicLimits'],
  })
  .openapi('OBDomesticVRPControlParameters')

const OBInternalAccountIdentification4CodeSchema = z
  .string()
  .openapi({
    description:
      'Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    'x-namespaced-enum': [
      'UK.OBIE.BBAN',
      'UK.OBIE.IBAN',
      'UK.OBIE.PAN',
      'UK.OBIE.Paym',
      'UK.OBIE.SortCodeAccountNumber',
      'UK.OBIE.Wallet',
    ],
  })
  .openapi('OBInternalAccountIdentification4Code')

const ExternalProxyAccountType1CodeSchema = z
  .enum([
    'TELE',
    'EMAL',
    'DNAM',
    'CINC',
    'COTX',
    'COID',
    'CUST',
    'DRLC',
    'EIDN',
    'EWAL',
    'PVTX',
    'LEIC',
    'MBNO',
    'NIDN',
    'CCPT',
    'SHID',
    'SOSE',
    'TOKN',
    'UBIL',
    'VIPN',
    'BIID',
  ])
  .openapi({
    description:
      'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .openapi('ExternalProxyAccountType1Code')

const OBProxy1Schema = z
  .object({
    Identification: z
      .string()
      .min(1)
      .max(2048)
      .openapi({
        description:
          'Identification used to indicate the account identification under another specified name.',
      }),
    Code: ExternalProxyAccountType1CodeSchema,
    Type: z
      .string()
      .min(1)
      .max(35)
      .exactOptional()
      .openapi({ description: 'Type of the proxy identification.' }),
  })
  .openapi({
    description: 'Specifies an alternate assumed name for the identification of the account.',
    required: ['Identification', 'Code'],
  })
  .openapi('OBProxy1')

const OBCashAccountDebtorWithNameSchema = z
  .object({
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: z
      .string()
      .min(1)
      .max(256)
      .openapi({
        description:
          '^ Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      }),
    Name: z
      .string()
      .min(1)
      .max(350)
      .exactOptional()
      .openapi({
        description:
          '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
      }),
    SecondaryIdentification: z
      .string()
      .min(1)
      .max(34)
      .exactOptional()
      .openapi({
        description:
          '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
      }),
    Proxy: OBProxy1Schema.exactOptional(),
  })
  .openapi({ required: ['SchemeName', 'Identification'] })
  .openapi('OBCashAccountDebtorWithName')

const OBCashAccountCreditor3Schema = z
  .object({
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: z
      .string()
      .min(1)
      .max(256)
      .openapi({
        description:
          'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      }),
    Name: z
      .string()
      .min(1)
      .max(70)
      .openapi({
        description:
          'Name of the account, as assigned by the account servicing institution.\nUsage: the account name is the name or names of the account owner(s) represented at an account level.\nThe account name is not the product name or the nickname of the account.',
      }),
    SecondaryIdentification: z
      .string()
      .min(1)
      .max(34)
      .exactOptional()
      .openapi({
        description:
          'This is secondary identification of the account, as assigned by the account servicing institution.\nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
      }),
    Proxy: OBProxy1Schema.exactOptional(),
  })
  .openapi({ required: ['SchemeName', 'Identification', 'Name'] })
  .openapi('OBCashAccountCreditor3')

const OBAddressType2CodeSchema = z
  .enum(['BIZZ', 'DLVY', 'MLTO', 'PBOX', 'ADDR', 'HOME', 'CORR', 'STAT'])
  .openapi({
    description:
      'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
  })
  .openapi('OBAddressType2Code')

const DepartmentSchema = z
  .string()
  .min(1)
  .max(70)
  .openapi({ description: 'Identification of a division of a large organisation or building.' })
  .openapi('Department')

const SubDepartmentSchema = z
  .string()
  .min(1)
  .max(70)
  .openapi({ description: 'Identification of a sub-division of a large organisation or building.' })
  .openapi('SubDepartment')

const StreetNameSchema = z
  .string()
  .min(1)
  .max(140)
  .openapi({ description: 'Name of a street or thoroughfare.' })
  .openapi('StreetName')

const BuildingNumberSchema = z
  .string()
  .min(1)
  .max(16)
  .openapi({ description: 'Number that identifies the position of a building on a street.' })
  .openapi('BuildingNumber')

const BuildingNameSchema = z
  .string()
  .min(1)
  .max(140)
  .openapi({ description: 'Name of a referenced building.' })
  .openapi('BuildingName')

const FloorSchema = z
  .string()
  .min(1)
  .max(70)
  .openapi({ description: 'Number that identifies the level within a building' })
  .openapi('Floor')

const UnitNumberSchema = z
  .string()
  .min(1)
  .max(16)
  .openapi({ description: 'Number that identifies the unit of a specific address .' })
  .openapi('UnitNumber')

const RoomSchema = z
  .string()
  .min(1)
  .max(70)
  .openapi({
    description: 'Information that locates and identifies a room to form part of an address',
  })
  .openapi('Room')

const PostBoxSchema = z
  .string()
  .min(1)
  .max(16)
  .openapi({
    description:
      'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
  })
  .openapi('PostBox')

const TownNameSchema = z
  .string()
  .min(1)
  .max(140)
  .openapi({
    description: 'Name of a built-up area, with defined boundaries, and a local government.',
  })
  .openapi('TownName')

const DistrictNameSchema = z
  .string()
  .min(1)
  .max(140)
  .openapi({
    description:
      'Number that of the regional area, known as a district, which forms part of an address',
  })
  .openapi('DistrictName')

const CareOfSchema = z
  .string()
  .min(1)
  .max(140)
  .openapi({
    description:
      "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
  })
  .openapi('CareOf')

const PostCodeSchema = z
  .string()
  .min(1)
  .max(16)
  .openapi({
    description:
      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  })
  .openapi('PostCode')

const CountrySubDivisionSchema = z
  .string()
  .min(1)
  .max(35)
  .openapi({ description: 'Identifies a subdivision of a country such as state, region, county.' })
  .openapi('CountrySubDivision')

const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2,2}$/)
  .openapi({ description: 'Nation with its own government.' })
  .openapi('CountryCode')

const OBPostalAddress7Schema = z
  .strictObject({
    AddressType: OBAddressType2CodeSchema.exactOptional(),
    Department: DepartmentSchema.exactOptional(),
    SubDepartment: SubDepartmentSchema.exactOptional(),
    StreetName: StreetNameSchema.exactOptional(),
    BuildingNumber: BuildingNumberSchema.exactOptional(),
    BuildingName: BuildingNameSchema.exactOptional(),
    Floor: FloorSchema.exactOptional(),
    UnitNumber: UnitNumberSchema.exactOptional(),
    Room: RoomSchema.exactOptional(),
    PostBox: PostBoxSchema.exactOptional(),
    TownLocationName: TownNameSchema.exactOptional(),
    DistrictName: DistrictNameSchema.exactOptional(),
    CareOf: CareOfSchema.exactOptional(),
    PostCode: PostCodeSchema.exactOptional(),
    TownName: TownNameSchema.exactOptional(),
    CountrySubDivision: CountrySubDivisionSchema.exactOptional(),
    Country: CountryCodeSchema.exactOptional(),
    AddressLine: z
      .array(
        z
          .string()
          .min(1)
          .max(70)
          .openapi({
            description:
              'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
          }),
      )
      .min(0)
      .max(7)
      .exactOptional(),
  })
  .openapi({
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
    required: [],
  })
  .openapi('OBPostalAddress7')

const LEISchema = z
  .string()
  .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
  .min(1)
  .max(20)
  .openapi({
    description:
      'Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".',
    example: 'IZ9Q00LZEVUKWCQY6X15',
  })
  .openapi('LEI')

const OBUltimateCreditor1Schema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .exactOptional()
      .openapi({
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      }),
    Identification: z
      .string()
      .min(1)
      .max(256)
      .exactOptional()
      .openapi({ description: 'Identification assigned by an institution.' }),
    LEI: LEISchema.exactOptional(),
    SchemeName: OBInternalAccountIdentification4CodeSchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .openapi({ description: 'Ultimate party to which an amount of money is due.', required: [] })
  .openapi('OBUltimateCreditor1')

const OBUltimateDebtor1Schema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .exactOptional()
      .openapi({
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      }),
    Identification: z
      .string()
      .min(1)
      .max(256)
      .exactOptional()
      .openapi({ description: 'Identification assigned by an institution.' }),
    LEI: LEISchema.exactOptional(),
    SchemeName: OBInternalAccountIdentification4CodeSchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .openapi({
    description: 'Ultimate party that owes an amount of money to the (ultimate) creditor.',
    required: [],
  })
  .openapi('OBUltimateDebtor1')

const ExternalDocumentType1CodeSchema = z
  .enum([
    'CINV',
    'CNFA',
    'CONT',
    'CREN',
    'DEBN',
    'DISP',
    'DNFA',
    'HIRI',
    'INVS',
    'MSIN',
    'PROF',
    'PUOR',
    'QUOT',
    'SBIN',
    'SPRR',
    'TISH',
    'USAR',
    'AROI',
    'BOLD',
    'CMCN',
    'SOAC',
    'TSUT',
    'VCHR',
  ])
  .openapi({
    description:
      'Specifies the document type as published in an external document type code list. For a full list of values refer to `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .openapi('ExternalDocumentType1Code')

const ISODateTimeSchema = z.iso
  .datetime({ offset: true })
  .openapi({
    description:
      'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .openapi('ISODateTime')

const OBReferredDocumentInformationSchema = z
  .object({
    Code: ExternalDocumentType1CodeSchema.exactOptional(),
    Issuer: z
      .string()
      .min(1)
      .max(35)
      .exactOptional()
      .openapi({ description: 'Identification of the issuer of the reference document type.' }),
    Number: z
      .string()
      .min(1)
      .max(35)
      .exactOptional()
      .openapi({
        description: 'Identification of the type specified for the referred document line.',
      }),
    RelatedDate: ISODateTimeSchema.exactOptional().openapi({
      description: 'Date associated with the referred document line.',
    }),
    LineDetails: z
      .array(z.string().min(1).max(2048))
      .exactOptional()
      .openapi({
        description: 'Set of elements used to provide the content of the referred document line.',
      }),
  })
  .openapi({ required: [] })
  .openapi('OBReferredDocumentInformation')

const ExternalCreditorReferenceType1CodeSchema = z
  .enum(['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR'])
  .openapi({
    description:
      'Specifies the amount type, as published in an external referred amount code set. For a full list of values refer to `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .openapi('ExternalCreditorReferenceType1Code')

const OBRemittanceInformationStructuredSchema = z
  .object({
    ReferredDocumentInformation: z
      .array(OBReferredDocumentInformationSchema)
      .exactOptional()
      .openapi({
        description: 'Provides the identification and the content of the referred document.',
      }),
    ReferredDocumentAmount: OBActiveCurrencyAndAmountSimpleTypeSchema.exactOptional(),
    CreditorReferenceInformation: z
      .object({
        Code: ExternalCreditorReferenceType1CodeSchema.exactOptional(),
        Issuer: z
          .string()
          .min(1)
          .max(35)
          .exactOptional()
          .openapi({ description: 'Entity that assigns the identification.' }),
        Reference: z
          .string()
          .min(1)
          .max(35)
          .exactOptional()
          .openapi({
            description:
              'Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.',
          }),
      })
      .exactOptional()
      .openapi({
        description:
          'Reference information provided by the creditor to allow the identification of the underlying documents.',
        required: [],
      }),
    Invoicer: z
      .string()
      .max(256)
      .exactOptional()
      .openapi({
        description:
          'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
      }),
    Invoicee: z
      .string()
      .max(256)
      .exactOptional()
      .openapi({
        description:
          'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
      }),
    TaxRemittance: z.string().min(1).max(140).exactOptional(),
    AdditionalRemittanceInformation: z.array(z.string().min(1).max(140)).max(3).exactOptional(),
  })
  .openapi({ required: [] })
  .openapi('OBRemittanceInformationStructured')

const OBRemittanceInformation2Schema = z
  .object({
    Structured: z.array(OBRemittanceInformationStructuredSchema).exactOptional(),
    Unstructured: z
      .array(z.string().min(1).max(140))
      .exactOptional()
      .openapi({
        description:
          "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
      }),
  })
  .openapi({
    description:
      "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system",
    required: [],
  })
  .openapi('OBRemittanceInformation2')

const OBRegulatoryAuthority2Schema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .exactOptional()
      .openapi({
        description: 'Name of the entity requiring the regulatory reporting information.',
      }),
    CountryCode: CountryCodeSchema.exactOptional().openapi({
      description: 'Country of the entity that requires the regulatory reporting information.',
    }),
  })
  .openapi({ description: 'Entity requiring the regulatory reporting information. ', required: [] })
  .openapi('OBRegulatoryAuthority2')

const OBStructuredRegulatoryReporting3Schema = z
  .object({
    Type: z
      .string()
      .min(1)
      .max(35)
      .exactOptional()
      .openapi({
        description:
          'Specifies the type of the information supplied in the regulatory reporting details',
      }),
    Date: ISODateTimeSchema.exactOptional().openapi({
      description: 'Date related to the specified type of regulatory reporting details.',
    }),
    Country: CountryCodeSchema.exactOptional().openapi({
      description: 'Country related to the specified type of regulatory reporting details.',
    }),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema.exactOptional().openapi({
      description: 'Amount of money to be reported for regulatory and statutory requirements.',
    }),
    Information: z
      .array(z.string().min(1).max(35))
      .exactOptional()
      .openapi({
        description:
          'Additional details that cater for specific domestic regulatory requirements. ',
      }),
  })
  .openapi({
    description: 'Set of elements used to provide details on the regulatory reporting information.',
    required: [],
  })
  .openapi('OBStructuredRegulatoryReporting3')

const OBRegulatoryReporting1Schema = z
  .object({
    DebitCreditReportingIndicator: z
      .enum(['CRED', 'DEBT', 'BOTH'])
      .exactOptional()
      .openapi({
        description:
          'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction. For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      }),
    Authority: OBRegulatoryAuthority2Schema.exactOptional(),
    Details: z
      .array(OBStructuredRegulatoryReporting3Schema)
      .exactOptional()
      .openapi({
        description:
          'Set of elements used to provide details on the regulatory reporting information.',
      }),
  })
  .openapi({
    description: 'Information needed due to regulatory and statutory requirements',
    required: [],
  })
  .openapi('OBRegulatoryReporting1')

const OBDomesticVRPInitiationSchema = z
  .object({
    DebtorAccount: OBCashAccountDebtorWithNameSchema.exactOptional(),
    CreditorAccount: OBCashAccountCreditor3Schema.exactOptional(),
    CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
    UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
    UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
    RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
    RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
  })
  .openapi({ required: [] })
  .openapi('OBDomesticVRPInitiation')

const OBExternalPurpose1CodeSchema = z
  .enum([
    'BKDF',
    'BKFE',
    'BKFM',
    'BKIP',
    'BKPP',
    'CBLK',
    'CDCB',
    'CDCD',
    'CDCS',
    'CDDP',
    'CDOC',
    'CDQC',
    'ETUP',
    'FCOL',
    'MTUP',
    'ACCT',
    'CASH',
    'COLL',
    'CSDB',
    'DEPT',
    'INTC',
    'INTP',
    'LIMA',
    'NETT',
    'BFWD',
    'CCIR',
    'CCPC',
    'CCPM',
    'CCSM',
    'CRDS',
    'CRPR',
    'CRSP',
    'CRTL',
    'EQPT',
    'EQUS',
    'EXPT',
    'EXTD',
    'FIXI',
    'FWBC',
    'FWCC',
    'FWSB',
    'FWSC',
    'MARG',
    'MBSB',
    'MBSC',
    'MGCC',
    'MGSC',
    'OCCC',
    'OPBC',
    'OPCC',
    'OPSB',
    'OPSC',
    'OPTN',
    'OTCD',
    'REPO',
    'RPBC',
    'RPCC',
    'RPSB',
    'RPSC',
    'RVPO',
    'SBSC',
    'SCIE',
    'SCIR',
    'SCRP',
    'SHBC',
    'SHCC',
    'SHSL',
    'SLEB',
    'SLOA',
    'SWBC',
    'SWCC',
    'SWPT',
    'SWSB',
    'SWSC',
    'TBAS',
    'TBBC',
    'TBCC',
    'TRCP',
    'AGRT',
    'AREN',
    'BEXP',
    'BOCE',
    'COMC',
    'CPYR',
    'GDDS',
    'GDSV',
    'GSCB',
    'LICF',
    'MP2B',
    'POPE',
    'ROYA',
    'SCVE',
    'SERV',
    'SUBS',
    'SUPP',
    'TRAD',
    'CHAR',
    'COMT',
    'MP2P',
    'ECPG',
    'ECPR',
    'ECPU',
    'EPAY',
    'CLPR',
    'COMP',
    'DBTC',
    'GOVI',
    'HLRP',
    'HLST',
    'INPC',
    'INPR',
    'INSC',
    'INSU',
    'INTE',
    'LBRI',
    'LIFI',
    'LOAN',
    'LOAR',
    'PENO',
    'PPTI',
    'RELG',
    'RINP',
    'TRFD',
    'FORW',
    'FXNT',
    'ADMG',
    'ADVA',
    'BCDM',
    'BCFG',
    'BLDM',
    'BNET',
    'CBFF',
    'CBFR',
    'CCRD',
    'CDBL',
    'CFEE',
    'CGDD',
    'CORT',
    'COST',
    'CPKC',
    'DCRD',
    'DSMT',
    'DVPM',
    'EDUC',
    'FACT',
    'FAND',
    'FCPM',
    'FEES',
    'GIFT',
    'GOVT',
    'ICCP',
    'IDCP',
    'IHRP',
    'INSM',
    'IVPT',
    'MCDM',
    'MCFG',
    'MSVC',
    'NOWS',
    'OCDM',
    'OCFG',
    'OFEE',
    'OTHR',
    'PADD',
    'PTSP',
    'RCKE',
    'RCPT',
    'REBT',
    'REFU',
    'RENT',
    'REOD',
    'RIMB',
    'RPNT',
    'RRBN',
    'RRCT',
    'RRTP',
    'RVPM',
    'SLPI',
    'SPLT',
    'STDY',
    'TBAN',
    'TBIL',
    'TCSC',
    'TELI',
    'TMPG',
    'TPRI',
    'TPRP',
    'TRNC',
    'TRVC',
    'WEBI',
    'IPAY',
    'IPCA',
    'IPDO',
    'IPEA',
    'IPEC',
    'IPEW',
    'IPPS',
    'IPRT',
    'IPU2',
    'IPUW',
    'ANNI',
    'CAFI',
    'CFDI',
    'CMDT',
    'DERI',
    'DIVD',
    'FREX',
    'HEDG',
    'INVS',
    'PRME',
    'SAVG',
    'SECU',
    'SEPI',
    'TREA',
    'UNIT',
    'FNET',
    'FUTR',
    'ANTS',
    'CVCF',
    'DMEQ',
    'DNTS',
    'HLTC',
    'HLTI',
    'HSPC',
    'ICRF',
    'LTCF',
    'MAFC',
    'MARF',
    'MDCS',
    'VIEW',
    'CDEP',
    'SWFP',
    'SWPP',
    'SWRS',
    'SWUF',
    'ADCS',
    'AEMP',
    'ALLW',
    'ALMY',
    'BBSC',
    'BECH',
    'BENE',
    'BONU',
    'CCHD',
    'COMM',
    'CSLP',
    'GFRP',
    'GVEA',
    'GVEB',
    'GVEC',
    'GVED',
    'GWLT',
    'HREC',
    'PAYR',
    'PEFC',
    'PENS',
    'PRCP',
    'RHBS',
    'SALA',
    'SPSP',
    'SSBE',
    'LBIN',
    'LCOL',
    'LFEE',
    'LMEQ',
    'LMFI',
    'LMRK',
    'LREB',
    'LREV',
    'LSFL',
    'ESTX',
    'FWLV',
    'GSTX',
    'HSTX',
    'INTX',
    'NITX',
    'PTXP',
    'RDTX',
    'TAXS',
    'VATX',
    'WHLD',
    'TAXR',
    'B112',
    'BR12',
    'TLRF',
    'TLRR',
    'AIRB',
    'BUSB',
    'FERB',
    'RLWY',
    'TRPT',
    'CBTV',
    'ELEC',
    'ENRG',
    'GASB',
    'NWCH',
    'NWCM',
    'OTLC',
    'PHON',
    'UBIL',
    'WTER',
    'BOND',
    'CABD',
    'CAEQ',
    'CBCR',
    'DBCR',
    'DICL',
    'EQTS',
    'FLCR',
    'EFTC',
    'EFTD',
    'MOMA',
    'RAPI',
    'GAMB',
    'LOTT',
    'AMEX',
    'SASW',
    'AUCO',
    'PCOM',
    'PDEP',
    'PLDS',
    'PLRF',
    'GAFA',
    'GAHO',
    'CPEN',
    'DEPD',
    'RETL',
    'DEBT',
    'CRYP',
  ])
  .openapi({
    description:
      'For a full set of values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .openapi('OBExternalPurpose1Code')

const ExternalCategoryPurpose1CodeSchema = z
  .enum([
    'BONU',
    'CASH',
    'CBLK',
    'CCRD',
    'CGWV',
    'CIPC',
    'CONC',
    'CORT',
    'DCRD',
    'DIVI',
    'DVPM',
    'EPAY',
    'FCDT',
    'FCIN',
    'FCOL',
    'GOVT',
    'GP2P',
    'HEDG',
    'ICCP',
    'IDCP',
    'INTC',
    'INTE',
    'LBOX',
    'LOAN',
    'MP2B',
    'MP2P',
    'OTHR',
    'PENS',
    'RPRE',
    'RRCT',
    'RVPM',
    'SALA',
    'SECU',
    'SSBE',
    'SUPP',
    'SWEP',
    'TAXS',
    'TOPG',
    'TRAD',
    'TREA',
    'VATX',
    'VOST',
    'WHLD',
    'ZABA',
  ])
  .openapi({
    description:
      'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. For a full list of values refer to `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .openapi('ExternalCategoryPurpose1Code')

const OBInternalExtendedAccountType1CodeSchema = z
  .enum([
    'Business',
    'BusinessSavingsAccount',
    'Charity',
    'Collection',
    'Corporate',
    'Ewallet',
    'Government',
    'Investment',
    'ISA',
    'JointPersonal',
    'Pension',
    'Personal',
    'PersonalSavingsAccount',
    'Premier',
    'Wealth',
  ])
  .openapi({
    description:
      'Specifies the extended type of account if known. For a full set of values refer to `OBInternalExtendedAccountType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .openapi('OBInternalExtendedAccountType1Code')

const OBRisk1Schema = z
  .strictObject({
    PaymentContextCode: z
      .enum([
        'BillingGoodsAndServicesInAdvance',
        'BillingGoodsAndServicesInArrears',
        'EcommerceMerchantInitiatedPayment',
        'FaceToFacePointOfSale',
        'TransferToSelf',
        'TransferToThirdParty',
        'BillPayment',
        'EcommerceGoods',
        'EcommerceServices',
        'PartyToParty',
        'PispPayee',
        'Other',
      ])
      .exactOptional()
      .openapi({
        description:
          'Specifies the payment context, for a full list of values refer to `OBInternalPaymentContext1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br>\nThe following values are deprecated and can only be used to make a payment on an existing v3 consent which used one of the deprecated values and has been migrated to v4. They <u>**must not**</u> be used in a new consent. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
      }),
    MerchantCategoryCode: z
      .string()
      .min(3)
      .max(4)
      .exactOptional()
      .openapi({
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      }),
    MerchantCustomerIdentification: z
      .string()
      .min(1)
      .max(70)
      .exactOptional()
      .openapi({ description: 'The unique customer identifier of the PSU with the merchant.' }),
    ContractPresentIndicator: z
      .boolean()
      .exactOptional()
      .openapi({ description: 'Indicates if Payee has a contractual relationship with the PISP.' }),
    BeneficiaryPrepopulatedIndicator: z
      .boolean()
      .exactOptional()
      .openapi({
        description: 'Indicates if PISP has immutably prepopulated payment details in for the PSU.',
      }),
    PaymentPurposeCode: OBExternalPurpose1CodeSchema.exactOptional(),
    CategoryPurposeCode: ExternalCategoryPurpose1CodeSchema.exactOptional(),
    BeneficiaryAccountType: OBInternalExtendedAccountType1CodeSchema.exactOptional(),
    DeliveryAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .openapi({
    description:
      'The Risk section is sent by the initiating party to the ASPSP.\nIt is used to specify additional details for risk scoring for Payments.',
    required: [],
  })
  .openapi('OBRisk1')

const LinksSchema = z
  .object({
    Self: z.url(),
    First: z.url().exactOptional(),
    Prev: z.url().exactOptional(),
    Next: z.url().exactOptional(),
    Last: z.url().exactOptional(),
  })
  .openapi({ required: ['Self'], description: 'Links relevant to the payload' })
  .openapi('Links')

const MetaSchema = z
  .looseObject({})
  .openapi({
    title: 'MetaData',
    description: 'Meta Data relevant to the payload. At present no fields are used for VRP.',
  })
  .openapi('Meta')

type OBDomesticVRPConsentResponseType = {
  Data: {
    ReadRefundAccount?: 'Yes' | 'No'
    ConsentId: string
    CreationDateTime: string
    Status: z.infer<typeof OBInternalConsentStatus1CodeSchema>
    StatusReason?: z.infer<typeof OBStatusReasonSchema>[]
    StatusUpdateDateTime: string
    ControlParameters: z.infer<typeof OBDomesticVRPControlParametersSchema>
    Initiation: z.infer<typeof OBDomesticVRPInitiationSchema>
    DebtorAccount?: z.infer<typeof OBCashAccountDebtorWithNameSchema>
  }
  Risk: z.infer<typeof OBRisk1Schema>
  Links?: z.infer<typeof LinksSchema>
  Meta?: z.infer<typeof MetaSchema>
}

type OBDomesticVRPConsentRequestType = {
  Data: {
    ReadRefundAccount?: 'Yes' | 'No'
    ControlParameters: z.infer<typeof OBDomesticVRPControlParametersSchema>
    Initiation: z.infer<typeof OBDomesticVRPInitiationSchema>
  }
  Risk: z.infer<typeof OBRisk1Schema>
}

const OBInternalLocalInstrument1CodeSchema = z
  .string()
  .openapi({
    description:
      'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.\nFor a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    'x-namespaced-enum': [
      'UK.OBIE.BACS',
      'UK.OBIE.BalanceTransfer',
      'UK.OBIE.CHAPS',
      'UK.OBIE.Euro1',
      'UK.OBIE.FPS',
      'UK.OBIE.Link',
      'UK.OBIE.MoneyTransfer',
      'UK.OBIE.Paym',
      'UK.OBIE.SEPACreditTransfer',
      'UK.OBIE.SEPAInstantCreditTransfer',
      'UK.OBIE.SWIFT',
      'UK.OBIE.Target2',
    ],
  })
  .openapi('OBInternalLocalInstrument1Code')

const OBDomesticVRPInstructionSchema = z
  .object({
    InstructionIdentification: z
      .string()
      .min(1)
      .max(35)
      .openapi({
        description:
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction.\nIt can be included in several messages related to the instruction.',
      }),
    EndToEndIdentification: z
      .string()
      .min(1)
      .max(35)
      .openapi({
        description:
          'Unique identification assigned by the initiating party to unambiguously identify the transaction.\nThis identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction.\nIt can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field',
      }),
    RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
    LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
    CreditorAccount: OBCashAccountCreditor3Schema,
    UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
    SupplementaryData: z
      .looseObject({})
      .exactOptional()
      .openapi({
        description:
          'Additional information that cannot be captured in the structured fields and/or any other specific block.\n',
      }),
  })
  .openapi({
    required: [
      'InstructionIdentification',
      'EndToEndIdentification',
      'InstructedAmount',
      'CreditorAccount',
    ],
  })
  .openapi('OBDomesticVRPInstruction')

type OBDomesticVRPRequestType = {
  Data: {
    ConsentId: string
    PSUAuthenticationMethod: z.infer<typeof OBVRPAuthenticationMethodsSchema>
    PSUInteractionType?: z.infer<typeof OBVRPInteractionTypesSchema>
    VRPType: z.infer<typeof OBVRPConsentTypeSchema>
    Initiation: z.infer<typeof OBDomesticVRPInitiationSchema>
    Instruction: z.infer<typeof OBDomesticVRPInstructionSchema>
  }
  Risk: z.infer<typeof OBRisk1Schema>
}

const ExternalPaymentTransactionStatus5CodeSchema = z
  .enum([
    'RCVD',
    'PDNG',
    'ACTC',
    'ACCP',
    'ACFC',
    'ACSP',
    'ACWC',
    'ACSC',
    'BLCK',
    'ACCC',
    'ACWP',
    'RJCT',
  ])
  .openapi({
    description:
      'Specifies the status of the payment information group. \n\nFor a full list of values refer to `ExternalPaymentTransactionStatus5Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets).\n',
  })
  .openapi('ExternalPaymentTransactionStatus5Code')

const Identification_0Schema = z
  .string()
  .min(1)
  .max(256)
  .openapi({
    description:
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  })
  .openapi('Identification_0')

const SecondaryIdentificationSchema = z
  .string()
  .min(1)
  .max(34)
  .openapi({
    description:
      'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  })
  .openapi('SecondaryIdentification')

const OBDomesticRefundAccount1Schema = z
  .strictObject({
    Account: z
      .strictObject({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification_0Schema,
        Name: z
          .string()
          .min(1)
          .max(350)
          .openapi({
            description:
              'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          }),
        SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
      })
      .openapi({
        required: ['SchemeName', 'Identification', 'Name'],
        description: 'Provides the details to identify an account.',
      }),
  })
  .openapi({
    description:
      'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
    required: ['Account'],
  })
  .openapi('OBDomesticRefundAccount1')

const OBInternalChargeBearerType1CodeSchema = z
  .enum(['BorneByCreditor', 'BorneByDebtor', 'FollowingServiceLevel', 'Shared'])
  .openapi({
    description:
      'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
  })
  .openapi('OBInternalChargeBearerType1Code')

const OBInternalPaymentChargeType1CodeSchema = z
  .enum(['UK.OBIE.CHAPSOut', 'UK.OBIE.BalanceTransferOut', 'UK.OBIE.MoneyTransferOut'])
  .openapi('OBInternalPaymentChargeType1Code')

type OBDomesticVRPResponseType = {
  Data: {
    DomesticVRPId: string
    ConsentId: string
    CreationDateTime: string
    Status: z.infer<typeof ExternalPaymentTransactionStatus5CodeSchema>
    StatusReason?: z.infer<typeof OBStatusReasonSchema>[]
    StatusUpdateDateTime: string
    ExpectedExecutionDateTime?: string
    ExpectedSettlementDateTime?: string
    Refund?: z.infer<typeof OBDomesticRefundAccount1Schema>
    Charges?: {
      ChargeBearer: z.infer<typeof OBInternalChargeBearerType1CodeSchema>
      Type: z.infer<typeof OBInternalPaymentChargeType1CodeSchema>
      Amount: z.infer<typeof OBActiveOrHistoricCurrencyAndAmountSchema>
    }[]
    Initiation: z.infer<typeof OBDomesticVRPInitiationSchema>
    Instruction: z.infer<typeof OBDomesticVRPInstructionSchema>
    DebtorAccount?: z.infer<typeof OBCashAccountDebtorWithNameSchema>
  }
  Risk: z.infer<typeof OBRisk1Schema>
  Links?: z.infer<typeof LinksSchema>
  Meta?: z.infer<typeof MetaSchema>
}

const OBInternalFinancialInstitutionIdentification4CodeSchema = z
  .string()
  .openapi({
    description:
      'Name of the identification scheme, in a coded form as published in an external list.',
    'x-namespaced-enum': ['UK.OBIE.BICFI'],
  })
  .openapi('OBInternalFinancialInstitutionIdentification4Code')

const Identification_1Schema = z
  .string()
  .min(1)
  .max(35)
  .openapi({ description: 'Unique and unambiguous identification of the servicing institution.' })
  .openapi('Identification_1')

const Name_1Schema = z
  .string()
  .min(1)
  .max(140)
  .openapi({
    description:
      'Name by which an agent is known and which is usually used to identify that agent.',
  })
  .openapi('Name_1')

const OBBranchAndFinancialInstitutionIdentification6_0Schema = z
  .object({
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
    Identification: Identification_1Schema.exactOptional(),
    Name: Name_1Schema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
    LEI: LEISchema.exactOptional(),
  })
  .openapi({
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account. This is the servicer of the beneficiary account.',
    required: [],
  })
  .openapi('OBBranchAndFinancialInstitutionIdentification6_0')

const OBExternalStatusReason1CodeSchema = z
  .string()
  .length(4)
  .openapi({
    description:
      'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    example: 'U001',
  })
  .openapi('OBExternalStatusReason1Code')

const OBError1Schema = z
  .strictObject({
    ErrorCode: OBExternalStatusReason1CodeSchema,
    Message: z
      .string()
      .min(1)
      .max(500)
      .exactOptional()
      .openapi({
        description:
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBL doesn't standardise this field",
      }),
    Path: z
      .string()
      .min(1)
      .max(500)
      .exactOptional()
      .openapi({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    Url: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      }),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .openapi({ required: ['ErrorCode'] })
  .openapi('OBError1')

const OBErrorResponse1Schema = z
  .strictObject({
    Id: z
      .string()
      .min(1)
      .max(40)
      .exactOptional()
      .openapi({
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      }),
    Code: z
      .string()
      .min(1)
      .max(40)
      .exactOptional()
      .openapi({
        description: 'Deprecated <br>High level textual error code, to help categorise the errors.',
        example: '400 BadRequest',
      }),
    Message: z
      .string()
      .min(1)
      .max(500)
      .exactOptional()
      .openapi({
        description: 'Deprecated <br>Brief Error message',
        example: 'There is something wrong with the request parameters provided',
      }),
    Errors: z.array(OBError1Schema).min(1),
  })
  .openapi({
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
    required: ['Errors'],
  })
  .openapi('OBErrorResponse1')

const OBDomesticVRPConsentResponseSchema: z.ZodType<OBDomesticVRPConsentResponseType> = z
  .object({
    Data: z
      .object({
        ReadRefundAccount: z
          .enum(['Yes', 'No'])
          .exactOptional()
          .openapi({
            description:
              'Indicates whether information about RefundAccount should be included in the payment response.\n',
          }),
        ConsentId: z
          .string()
          .min(1)
          .max(128)
          .openapi({
            description:
              'Unique identification as assigned by the ASPSP to uniquely identify the consent resource.\n',
          }),
        CreationDateTime: z.iso
          .datetime({ offset: true })
          .openapi({ description: 'Date and time at which the resource was created.\n' }),
        Status: OBInternalConsentStatus1CodeSchema,
        StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
        StatusUpdateDateTime: z.iso
          .datetime({ offset: true })
          .openapi({ description: 'Date and time at which the resource status was updated.\n' }),
        ControlParameters: OBDomesticVRPControlParametersSchema,
        Initiation: OBDomesticVRPInitiationSchema,
        DebtorAccount: OBCashAccountDebtorWithNameSchema.exactOptional().openapi({
          description:
            'The DebtorAccount details as specified by the PSU when account selection happens at the ASPSP. *Note:* The details must be provided in the consent response (OBDomesticVRPConsentResponse) by the ASPSP to enable the PISP to associate it with future VRP payments that are made using the VRP Consent.',
        }),
      })
      .openapi({
        required: [
          'ConsentId',
          'CreationDateTime',
          'Status',
          'StatusUpdateDateTime',
          'ControlParameters',
          'Initiation',
        ],
      }),
    Risk: OBRisk1Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .openapi({ required: ['Data', 'Risk'] })
  .openapi('OBDomesticVRPConsentResponse')

const OBDomesticVRPConsentRequestSchema: z.ZodType<OBDomesticVRPConsentRequestType> = z
  .object({
    Data: z
      .object({
        ReadRefundAccount: z
          .enum(['Yes', 'No'])
          .exactOptional()
          .openapi({
            description:
              'Indicates whether the `RefundAccount` object should be included in the response\n',
          }),
        ControlParameters: OBDomesticVRPControlParametersSchema,
        Initiation: OBDomesticVRPInitiationSchema,
      })
      .openapi({ required: ['ControlParameters', 'Initiation'] }),
    Risk: OBRisk1Schema,
  })
  .openapi({ required: ['Data', 'Risk'] })
  .openapi('OBDomesticVRPConsentRequest')

const OBBranchAndFinancialInstitutionIdentification6Schema = z
  .object({
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
    Identification: z
      .string()
      .min(1)
      .max(35)
      .exactOptional()
      .openapi({
        description:
          '^ Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
      }),
    Name: z
      .string()
      .min(1)
      .max(140)
      .exactOptional()
      .openapi({
        description:
          '^ Name by which an agent is known and which is usually used to identify that agent.',
      }),
    LEI: LEISchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .openapi({ required: [] })
  .openapi('OBBranchAndFinancialInstitutionIdentification6')

const OBDomesticVRPRequestSchema: z.ZodType<OBDomesticVRPRequestType> = z
  .object({
    Data: z
      .object({
        ConsentId: z
          .string()
          .min(1)
          .max(128)
          .openapi({
            description: 'Identifier for the Domestic VRP Consent that this payment is made under.',
          }),
        PSUAuthenticationMethod: OBVRPAuthenticationMethodsSchema.openapi({
          description: 'The authentication method that was used to authenticate the PSU.',
        }),
        PSUInteractionType: OBVRPInteractionTypesSchema.exactOptional().openapi({
          description:
            'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made.',
        }),
        VRPType: OBVRPConsentTypeSchema,
        Initiation: OBDomesticVRPInitiationSchema,
        Instruction: OBDomesticVRPInstructionSchema,
      })
      .openapi({
        required: ['ConsentId', 'PSUAuthenticationMethod', 'VRPType', 'Initiation', 'Instruction'],
      }),
    Risk: OBRisk1Schema,
  })
  .openapi({ required: ['Data', 'Risk'] })
  .openapi('OBDomesticVRPRequest')

const OBDomesticVRPResponseSchema: z.ZodType<OBDomesticVRPResponseType> = z
  .object({
    Data: z
      .object({
        DomesticVRPId: z
          .string()
          .min(1)
          .max(40)
          .openapi({
            description:
              'Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.\n',
          }),
        ConsentId: z
          .string()
          .min(1)
          .max(128)
          .openapi({
            description:
              'Identifier for the Domestic VRP Consent that this payment is made under.\n',
          }),
        CreationDateTime: z.iso
          .datetime({ offset: true })
          .openapi({ description: 'Date and time at which the resource was created.\n' }),
        Status: ExternalPaymentTransactionStatus5CodeSchema,
        StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
        StatusUpdateDateTime: z.iso
          .datetime({ offset: true })
          .openapi({ description: 'Date and time at which the resource status was updated.\n' }),
        ExpectedExecutionDateTime: z.iso
          .datetime({ offset: true })
          .exactOptional()
          .openapi({ description: 'Expected execution date and time for the payment resource.\n' }),
        ExpectedSettlementDateTime: z.iso
          .datetime({ offset: true })
          .exactOptional()
          .openapi({
            description: 'Expected settlement date and time for the payment resource.\n',
          }),
        Refund: OBDomesticRefundAccount1Schema.exactOptional(),
        Charges: z
          .array(
            z
              .object({
                ChargeBearer: OBInternalChargeBearerType1CodeSchema,
                Type: OBInternalPaymentChargeType1CodeSchema,
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
              })
              .openapi({
                required: ['Amount', 'ChargeBearer', 'Type'],
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              }),
          )
          .exactOptional(),
        Initiation: OBDomesticVRPInitiationSchema,
        Instruction: OBDomesticVRPInstructionSchema,
        DebtorAccount: OBCashAccountDebtorWithNameSchema.exactOptional(),
      })
      .openapi({
        required: [
          'DomesticVRPId',
          'ConsentId',
          'CreationDateTime',
          'Status',
          'StatusUpdateDateTime',
          'Initiation',
          'Instruction',
        ],
        description:
          '`Data.Refund` only included in the response if `Data.ReadRefundAccount` is set to `Yes` in the consent.\n',
      }),
    Risk: OBRisk1Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .openapi({ required: ['Data', 'Risk'] })
  .openapi('OBDomesticVRPResponse')

const ExternalPaymentTransactionStatus1CodeSchema = z
  .enum([
    'CANC',
    'RCVD',
    'ACTC',
    'PATC',
    'PDNG',
    'RJCT',
    'INFA',
    'INCO',
    'ACCP',
    'ACFC',
    'ACSP',
    'ACWC',
    'ACSC',
    'BLCK',
    'ACCC',
    'ACWP',
  ])
  .openapi({
    description:
      'The current status of the payment resource.\n\nFor a full list of values see `ExternalPaymentTransactionStatus1Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  })
  .openapi('ExternalPaymentTransactionStatus1Code')

const OBDomesticVRPDetailsSchema = z
  .object({
    Data: z
      .object({
        PaymentStatus: z
          .array(
            z
              .object({
                PaymentTransactionId: z
                  .string()
                  .min(1)
                  .max(210)
                  .openapi({
                    description:
                      'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
                  }),
                Status: ExternalPaymentTransactionStatus1CodeSchema,
                StatusUpdateDateTime: z.iso
                  .datetime({ offset: true })
                  .openapi({
                    description:
                      'Date and time at which the status was assigned to the transfer.\n',
                  }),
                StatusDetail: z
                  .object({
                    LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
                    Status: ExternalPaymentTransactionStatus1CodeSchema,
                    StatusReason: z
                      .string()
                      .exactOptional()
                      .openapi({
                        description: 'Reason Code provided for the status of a transfer.',
                      }),
                    StatusReasonDescription: z
                      .string()
                      .min(1)
                      .max(256)
                      .exactOptional()
                      .openapi({ description: 'Reason provided for the status of a transfer.' }),
                  })
                  .exactOptional()
                  .openapi({ required: ['Status'] }),
              })
              .openapi({ required: ['PaymentTransactionId', 'Status', 'StatusUpdateDateTime'] }),
          )
          .exactOptional(),
      })
      .openapi({ required: [] }),
  })
  .openapi({ required: ['Data'] })
  .openapi('OBDomesticVRPDetails')

const OBVRPFundsConfirmationRequestSchema = z
  .object({
    Data: z
      .object({
        ConsentId: z
          .string()
          .min(1)
          .max(128)
          .openapi({
            description:
              'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
          }),
        Reference: z
          .string()
          .min(1)
          .max(35)
          .exactOptional()
          .openapi({
            description:
              'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction. This must be the same value as the `Reference` field in the consent.',
          }),
        InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
      })
      .openapi({ required: ['ConsentId', 'InstructedAmount'] }),
  })
  .openapi({
    required: ['Data'],
    description:
      'The OBVRPFundsConfirmationRequest object must be used to request funds availability for a specific amount in the Debtor Account included in the VRP consents.',
  })
  .openapi('OBVRPFundsConfirmationRequest')

const OBPAFundsAvailableResult1Schema = z
  .object({
    FundsAvailableDateTime: z.iso
      .datetime({ offset: true })
      .openapi({
        description: 'Date and time at which the funds availability check was generated.',
      }),
    FundsAvailable: z
      .enum(['Available', 'NotAvailable'])
      .openapi({
        description:
          'Availability result, clearly indicating the availability of funds given the Amount in the request.',
      }),
  })
  .openapi({
    description:
      'Availability result, clearly indicating the availability of funds given the Amount in the request.',
    required: ['FundsAvailableDateTime', 'FundsAvailable'],
  })
  .openapi('OBPAFundsAvailableResult1')

const OBVRPFundsConfirmationResponseSchema = z
  .object({
    Data: z
      .object({
        FundsConfirmationId: z
          .string()
          .min(1)
          .max(40)
          .openapi({
            description:
              'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
          }),
        ConsentId: z
          .string()
          .min(1)
          .max(128)
          .openapi({
            description:
              'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
          }),
        CreationDateTime: z.iso
          .datetime({ offset: true })
          .openapi({ description: 'Date and time at which the resource was created.' }),
        Reference: z
          .string()
          .min(1)
          .max(35)
          .exactOptional()
          .openapi({
            description:
              'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction.',
          }),
        FundsAvailableResult: OBPAFundsAvailableResult1Schema,
        InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
      })
      .openapi({
        required: [
          'FundsConfirmationId',
          'ConsentId',
          'CreationDateTime',
          'FundsAvailableResult',
          'InstructedAmount',
        ],
      }),
  })
  .openapi({
    required: ['Data'],
    description:
      'The confirmation of funds response contains the result of a funds availability check.',
  })
  .openapi('OBVRPFundsConfirmationResponse')

const OBCharge2Schema = z
  .object({ ChargeBearer: OBInternalChargeBearerType1CodeSchema })
  .openapi({ required: ['ChargeBearer', 'Type', 'Amount'] })
  .openapi('OBCharge2')

const OBExternalStatus2CodeSchema = z
  .enum(['AUTH', 'AWAU', 'RJCT'])
  .openapi('OBExternalStatus2Code')

const OBExternalCreditorReferenceType1CodeSchema = z
  .enum(['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR'])
  .openapi({
    description:
      'Specifies the type of creditor reference as published in an external creditor reference type code set.\r\nExternal code sets can be downloaded from www.iso20022.org.\n*`DISP`-Document is a dispatch advice.\n*`FXDR`-Document is a pre-agreed or pre-arranged foreign exchange transaction to which the payment transaction refers.\n*`PUOR`-Document is a purchase order.\n*`RPIN`-Document is a linked payment instruction to which the current payment instruction is related, for example, in a cover scenario.\n*`RADM`-Document is a remittance advice sent separately from the current transaction.\n*`SCOR`-Document is a structured communication reference provided by the creditor to identify the referred transaction.',
  })
  .openapi('OBExternalCreditorReferenceType1Code')

const OBVRPRemittanceInformationSchema = z
  .object({
    Code: ExternalDocumentType1CodeSchema.exactOptional(),
    Issuer: z.string().min(1).max(140).exactOptional(),
    Number: z.string().min(1).max(140).exactOptional(),
    RelatedDate: ISODateTimeSchema.exactOptional(),
    LineDetails: z.array(z.string().min(1).max(256)).exactOptional(),
  })
  .openapi({
    description:
      "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
    required: [],
  })
  .openapi('OBVRPRemittanceInformation')

const OBExternalAccountType1CodeSchema = z
  .enum(['Business', 'Personal'])
  .openapi({ description: 'Specifies the type of account (personal or business).' })
  .openapi('OBExternalAccountType1Code')

const OBPaymentStatusReasonSchema = z
  .object({
    StatusReasonCode: z
      .string()
      .min(1)
      .max(4)
      .exactOptional()
      .openapi({
        description:
          'Specifies the status reason in a code form \n For more information and enum values see `OBExternalStatusReason1Code [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        example: 'ERIN',
      }),
    StatusReasonDescription: z
      .string()
      .min(1)
      .max(500)
      .exactOptional()
      .openapi({ description: 'Description supporting the StatusReasonCode.' }),
  })
  .openapi({ required: [] })
  .openapi('OBPaymentStatusReason')

const OBAddressTypeCodeSchema = z
  .enum([
    'Business',
    'Correspondence',
    'DeliveryTo',
    'MailTo',
    'POBox',
    'Postal',
    'Residential',
    'Statement',
  ])
  .openapi({ description: 'Identifies the nature of the postal address.' })
  .openapi('OBAddressTypeCode')

const OBVRPStatusReasonCodeSchema = z
  .string()
  .openapi({
    'x-namespaced-enum': ['UK.OBIE.ExemptionNotApplied', 'UK.OBIE.OtherReason'],
    description:
      'Reason Code provided for the status of a VRP. To be documented in the Developer Portal.\n',
  })
  .openapi('OBVRPStatusReasonCode')

const RateLimitPolicyHeaderSchema = z
  .string()
  .exactOptional()
  .openapi({
    description:
      'TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.\n\nA non-empty list of Quota Policy Items. The Item value __MUST__ be a String.\n\nExample:\n`RateLimit-Policy: "default";q=100;w=10`\n\nThe **REQUIRED** "q" parameter indicates the quota allocated by this policy measured in quota units.\n\nThe **OPTIONAL** "w" parameter value conveys a time window.\n',
    param: { required: false },
  })

const RateLimitHeaderSchema = z
  .string()
  .exactOptional()
  .openapi({
    description:
      'TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.\n\nA server uses the "RateLimit" response header field to communicate the current service limit for a quota policy for a particular partition key.\n\nExample:\n`RateLimit: "default";r=50;t=30`\n\nThe **REQUIRED** "r" parameter value conveys the remaining quota units for the identified policy.\n\nThe **OPTIONAL** "t" parameter value conveys the time window reset time for the identified policy.\n',
    param: { required: false },
  })

const _204VRPConsentsConsentIdDeletedResponse = {
  description: 'VRP Consent Deleted',
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
    'RateLimit-Policy': RateLimitPolicyHeaderSchema,
    RateLimit: RateLimitHeaderSchema,
  }),
}

const _400ErrorResponse = {
  description: 'Bad request',
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
    'x-jws-signature': z
      .string()
      .openapi({
        description: 'Header containing a detached JWS signature of the body of the payload.',
      }),
  }),
}

const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
  }),
}

const _403ErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
    'x-jws-signature': z
      .string()
      .openapi({
        description: 'Header containing a detached JWS signature of the body of the payload.',
      }),
  }),
}

const _404ErrorResponse = {
  description: 'Not found',
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
  }),
}

const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
  }),
}

const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
  }),
}

const _409ErrorResponse = {
  description: 'Conflict',
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
    'x-jws-signature': z
      .string()
      .openapi({
        description: 'Header containing a detached JWS signature of the body of the payload.',
      }),
  }),
}

const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
  }),
}

const _422ErrorResponse = {
  description: 'Duplicate Idempotency key',
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
    'x-jws-signature': z
      .string()
      .openapi({
        description: 'Header containing a detached JWS signature of the body of the payload.',
      }),
  }),
}

const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: z.object({
    'Retry-After': z
      .int()
      .exactOptional()
      .openapi({ description: 'Number in seconds to wait', param: { required: false } }),
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
  }),
}

const InternalErrorResponse = {
  description: 'Internal Server Error',
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
    'x-jws-signature': z
      .string()
      .openapi({
        description: 'Header containing a detached JWS signature of the body of the payload.',
      }),
  }),
}

const _20xOBDomesticVRPConsentResponseResponse = {
  description: 'Default response',
  content: {
    'application/json; charset=utf-8': { schema: OBDomesticVRPConsentResponseSchema },
    'application/json': { schema: OBDomesticVRPConsentResponseSchema },
    'application/jose+jwe': { schema: OBDomesticVRPConsentResponseSchema },
  },
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
    'x-jws-signature': z
      .string()
      .openapi({
        description: 'Header containing a detached JWS signature of the body of the payload.',
      }),
    'payload-version': z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Optional header to aid migration across API versions.  Indicates the version of JSON schema being sent/received',
        param: { required: false },
        example: '3.1.11',
      }),
    'RateLimit-Policy': RateLimitPolicyHeaderSchema,
    RateLimit: RateLimitHeaderSchema,
  }),
}

const _201OBDomesticVRPFundsConfirmationResponseResponse = {
  description: 'Default response',
  content: {
    'application/json; charset=utf-8': { schema: OBVRPFundsConfirmationResponseSchema },
    'application/json': { schema: OBVRPFundsConfirmationResponseSchema },
    'application/jose+jwe': { schema: OBVRPFundsConfirmationResponseSchema },
  },
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
    'x-jws-signature': z
      .string()
      .openapi({
        description: 'Header containing a detached JWS signature of the body of the payload.',
      }),
    'RateLimit-Policy': RateLimitPolicyHeaderSchema,
    RateLimit: RateLimitHeaderSchema,
  }),
}

const _20xOBDomesticVRPResponseResponse = {
  description: 'Default response',
  content: {
    'application/json; charset=utf-8': { schema: OBDomesticVRPResponseSchema },
    'application/json': { schema: OBDomesticVRPResponseSchema },
    'application/jose+jwe': { schema: OBDomesticVRPResponseSchema },
  },
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
    'x-jws-signature': z
      .string()
      .openapi({
        description: 'Header containing a detached JWS signature of the body of the payload.',
      }),
    'RateLimit-Policy': RateLimitPolicyHeaderSchema,
    RateLimit: RateLimitHeaderSchema,
  }),
}

const _20xOBDomesticVRPRequestDetailResponseResponse = {
  description: 'Default response',
  content: {
    'application/json; charset=utf-8': { schema: OBDomesticVRPDetailsSchema },
    'application/json': { schema: OBDomesticVRPDetailsSchema },
    'application/jose+jwe': { schema: OBDomesticVRPDetailsSchema },
  },
  headers: z.object({
    'x-fapi-interaction-id': z
      .string()
      .openapi({ description: 'An RFC4122 UID used as a correlation id.' }),
    'x-jws-signature': z
      .string()
      .openapi({
        description: 'Header containing a detached JWS signature of the body of the payload.',
      }),
    'RateLimit-Policy': RateLimitPolicyHeaderSchema,
    RateLimit: RateLimitHeaderSchema,
  }),
}

const ConsentIdParamsSchema = z
  .string()
  .openapi({
    param: {
      name: 'ConsentId',
      in: 'path',
      description: 'ConsentId',
      required: true,
      schema: { type: 'string' },
    },
  })

const DomesticVRPIdParamsSchema = z
  .string()
  .openapi({
    param: {
      name: 'DomesticVRPId',
      in: 'path',
      description: 'DomesticVRPId',
      required: true,
      schema: { type: 'string' },
    },
  })

const AuthorizationParamsSchema = z
  .string()
  .openapi({
    param: {
      in: 'header',
      name: 'Authorization',
      required: true,
      description: 'An Authorisation Token as per https://tools.ietf.org/html/rfc6750',
      schema: { type: 'string' },
    },
  })

const XCustomerUserAgentParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      in: 'header',
      name: 'x-customer-user-agent',
      description: 'Indicates the user-agent that the PSU is using.',
      required: false,
      schema: { type: 'string' },
    },
  })

const XFapiCustomerIpAddressParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      in: 'header',
      name: 'x-fapi-customer-ip-address',
      required: false,
      description: "The PSU's IP address if the PSU is currently logged in with the TPP.",
      schema: { type: 'string' },
    },
  })

const XFapiAuthDateParamsSchema = z
  .string()
  .regex(
    /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
  )
  .exactOptional()
  .openapi({
    param: {
      in: 'header',
      name: 'x-fapi-auth-date',
      required: false,
      description:
        'The time when the PSU last logged in with the TPP. \nAll dates in the HTTP headers are represented as RFC 7231 Full Dates. An example is below: \nSun, 10 Sep 2017 19:43:31 UTC',
      schema: {
        type: 'string',
        pattern:
          '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
      },
    },
  })

const XFapiInteractionIdParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      in: 'header',
      name: 'x-fapi-interaction-id',
      required: false,
      description: 'An RFC4122 UID used as a correlation id.',
      schema: { type: 'string' },
    },
  })

const XIdempotencyKeyParamsSchema = z
  .string()
  .regex(/^(?!\s)(.*)(\S)$/)
  .max(40)
  .openapi({
    param: {
      name: 'x-idempotency-key',
      in: 'header',
      description:
        'Every request will be processed only once per x-idempotency-key.  The\nIdempotency Key will be valid for 24 hours.\n',
      required: true,
      schema: { type: 'string', maxLength: 40, pattern: '^(?!\\s)(.*)(\\S)$' },
    },
  })

const XJwsSignatureParamsSchema = z
  .string()
  .openapi({
    param: {
      in: 'header',
      name: 'x-jws-signature',
      required: true,
      description: 'A detached JWS signature of the body of the payload.',
      schema: { type: 'string' },
    },
  })

const PayloadVersionParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      in: 'header',
      name: 'payload-version',
      description:
        'Optional header to aid migration across API versions.  Indicates the version of JSON schema being sent/received',
      schema: { type: 'string', example: '3.1.11' },
      required: false,
    },
    example: '3.1.11',
  })

const XClientIdParamsSchema = z
  .string()
  .exactOptional()
  .openapi({
    param: {
      in: 'header',
      name: 'x-client-id',
      required: false,
      description:
        'Only used if an ASPSP requires the client ID in order to return rate limit headers. \n\nTPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.\n\nThis header __must not__ be used for client authentication\n',
      schema: { type: 'string' },
    },
  })

const TPPOAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description: 'TPP client credential authorisation flow with the ASPSP',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://authserver.example/token',
      scopes: { payments: 'Generic payment scope' },
    },
  },
}

const PSUOAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description:
    'OAuth flow, it is required when the PSU needs to perform SCA with the ASPSP when a TPP wants to access an ASPSP resource owned by the PSU',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://authserver.example/authorization',
      tokenUrl: 'https://authserver.example/token',
      scopes: { payments: 'Generic payment scope' },
    },
  },
}

export const postDomesticVrpConsentsRoute = createRoute({
  method: 'post',
  path: '/domestic-vrp-consents',
  tags: ['Domestic VRP Consents'],
  summary: 'Create a domestic VRP consent',
  description:
    'Enables a PISP to ask an ASPSP to create a new domestic-vrp-consent resource, by sending a copy of the consent to the ASPSP.',
  operationId: 'domesticVrpConsentsPost',
  request: {
    headers: z.object({
      'x-fapi-auth-date': XFapiAuthDateParamsSchema,
      'x-fapi-customer-ip-address': XFapiCustomerIpAddressParamsSchema,
      'x-fapi-interaction-id': XFapiInteractionIdParamsSchema,
      Authorization: AuthorizationParamsSchema,
      'x-idempotency-key': XIdempotencyKeyParamsSchema,
      'x-jws-signature': XJwsSignatureParamsSchema,
      'x-customer-user-agent': XCustomerUserAgentParamsSchema,
      'x-client-id': XClientIdParamsSchema,
    }),
    body: {
      description: 'Default',
      content: {
        'application/json; charset=utf-8': { schema: OBDomesticVRPConsentRequestSchema },
        'application/json': { schema: OBDomesticVRPConsentRequestSchema },
        'application/jose+jwe': { schema: OBDomesticVRPConsentRequestSchema },
      },
      required: true,
    },
  },
  responses: {
    201: _20xOBDomesticVRPConsentResponseResponse,
    400: _400ErrorResponse,
    401: _401ErrorResponse,
    403: _403ErrorResponse,
    405: _405ErrorResponse,
    406: _406ErrorResponse,
    409: _409ErrorResponse,
    415: _415ErrorResponse,
    422: _422ErrorResponse,
    429: _429ErrorResponse,
    500: InternalErrorResponse,
  },
  security: [{ TPPOAuth2Security: ['payments'] }],
})

export const getDomesticVrpConsentsConsentIdRoute = createRoute({
  method: 'get',
  path: '/domestic-vrp-consents/{ConsentId}',
  tags: ['Domestic VRP Consents'],
  summary: 'Get a Domestic VRP Consent',
  description: 'Enables a PISP to retrieve the status of a Domestic VRP Consent.',
  operationId: 'domesticVrpConsentsGet',
  request: {
    params: z.object({ ConsentId: ConsentIdParamsSchema }),
    headers: z.object({
      'x-fapi-auth-date': XFapiAuthDateParamsSchema,
      'x-fapi-customer-ip-address': XFapiCustomerIpAddressParamsSchema,
      'x-fapi-interaction-id': XFapiInteractionIdParamsSchema,
      Authorization: AuthorizationParamsSchema,
      'x-customer-user-agent': XCustomerUserAgentParamsSchema,
      'x-client-id': XClientIdParamsSchema,
    }),
  },
  responses: {
    200: _20xOBDomesticVRPConsentResponseResponse,
    400: _400ErrorResponse,
    401: _401ErrorResponse,
    403: _403ErrorResponse,
    405: _405ErrorResponse,
    406: _406ErrorResponse,
    415: _415ErrorResponse,
    429: _429ErrorResponse,
    500: InternalErrorResponse,
  },
  security: [{ TPPOAuth2Security: ['payments'] }],
})

export const putDomesticVrpConsentsConsentIdRoute = createRoute({
  method: 'put',
  path: '/domestic-vrp-consents/{ConsentId}',
  tags: ['Domestic VRP Consents'],
  summary: 'Replace an existing domestic VRP consent',
  description:
    'Enables a PISP to replace an existing Domestic VRP Consent resource.  \n\nThis endpoint **must** only be used for the migration of Domestic VRP Consent resource data across API Standard versions where the ASPSP supports this PUT function.\n',
  operationId: 'domesticVrpConsentsPut',
  request: {
    params: z.object({ ConsentId: ConsentIdParamsSchema }),
    headers: z.object({
      'x-fapi-auth-date': XFapiAuthDateParamsSchema,
      'x-fapi-customer-ip-address': XFapiCustomerIpAddressParamsSchema,
      'x-fapi-interaction-id': XFapiInteractionIdParamsSchema,
      Authorization: AuthorizationParamsSchema,
      'x-idempotency-key': XIdempotencyKeyParamsSchema,
      'x-jws-signature': XJwsSignatureParamsSchema,
      'x-customer-user-agent': XCustomerUserAgentParamsSchema,
      'x-client-id': XClientIdParamsSchema,
    }),
    body: {
      description: 'Default',
      content: {
        'application/json; charset=utf-8': { schema: OBDomesticVRPConsentRequestSchema },
        'application/json': { schema: OBDomesticVRPConsentRequestSchema },
        'application/jose+jwe': { schema: OBDomesticVRPConsentRequestSchema },
      },
      required: true,
    },
  },
  responses: {
    200: _20xOBDomesticVRPConsentResponseResponse,
    400: _400ErrorResponse,
    401: _401ErrorResponse,
    403: _403ErrorResponse,
    405: _405ErrorResponse,
    406: _406ErrorResponse,
    409: _409ErrorResponse,
    415: _415ErrorResponse,
    422: _422ErrorResponse,
    429: _429ErrorResponse,
    500: InternalErrorResponse,
  },
  security: [{ TPPOAuth2Security: ['payments'] }],
})

export const deleteDomesticVrpConsentsConsentIdRoute = createRoute({
  method: 'delete',
  path: '/domestic-vrp-consents/{ConsentId}',
  tags: ['Domestic VRP Consents'],
  summary: 'Delete a Domestic VRP Consent',
  description:
    'Enables a PISP to ask an ASPSP to delete a previously consented Domestic VRP Consent resource.',
  operationId: 'domesticVrpConsentsDelete',
  request: {
    params: z.object({ ConsentId: ConsentIdParamsSchema }),
    headers: z.object({
      'x-fapi-auth-date': XFapiAuthDateParamsSchema,
      'x-fapi-customer-ip-address': XFapiCustomerIpAddressParamsSchema,
      'x-fapi-interaction-id': XFapiInteractionIdParamsSchema,
      Authorization: AuthorizationParamsSchema,
      'x-customer-user-agent': XCustomerUserAgentParamsSchema,
      'x-client-id': XClientIdParamsSchema,
    }),
  },
  responses: {
    204: _204VRPConsentsConsentIdDeletedResponse,
    400: _400ErrorResponse,
    401: _401ErrorResponse,
    403: _403ErrorResponse,
    405: _405ErrorResponse,
    406: _406ErrorResponse,
    415: _415ErrorResponse,
    429: _429ErrorResponse,
    500: InternalErrorResponse,
  },
  security: [{ TPPOAuth2Security: ['payments'] }],
})

export const patchDomesticVrpConsentsConsentIdRoute = createRoute({
  method: 'patch',
  path: '/domestic-vrp-consents/{ConsentId}',
  tags: ['Domestic VRP Consents'],
  summary: 'Update an existing domestic VRP consent',
  description:
    'Enables a PISP to update an existing Domestic VRP Consent resource by submitting a JSON Patch payload.\n\nThis endpoint **must** only be used for the migration of Domestic VRP Consent resource data across API Standard versions where the ASPSP supports this PATCH function.\n',
  operationId: 'domesticVrpConsentsPatch',
  request: {
    params: z.object({ ConsentId: ConsentIdParamsSchema }),
    headers: z.object({
      'x-fapi-auth-date': XFapiAuthDateParamsSchema,
      'x-fapi-customer-ip-address': XFapiCustomerIpAddressParamsSchema,
      'x-fapi-interaction-id': XFapiInteractionIdParamsSchema,
      Authorization: AuthorizationParamsSchema,
      'x-idempotency-key': XIdempotencyKeyParamsSchema,
      'x-jws-signature': XJwsSignatureParamsSchema,
      'x-customer-user-agent': XCustomerUserAgentParamsSchema,
      'x-client-id': XClientIdParamsSchema,
    }),
    body: {
      description:
        'Array of Patch Operations as defined in [RFC 6902](https://datatracker.ietf.org/doc/html/rfc6902)',
      content: {
        'application/json-patch+json': {
          schema: z.array(
            z
              .strictObject({
                op: z
                  .enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])
                  .openapi({ description: 'The operation to perform' }),
                path: z
                  .string()
                  .openapi({
                    description:
                      'The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
                  }),
                from: z
                  .string()
                  .exactOptional()
                  .openapi({
                    description:
                      'The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
                  }),
                value: z
                  .any()
                  .exactOptional()
                  .openapi({
                    description:
                      'The value to add, replace, or test against. This may be a single string or an array of strings',
                  }),
              })
              .openapi({ required: ['op', 'path'] }),
          ),
        },
      },
      required: true,
    },
  },
  responses: {
    200: _20xOBDomesticVRPConsentResponseResponse,
    400: _400ErrorResponse,
    401: _401ErrorResponse,
    403: _403ErrorResponse,
    405: _405ErrorResponse,
    406: _406ErrorResponse,
    409: _409ErrorResponse,
    415: _415ErrorResponse,
    422: _422ErrorResponse,
    429: _429ErrorResponse,
    500: InternalErrorResponse,
  },
  security: [{ TPPOAuth2Security: ['payments'] }],
})

export const postDomesticVrpConsentsConsentIdFundsConfirmationRoute = createRoute({
  method: 'post',
  path: '/domestic-vrp-consents/{ConsentId}/funds-confirmation',
  tags: ['Domestic VRP Consents'],
  summary: 'Confirm Funds Availability for a Domestic VRP',
  description:
    'Enables a PISP to check whether a PSU has sufficient available funds for a Domestic VRP Payment.',
  operationId: 'domesticVrpConsentsFundsConfirmation',
  request: {
    params: z.object({ ConsentId: ConsentIdParamsSchema }),
    headers: z.object({
      'x-fapi-auth-date': XFapiAuthDateParamsSchema,
      'x-fapi-customer-ip-address': XFapiCustomerIpAddressParamsSchema,
      'x-fapi-interaction-id': XFapiInteractionIdParamsSchema,
      Authorization: AuthorizationParamsSchema,
      'x-jws-signature': XJwsSignatureParamsSchema,
      'x-customer-user-agent': XCustomerUserAgentParamsSchema,
      'x-client-id': XClientIdParamsSchema,
    }),
    body: {
      description: 'Default',
      content: {
        'application/json; charset=utf-8': { schema: OBVRPFundsConfirmationRequestSchema },
        'application/json': { schema: OBVRPFundsConfirmationRequestSchema },
        'application/jose+jwe': { schema: OBVRPFundsConfirmationRequestSchema },
      },
      required: true,
    },
  },
  responses: {
    201: _201OBDomesticVRPFundsConfirmationResponseResponse,
    400: _400ErrorResponse,
    401: _401ErrorResponse,
    403: _403ErrorResponse,
    405: _405ErrorResponse,
    406: _406ErrorResponse,
    415: _415ErrorResponse,
    429: _429ErrorResponse,
    500: InternalErrorResponse,
  },
  security: [{ TPPOAuth2Security: ['payments'] }],
})

export const postDomesticVrpsRoute = createRoute({
  method: 'post',
  path: '/domestic-vrps',
  tags: ['Domestic VRPs'],
  summary: 'Initiate a Domestic VRP',
  description:
    'Enables a PISP to initiate a Domestic VRP transaction under an already PSU-approved Domestic VRP Consent.',
  operationId: 'domesticVrpPost',
  request: {
    headers: z.object({
      'x-fapi-auth-date': XFapiAuthDateParamsSchema,
      'x-fapi-customer-ip-address': XFapiCustomerIpAddressParamsSchema,
      'x-fapi-interaction-id': XFapiInteractionIdParamsSchema,
      Authorization: AuthorizationParamsSchema,
      'x-jws-signature': XJwsSignatureParamsSchema,
      'x-customer-user-agent': XCustomerUserAgentParamsSchema,
      'x-idempotency-key': XIdempotencyKeyParamsSchema,
      'payload-version': PayloadVersionParamsSchema,
      'x-client-id': XClientIdParamsSchema,
    }),
    body: {
      description: 'Default',
      content: {
        'application/json; charset=utf-8': { schema: OBDomesticVRPRequestSchema },
        'application/json': { schema: OBDomesticVRPRequestSchema },
        'application/jose+jwe': { schema: OBDomesticVRPRequestSchema },
      },
      required: true,
    },
  },
  responses: {
    201: _20xOBDomesticVRPResponseResponse,
    400: _400ErrorResponse,
    401: _401ErrorResponse,
    403: _403ErrorResponse,
    405: _405ErrorResponse,
    406: _406ErrorResponse,
    409: _409ErrorResponse,
    415: _415ErrorResponse,
    422: _422ErrorResponse,
    429: _429ErrorResponse,
    500: InternalErrorResponse,
  },
  security: [{ TPPOAuth2Security: ['payments'] }],
})

export const getDomesticVrpsDomesticVRPIdRoute = createRoute({
  method: 'get',
  path: '/domestic-vrps/{DomesticVRPId}',
  tags: ['Domestic VRPs'],
  summary: 'Get a Domestic VRP',
  description: 'Enables a PISP to retrieve the status of a Domestic VRP transaction.',
  operationId: 'domesticVrpGet',
  request: {
    params: z.object({ DomesticVRPId: DomesticVRPIdParamsSchema }),
    headers: z.object({
      'x-fapi-auth-date': XFapiAuthDateParamsSchema,
      'x-fapi-customer-ip-address': XFapiCustomerIpAddressParamsSchema,
      'x-fapi-interaction-id': XFapiInteractionIdParamsSchema,
      Authorization: AuthorizationParamsSchema,
      'x-customer-user-agent': XCustomerUserAgentParamsSchema,
      'x-client-id': XClientIdParamsSchema,
    }),
  },
  responses: {
    200: _20xOBDomesticVRPResponseResponse,
    400: _400ErrorResponse,
    401: _401ErrorResponse,
    403: _403ErrorResponse,
    405: _405ErrorResponse,
    406: _406ErrorResponse,
    415: _415ErrorResponse,
    429: _429ErrorResponse,
    500: InternalErrorResponse,
  },
  security: [{ TPPOAuth2Security: ['payments'] }],
})

export const getDomesticVrpsDomesticVRPIdPaymentDetailsRoute = createRoute({
  method: 'get',
  path: '/domestic-vrps/{DomesticVRPId}/payment-details',
  tags: ['Domestic VRPs'],
  summary: 'Get details of a Domestic VRP Payment',
  description:
    'Enables a PISP to retrieve detailed information on the status of a Domestic VRP transaction.',
  operationId: 'domesticVrpPaymentDetailsGet',
  request: {
    params: z.object({ DomesticVRPId: DomesticVRPIdParamsSchema }),
    headers: z.object({
      'x-fapi-auth-date': XFapiAuthDateParamsSchema,
      'x-fapi-customer-ip-address': XFapiCustomerIpAddressParamsSchema,
      'x-fapi-interaction-id': XFapiInteractionIdParamsSchema,
      Authorization: AuthorizationParamsSchema,
      'x-customer-user-agent': XCustomerUserAgentParamsSchema,
      'x-client-id': XClientIdParamsSchema,
    }),
  },
  responses: {
    200: _20xOBDomesticVRPRequestDetailResponseResponse,
    400: _400ErrorResponse,
    401: _401ErrorResponse,
    403: _403ErrorResponse,
    405: _405ErrorResponse,
    406: _406ErrorResponse,
    415: _415ErrorResponse,
    429: _429ErrorResponse,
    500: InternalErrorResponse,
  },
  security: [{ TPPOAuth2Security: ['payments'] }],
})
